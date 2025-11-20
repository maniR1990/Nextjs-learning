// app/blog/page.tsx
import Link from 'next/link';

async function getPosts() {
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=3'
  );
  return res.json();
}

export default async function BlogIndex() {
  const posts = await getPosts();

  return (
    <main>
      <h1>Blog</h1>
      <ul>
        {posts.map((post: any) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
