import React, { useState } from 'react';
import { Post } from '../lib/types';

export default function SearchBar({ onResults }: { onResults: (posts: Post[]) => void }) {
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);

  async function doSearch(e?: React.FormEvent) {
    e?.preventDefault();
    if (!q) return onResults([]);
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      onResults(data);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={doSearch} className="mb-4">
      <div className="flex gap-2">
        <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search posts" className="border rounded p-2 flex-1" />
        <button type="submit" className="px-4 py-2 bg-slate-800 text-white rounded">{loading? '...' : 'Search'}</button>
      </div>
    </form>
  );
}
