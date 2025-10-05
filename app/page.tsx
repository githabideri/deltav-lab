import Link from 'next/link';

export default function Home() {
  return (
    <main style={{ padding: 24 }}>
      <h1>DeltaV Lab</h1>
      <p>Welcome. Open the Explorer to see rocket data once the dataset build runs.</p>
      <p><Link href="/explorer">Go to Explorer →</Link></p>
    </main>
  );
}
