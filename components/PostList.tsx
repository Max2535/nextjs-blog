import React from 'react';
import { Post } from '../lib/types';
import PostCard from './PostCard';

export default function PostList({ posts }: { posts: Post[] }) {
  if (!posts || posts.length === 0) return <p>No posts yet</p>;
  return (
    <div>
      {posts.map((p) => (
        <PostCard key={p.slug} post={p} />
      ))}
    </div>
  );
}
