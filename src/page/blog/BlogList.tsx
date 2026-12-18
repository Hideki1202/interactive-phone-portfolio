import { listPosts } from '../../content/blog';

/** Lista de posts (`#/blog`). */
export default function BlogList({ tag }: { tag: string | null }) {
  const posts = listPosts();
  return (
    <article className="blog" data-tag={tag ?? undefined}>
      <h1 className="t-display">Blog</h1>
      <ul>
        {posts.map((p) => (
          <li key={p.slug}>{p.title}</li>
        ))}
      </ul>
    </article>
  );
}
