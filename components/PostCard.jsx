
export default function PostCard({ post }) {
  return (
    <article className="post-card">
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <span>Post ID: {post.id}</span>
    </article>
  );
}
