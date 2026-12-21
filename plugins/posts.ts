/**
 * Posts do blog (change blog-same-identity): converte `src/content/posts/*.md` em módulos JS no build.
 * Nada de Markdown nem de realce vai para o navegador: o HTML sai pronto daqui.
 *
 * - `post.md?meta` devolve só `meta` (leve, usado na lista).
 * - `post.md` devolve `meta`, `html` e `headings` (carregado ao abrir o post).
 */
import { readdir, readFile } from 'node:fs/promises';
import { basename, join } from 'node:path';
import matter from 'gray-matter';
import { Marked, type Tokens } from 'marked';
import { bundledLanguages, createHighlighter, type Highlighter } from 'shiki';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import type { Plugin } from 'vite';

export interface PostMeta {
  slug: string;
  title: string;
  /** Data no formato AAAA-MM-DD. */
  date: string;
  summary: string;
  tags: string[];
  /** Caminho da capa, já com a base do site. */
  cover?: string;
  coverAlt?: string;
  draft: boolean;
  readingMinutes: number;
}

export interface PostHeading {
  id: string;
  text: string;
  depth: 2 | 3;
}

export interface CompiledPost {
  meta: PostMeta;
  html: string;
  headings: PostHeading[];
}

const WORDS_PER_MINUTE = 200;
// Os pares que passam em 4,5:1 sobre --p-raised nos dois temas (ver tokens.test.ts).
const THEMES = { light: 'github-light-high-contrast', dark: 'github-dark-default' } as const;

let highlighter: Promise<Highlighter> | undefined;
function getHighlighter(): Promise<Highlighter> {
  // Motor de regex em JS: o motor WASM precisa de Node 22+, e o deploy roda em Node 20.
  highlighter ??= createHighlighter({
    themes: [THEMES.light, THEMES.dark],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  return highlighter;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

/** Caminho absoluto do site (`/media/x.png`) ganha a base do deploy; links externos ficam iguais. */
function withBase(url: string, base: string): string {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  return base.replace(/\/$/, '') + url;
}

function isExternal(href: string): boolean {
  return /^(https?:)?\/\//i.test(href) || href.startsWith('mailto:');
}

function readMeta(slug: string, data: Record<string, unknown>, body: string, base: string): PostMeta {
  const fail = (field: string) => {
    throw new Error(`Post "${slug}": frontmatter field "${field}" is missing or invalid.`);
  };
  const title = typeof data.title === 'string' && data.title.trim() ? data.title.trim() : fail('title');
  const summary = typeof data.summary === 'string' && data.summary.trim() ? data.summary.trim() : fail('summary');

  // YAML lê `2026-12-17` sem aspas como Date; com aspas, como texto.
  const rawDate = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date;
  const date = typeof rawDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : fail('date');

  const tags = data.tags === undefined ? [] : Array.isArray(data.tags) ? data.tags.map((t) => String(t).toLowerCase()) : fail('tags');
  const words = body.split(/\s+/).filter(Boolean).length;

  const meta: PostMeta = {
    slug,
    title: title as string,
    date: date as string,
    summary: summary as string,
    tags: tags as string[],
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE)),
  };
  if (typeof data.cover === 'string') {
    meta.cover = withBase(data.cover, base);
    meta.coverAlt = typeof data.coverAlt === 'string' ? data.coverAlt : '';
  }
  return meta;
}

/** Lê o frontmatter e devolve os metadados e o corpo em Markdown. */
export function readPost(source: string, slug: string, base = '/'): { meta: PostMeta; content: string } {
  let parsed: matter.GrayMatterFile<string>;
  try {
    parsed = matter(source);
  } catch (error) {
    // Dica comum: um ":" no meio de um valor do frontmatter pede aspas.
    throw new Error(`Post "${slug}": invalid frontmatter. ${(error as Error).message}`);
  }
  return { meta: readMeta(slug, parsed.data, parsed.content, base), content: parsed.content };
}

/** Converte um post em Markdown (com frontmatter) no HTML final, nos subtítulos e nos metadados. */
export async function compilePost(source: string, slug: string, base = '/'): Promise<CompiledPost> {
  const { meta, content } = readPost(source, slug, base);

  const md = new Marked({ gfm: true });
  const tokens = md.lexer(content);

  // Realce antes de renderizar, porque o shiki é assíncrono e o renderizador do marked não.
  const hl = await getHighlighter();
  const highlighted = new Map<Tokens.Code, string>();
  const codeTokens: Tokens.Code[] = [];
  md.walkTokens(tokens, (t) => {
    if (t.type === 'code') codeTokens.push(t as Tokens.Code);
  });
  for (const token of codeTokens) {
    let lang = (token.lang ?? '').trim().split(/\s+/)[0] || 'text';
    if (lang in bundledLanguages) {
      if (!hl.getLoadedLanguages().includes(lang)) await hl.loadLanguage(lang as keyof typeof bundledLanguages);
    } else {
      lang = 'text';
    }
    const html = hl.codeToHtml(token.text, { lang, themes: THEMES, defaultColor: false });
    highlighted.set(token, `<div class="prose__code" data-lang="${escapeHtml(lang)}">${html}</div>`);
  }

  const headings: PostHeading[] = [];
  const usedIds = new Set<string>();

  md.use({
    renderer: {
      heading({ tokens: inline, depth }) {
        // O único h1 da página é o título do post; `#` no corpo vira h2.
        const level = Math.min(Math.max(depth, 2), 6);
        const inner = this.parser.parseInline(inline);
        const text = stripTags(inner).replace(/&amp;/g, '&');
        let id = slugify(text) || 'section';
        for (let n = 2; usedIds.has(id); n++) id = `${slugify(text) || 'section'}-${n}`;
        usedIds.add(id);
        if (level === 2 || level === 3) headings.push({ id, text, depth: level });
        return `<h${level} id="${id}">${inner}</h${level}>\n`;
      },
      link({ href, title, tokens: inline }) {
        const inner = this.parser.parseInline(inline);
        const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
        if (isExternal(href)) {
          return `<a href="${escapeHtml(href)}"${titleAttr} target="_blank" rel="noopener noreferrer">${inner}</a>`;
        }
        return `<a href="${escapeHtml(withBase(href, base))}"${titleAttr}>${inner}</a>`;
      },
      image({ href, title, text }) {
        const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
        return `<img src="${escapeHtml(withBase(href, base))}" alt="${escapeHtml(text)}"${titleAttr} loading="lazy" decoding="async" />`;
      },
      code(token) {
        return highlighted.get(token) ?? `<pre><code>${escapeHtml(token.text)}</code></pre>`;
      },
    },
  });

  const html = md.parser(tokens);
  return { meta, html, headings };
}

export interface FeedOptions {
  /** URL pública do site, terminada em "/" (ex.: https://user.github.io/repo/). Vazia: links relativos. */
  siteUrl: string;
  title: string;
  description: string;
}

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/** Data AAAA-MM-DD no formato RFC 822 do RSS (meio-dia UTC, para não mudar de dia por fuso). */
function rssDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toUTCString();
}

/** Feed RSS 2.0 dos posts publicados, do mais novo ao mais antigo. Rascunhos ficam de fora. */
export function buildRss(posts: readonly PostMeta[], options: FeedOptions): string {
  const site = options.siteUrl && !options.siteUrl.endsWith('/') ? `${options.siteUrl}/` : options.siteUrl;
  const published = posts
    .filter((p) => !p.draft)
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date));
  const blogUrl = `${site}#/blog`;
  const items = published.map((p) => {
    const url = `${site}#/blog/${p.slug}`;
    return [
      '    <item>',
      `      <title>${escapeXml(p.title)}</title>`,
      `      <link>${escapeXml(url)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
      `      <pubDate>${rssDate(p.date)}</pubDate>`,
      `      <description>${escapeXml(p.summary)}</description>`,
      ...p.tags.map((t) => `      <category>${escapeXml(t)}</category>`),
      '    </item>',
    ].join('\n');
  });
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${escapeXml(options.title)}</title>`,
    `    <link>${escapeXml(blogUrl)}</link>`,
    `    <description>${escapeXml(options.description)}</description>`,
    '    <language>en</language>',
    ...(site ? [`    <atom:link href="${escapeXml(`${site}rss.xml`)}" rel="self" type="application/rss+xml" />`] : []),
    ...(published[0] ? [`    <lastBuildDate>${rssDate(published[0].date)}</lastBuildDate>`] : []),
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

const POST_FILE = /[\\/]src[\\/]content[\\/]posts[\\/][^\\/]+\.md$/;

/** Plugin do Vite que carrega os posts como módulos. */
export function postsPlugin(): Plugin {
  let base = '/';
  let root = process.cwd();
  return {
    name: 'portfolio-posts',
    enforce: 'pre',
    configResolved(config) {
      base = config.base;
      root = config.root;
    },
    // No build, gera o feed RSS ao lado do index.html. SITE_URL vem do workflow de deploy.
    async generateBundle() {
      const dir = join(root, 'src', 'content', 'posts');
      const files = (await readdir(dir)).filter((f) => f.endsWith('.md'));
      const posts = await Promise.all(
        files.map(async (f) => readPost(await readFile(join(dir, f), 'utf8'), basename(f, '.md'), base).meta),
      );
      const siteUrl = process.env.SITE_URL ?? '';
      if (!siteUrl) this.warn('SITE_URL is not set: rss.xml will use relative links.');
      this.emitFile({
        type: 'asset',
        fileName: 'rss.xml',
        source: buildRss(posts, {
          siteUrl,
          title: 'Matheus Hideki · Blog',
          description: 'Case studies, lessons learned and technical notes from my projects.',
        }),
      });
    },
    async load(id) {
      const [file, query = ''] = id.split('?');
      if (!POST_FILE.test(file)) return null;
      this.addWatchFile(file);
      const source = await readFile(file, 'utf8');
      const post = await compilePost(source, basename(file, '.md'), base);
      if (new URLSearchParams(query).has('meta')) {
        return `export const meta = ${JSON.stringify(post.meta)};\n`;
      }
      return [
        `export const meta = ${JSON.stringify(post.meta)};`,
        `export const html = ${JSON.stringify(post.html)};`,
        `export const headings = ${JSON.stringify(post.headings)};`,
      ].join('\n');
    },
  };
}
