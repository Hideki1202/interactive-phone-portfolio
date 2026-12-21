import { useEffect, useState } from 'react';
import { adjacent, findPost, loadPostBody, type PostBody, type PostMeta } from '../../content/blog';
import { ContactCard } from '../ContactCard';
import { useDocumentMeta } from '../documentMeta';
import { useRevealOnScroll } from '../reveal';
import { blogHash, postHash } from '../route';
import { PostMetaLine, PostTags } from './BlogList';
import { PostToc } from './PostToc';
import './blog.css';

/** Corpo do post, carregado sob demanda; `null` enquanto carrega. */
function usePostBody(slug: string): PostBody | null | undefined {
  const [body, setBody] = useState<PostBody | null | undefined>(null);
  useEffect(() => {
    let alive = true;
    setBody(null);
    loadPostBody(slug).then((b) => {
      if (alive) setBody(b);
    });
    return () => {
      alive = false;
    };
  }, [slug]);
  return body;
}

/** Links para o post anterior (mais antigo) e o próximo (mais novo), quando existem. */
function PostPager({ slug }: { slug: string }) {
  const { previous, next } = adjacent(slug);
  if (!previous && !next) return null;
  const item = (post: PostMeta, label: string, side: 'previous' | 'next') => (
    <a className={`post-pager__link post-pager__link--${side}`} href={postHash(post.slug)} rel={side === 'next' ? 'next' : 'prev'}>
      <span className="t-caption">{label}</span>
      <span className="t-headline">{post.title}</span>
    </a>
  );
  return (
    <nav className="post-pager" aria-label="More posts">
      {previous && item(previous, '← Previous post', 'previous')}
      {next && item(next, 'Next post →', 'next')}
    </nav>
  );
}

/** Leitura de um post (`#/blog/<slug>`), no mesmo molde da página de projeto. */
export default function BlogPost({ slug }: { slug: string }) {
  const post = findPost(slug);
  const body = usePostBody(slug);
  useRevealOnScroll(`post:${slug}:${body ? 'ready' : 'loading'}`);
  useDocumentMeta(post ? post.title : 'Post not found', post ? post.summary : 'This post does not exist.');

  if (!post) {
    return (
      <article className="blog post">
        <div className="blog__inner post__header">
          <a className="link" href={blogHash()}>
            ← Back to the blog
          </a>
          <h1 className="t-title">Post not found</h1>
        </div>
      </article>
    );
  }

  return (
    <article className="blog post" aria-labelledby="post-title">
      <header className="blog-band bg-dots">
        <div className="blog__inner post__header">
          <a className="link" href={blogHash()}>
            ← Back to the blog
          </a>
          <h1 id="post-title" className="t-display post__title">
            {post.title}
          </h1>
          <p className="t-headline post__lead">{post.summary}</p>
          <PostMetaLine post={post} />
          <PostTags tags={post.tags} />
        </div>
      </header>

      {post.cover && (
        <div className="blog__inner">
          <img className="post__cover" src={post.cover} alt={post.coverAlt ?? ''} decoding="async" />
        </div>
      )}

      <div className="blog__inner post__layout">
        {body && <PostToc slug={slug} headings={body.headings} />}
        {body ? (
          <div className="prose" dangerouslySetInnerHTML={{ __html: body.html }} />
        ) : (
          <div className="prose" aria-busy="true" />
        )}
      </div>

      <footer className="blog__inner post__footer">
        <PostPager slug={slug} />
        <section className="post__contact" data-animate aria-labelledby="post-contact-title">
          <ContactCard titleId="post-contact-title" backToPhone={false} />
        </section>
      </footer>
    </article>
  );
}
