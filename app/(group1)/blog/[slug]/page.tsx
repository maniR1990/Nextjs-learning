import BackButton from '@/app/components/BAckButton';

export async function generateStaticParams() {
  return [{ slug: '1' }, { slug: '2' }, { slug: '3' }];
}
export default async function BlogPost({ params }: any) {
  console.log('params', params);
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${params.slug}`
  );
  const post = await res.json();
  console.log(post);

  return (
    <>
      <BackButton />
      <h1>{post.title}</h1>
    </>
  );
}
