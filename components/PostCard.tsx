// ========================================
// 📘 components/PostCard.tsx
// ========================================

import Link from 'next/link';
import { Post } from '../lib/types';
import { formatDate } from '../lib/posts';

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {/* Cover Image */}
      <Link href={`/posts/${post.slug}`}>
        <div className="relative h-48 bg-gradient-to-r from-blue-500 to-purple-600 overflow-hidden group">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* Content */}
      <div className="p-6">
        {/* Category & Read Time */}
        <div className="flex items-center gap-3 mb-3">
          <Link
            href={`/posts/category/${post.category}`}
            className="text-xs font-medium text-blue-600 hover:text-blue-700 uppercase tracking-wide"
          >
            {post.category.replace('-', ' ')}
          </Link>
          <span className="text-gray-400">•</span>
          <span className="text-xs text-gray-500">
            {post.readTime} min read
          </span>
        </div>

        {/* Title */}
        <Link href={`/posts/${post.slug}`}>
          <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition line-clamp-2">
            {post.title}
          </h2>
        </Link>

        {/* Excerpt */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.slice(0, 3).map(tag => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
              {post.author.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">{post.author}</p>
              <p className="text-xs text-gray-500">{formatDate(post.date)}</p>
            </div>
          </div>

          <Link
            href={`/posts/${post.slug}`}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 transition"
          >
            Read more →
          </Link>
        </div>
      </div>
    </article>
  );
}