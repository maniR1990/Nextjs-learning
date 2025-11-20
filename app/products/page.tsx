import Link from 'next/link';
const ProductList = [
  { id: '1', name: 'phone' },
  { id: '2', name: 'mackbook' },
  { id: '3', name: 'tablet' },
];
export default function () {
  return (
    <>
      <div>products Page</div>
      <nav>
        <ul>
          {ProductList.map((item, i) => {
            return (
              <li key={item.id}>
                <Link href={`/products/${item.id}`}>{item.name}</Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
