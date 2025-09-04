import Link from 'next/link';

// Server Component: fetches user data on the server
async function getUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users', {
    cache: 'no-store', // always fetch fresh data
  });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export default async function Home() {
  const users = await getUsers();

  return (
    <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>User Directory</h1>
      <p>Click a user to view details.</p>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {users.map((user) => (
          <li key={user.id} style={{ margin: "10px 0" }}>
            <Link href={`/users/${user.id}`}>
              <span style={{ cursor: "pointer", color: "blue" }}>
                {user.name} ({user.email})
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
