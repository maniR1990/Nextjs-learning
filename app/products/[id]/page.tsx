import BackButton from '@/app/components/BAckButton';

type ProductPageProps = {
  params: { id: string };
};

export default function productPage({ params }: ProductPageProps) {
  const { id } = params;
  return (
    <div>
      <BackButton />
      <h1>Product Detail</h1>
      <p>Product Id: {id}</p>
    </div>
  );
}
