// ========================================
// 📘 pages/posts/[slug].tsx - Individual Post (SSG + ISR)
// ========================================

import { GetStaticProps, GetStaticPaths } from 'next';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import Layout from '../../components/Layout';
import PostCard from '../../components/PostCard';
import { Post } from '../../lib/types';
import {
  getAllPosts,
  getPostBySlug,
  formatDate,
  getRelatedPosts
} from '../../lib/posts';

type PostPageProps = {
  post: Post;
  relatedPosts: Post[];
};

export default function PostPage({ post, relatedPosts }: PostPageProps) {
  return (
    <Layout
      title={`${post.title} | MyBlog`}
      description={post.excerpt}
    >
      {/* Back Button */}
      <Link
        href="/"
        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 font-medium"
      >
        ← Back to Home
      </Link>

      {/* Article */}
      <article className="bg-white rounded-lg shadow-lg overflow-hidden mb-12">
        {/* Cover Image */}
        <div className="h-96 bg-gradient-to-r from-blue-500 to-purple-600 overflow-hidden">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-8 md:p-12">
          {/* Category */}
          <Link
            href={`/posts/category/${post.category}`}
            className="inline-block text-sm font-medium text-blue-600 hover:text-blue-700 uppercase tracking-wide mb-4"
          >
            {post.category.replace('-', ' ')}
          </Link>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-4 mb-8 pb-8 border-b">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-lg font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <p className="font-medium text-gray-900">{post.author}</p>
                <p className="text-sm text-gray-500">{formatDate(post.date)}</p>
              </div>
            </div>
            <span className="text-gray-300">•</span>
            <p className="text-gray-600">{post.readTime} min read</p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Excerpt */}
          <p className="text-xl text-gray-600 leading-relaxed mb-8 p-4 border-l-4 border-blue-500 bg-blue-50">
            {post.excerpt}
          </p>

          {/* Main Content */}
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Related Posts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map(relatedPost => (
              <PostCard key={relatedPost.slug} post={relatedPost} />
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
}

// ✅ Generate static paths for all posts at build time
export const getStaticPaths: GetStaticPaths = async () => {
  const posts = getAllPosts();

  const paths = posts.map(post => ({
    params: { slug: post.slug }
  }));

  return {
    paths,
    fallback: 'blocking' // Generate on-demand for new posts
  };
};

// ✅ SSG: Generate static props for each post
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const slug = params?.slug as string;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      notFound: true
    };
  }

  const relatedPosts = getRelatedPosts(post, 3);

  return {
    props: {
      post,
      relatedPosts
    },
    revalidate: 3600 // ISR: Revalidate every hour
  };
};