// ========================================
// 📘 components/Layout.tsx
// ========================================

import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';

type LayoutProps = {
  children: React.ReactNode;
  title?: string;
  description?: string;
};

export default function Layout({
  children,
  title = 'My Blog',
  description = 'A simple blog built with Next.js'
}: LayoutProps) {
  const router = useRouter();
  const isActive = (path: string) => router.pathname === path;

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition">
                📝 MyBlog
              </Link>

              {/* Navigation */}
              <ul className="flex gap-6">
                <li>
                  <Link
                    href="/"
                    className={`
                      text-base font-medium transition
                      ${isActive('/') ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}
                    `}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/categories"
                    className={`
                      text-base font-medium transition
                      ${isActive('/categories') ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}
                    `}
                  >
                    Categories
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className={`
                      text-base font-medium transition
                      ${isActive('/about') ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'}
                    `}
                  >
                    About
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-auto">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-600 text-sm">
                © 2024 MyBlog. Built with Next.js & TypeScript.
              </p>
              <div className="flex gap-6">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition"
                >
                  GitHub
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-gray-900 transition"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}