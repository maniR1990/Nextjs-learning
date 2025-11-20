import Image from 'next/image';
import UserList from './components/UserList';

async function getUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-store',
    next: { revalidate: 60 },
  });
  return res.json();
}

export default async function Home() {
  const users = await getUsers();

  return (
    <>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Adipisci,
      doloremque! Tempora vel, fugit deleniti aliquam exercitationem sapiente
      saepe, blanditiis, adipisci quod nihil eaque temporibus! Atque earum nisi
      nihil voluptatem tempore? Fugiat sequi, modi dignissimos ipsam libero
      dicta tempora nemo id eveniet blanditiis eum sapiente similique vel
      corporis incidunt fuga animi! Autem eius hic officia deleniti, quaerat
      molestiae laboriosam ullam corporis. Officiis eveniet est quas dicta
      deserunt, laudantium voluptas tempore eum doloribus sunt dolorem iusto
      veniam quod numquam eligendi sapiente, explicabo error. Culpa quasi
      voluptatem nemo at sed blanditiis dicta aliquam!
      <UserList userData={users} />
    </>
  );
}
