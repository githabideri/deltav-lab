'use client';
import { useEffect, useState } from 'react';

type Rocket = Record<string, unknown>;

export default function ExplorerPage() {
  const [data, setData] = useState<Rocket[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/rockets.json', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : Promise.reject(new Error('Failed to load rockets.json')))
      .then(setData)
      .catch((e: Error) => setError(e.message));
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>Explorer</h1>
      {!data && !error && <p>Loading dataset…</p>}
      {error && <p style={{ color: 'crimson' }}>Error: {error}</p>}
      {data && (
        <ul>
          {data.map((row, i) => (
            <li key={i}>
              <strong>{String(row['Rocket'] ?? 'Unknown')}</strong>
              {' — '}
              <span>{String(row['Company'] ?? 'Unknown')}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
