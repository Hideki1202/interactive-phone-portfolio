import type { CSSProperties } from 'react';
import { filterByTag, formatPostDate, listPosts, tagsOf, type PostMeta } from '../../content/blog';
import { useDocumentMeta } from '../documentMeta';
import { useRevealOnScroll } from '../reveal';
import { blogHash, postHash } from '../route';
import './blog.css';

/** Data e tempo de leitura, como "Dec 15, 2026 · 2 min read". */
export function PostMetaLine({ post }: { post: PostMeta }) {
  return (
    <p className="t-caption post-meta">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true"> · </span>
      <span>{post.readingMinutes} min read</span>
    </p>
  );
}

export function PostTags({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="tags" aria-label="Tags">
      {tags.map((t) => (
        <li key={t} className="t-caption tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Cartão de um post. O título é o link; o cartão inteiro é clicável por um pseudo-elemento. */
function PostCard({ post, featured = false, eyebrow }: { post: PostMeta; featured?: boolean; eyebrow?: string }) {
  const Heading = featured ? 'h2' : 'h3';
  return (
    <article className={`post-card${featured ? ' post-card--featured bg-glow' : ''}`}>
      {post.cover && (
        <img className="post-card__cover" src={post.cover} alt={post.coverAlt ?? ''} loading="lazy" decoding="async" />
      )}
      <div className="post-card__body">
        {eyebrow && <p className="t-caption post-card__eyebrow">{eyebrow}</p>}
        <Heading className={featured ? 't-title' : 't-headline'}>
          <a className="post-card__link" href={postHash(post.slug)}>
            {post.title}
          </a>
        </Heading>
        <PostMetaLine post={post} />
        <p className="t-secondary post-card__summary">{post.summary}</p>
        <PostTags tags={post.tags} />
      </div>
    </article>
  );
}

/** Filtro por tag: links comuns, então a escolha fica na URL e funciona sem JavaScript. */
function TagFilter({ tags, active }: { tags: string[]; active: string | null }) {
  if (tags.length === 0) return null;
  const options: { label: string; tag: string | null }[] = [{ label: 'All', tag: null }, ...tags.map((t) => ({ label: t, tag: t }))];
  return (
    <nav className="blog-filter" aria-label="Filter posts by tag">
      <ul className="segmented">
        {options.map((o) => (
          <li key={o.label}>
            <a href={blogHash(o.tag)} aria-current={o.tag === active ? 'true' : undefined}>
              {o.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Lista de posts (`#/blog`): o mais recente em destaque e os outros em grade. */
export default function BlogList({ tag }: { tag: string | null }) {
  const all = listPosts();
  const tags = tagsOf(all);
  // Tag que nenhum post usa (URL antiga ou digitada errado) volta para "All".
  const activeTag = tag && tags.includes(tag) ? tag : null;
  const posts = filterByTag(all, activeTag);
  const [featured, ...rest] = posts;
  useRevealOnScroll(`blog-list:${activeTag ?? ''}`);
  useDocumentMeta('Blog', 'Case studies, lessons learned and technical notes from my projects.');

  return (
    <div className="blog">
      <header className="blog-band bg-grid-glow">
        <div className="blog__inner blog-hero">
          <p className="t-caption blog-hero__eyebrow">Blog</p>
          <h1 className="t-display">Notes on building things</h1>
          <p className="t-headline blog-hero__lead">Case studies, lessons learned and technical notes from my projects.</p>
        </div>
      </header>

      <div className="blog__inner blog-list">
        {posts.length === 0 ? (
          <div className="blog-empty">
            <p className="t-headline">No posts yet.</p>
            <a className="link" href="#top">
              ← Back to the portfolio
            </a>
          </div>
        ) : (
          <>
            <TagFilter tags={tags} active={activeTag} />
            <div data-animate key={featured.slug}>
              <PostCard post={featured} featured eyebrow={activeTag ? `Latest in ${activeTag}` : 'Latest post'} />
            </div>
            {rest.length > 0 && (
              <section aria-labelledby="more-posts">
                <h2 id="more-posts" className="sr-only">
                  More posts
                </h2>
                <ul className="post-grid">
                  {rest.map((p, i) => (
                    <li key={p.slug} data-animate style={{ '--d': i } as CSSProperties}>
                      <PostCard post={p} />
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
