import { findPost } from '../../content/blog';

/** Leitura de um post (`#/blog/<slug>`). */
export default function BlogPost({ slug }: { slug: string }) {
  const post = findPost(slug);
  return (
    <article className="post">
      <h1 className="t-display">{post ? post.title : 'Post not found'}</h1>
    </article>
  );
}
