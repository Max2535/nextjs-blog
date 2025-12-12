import Link from 'next/link';
import React from 'react';

export default function Header() {
  return (
    <header className="mb-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">Next.js Blog</Link>
        <nav>
          <Link href="/">Home</Link>
        </nav>
      </div>
    </header>
  );
}
