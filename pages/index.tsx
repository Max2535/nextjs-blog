// ========================================
// 📘 pages/index.tsx - Homepage (SSG)
// ========================================

import { GetStaticProps } from 'next';
import { useState } from 'react';
import Layout from '../components/Layout';
import PostCard from '../components/PostCard';
import { Post, Category } from '../lib/types';
import { getAllPosts, getAllCategories, sortPostsByDate } from '../lib/posts';

type HomeProps = {
  posts: Post[];
  categories: Category[];
};

export default function Home({ posts, categories }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter posts
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <Layout
      title="Home | MyBlog"
      description="Explore articles about web development, React, Next.js, and more"
    >
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to MyBlog 📝
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Learn about web development, React, Next.js, TypeScript, and modern frontend technologies.
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search posts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-6 py-4 text-lg border-2 border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none transition"
        />
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`
              px-4 py-2 rounded-lg font-medium transition
              ${selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            All Posts ({posts.length})
          </button>
          {categories.map(category => (
            <button
              key={category.slug}
              onClick={() => setSelectedCategory(category.slug)}
              className={`
                px-4 py-2 rounded-lg font-medium transition
                ${selectedCategory === category.slug
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              {category.name} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6 text-gray-600">
        {filteredPosts.length === 0 ? (
          <p>No posts found.</p>
        ) : (
          <p>
            Showing <strong>{filteredPosts.length}</strong> {filteredPosts.length === 1 ? 'post' : 'posts'}
          </p>
        )}
      </div>

      {/* Posts Grid */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map(post => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No posts match your search.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
          >
            Clear filters
          </button>
        </div>
      )}
    </Layout>
  );
}

// ✅ SSG: Generate static page at build time
export const getStaticProps: GetStaticProps = async () => {
  const allPosts = getAllPosts();
  const posts = sortPostsByDate(allPosts);
  const categories = getAllCategories();

  return {
    props: {
      posts,
      categories
    },
    revalidate: 60 // ISR: Revalidate every 60 seconds
  };
};