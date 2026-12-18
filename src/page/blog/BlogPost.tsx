import { useEffect, useState } from 'react';
import { findPost, loadPostBody, type PostBody } from '../../content/blog';
import { useRevealOnScroll } from '../reveal';
import { blogHash } from '../route';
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

/** Leitura de um post (`#/blog/<slug>`), no mesmo molde da página de projeto. */
export default function BlogPost({ slug }: { slug: string }) {
  const post = findPost(slug);
  const body = usePostBody(slug);
  useRevealOnScroll(`post:${slug}:${body ? 'ready' : 'loading'}`);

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
    </article>
  );
}
