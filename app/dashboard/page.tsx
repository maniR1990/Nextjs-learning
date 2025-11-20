import Link from 'next/link';

export default function DashboardPage() {
  return (
    <main>
      <h1>dashboard page</h1>
      <div>
        <Link href="/todo">TODOAPP</Link>
      </div>
    </main>
  );
}
