import Link from 'next/link';
export default function NotFound() {
  return (
    <main>
      <h1 className="title">User not found</h1>
      <p className="small">Try a different user.</p>
      <Link href="/" className="back">← Back home</Link>
    </main>
  );
}
