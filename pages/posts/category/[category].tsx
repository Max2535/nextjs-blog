import { GetStaticPaths, GetStaticProps } from 'next';
import React from 'react';
import Layout from '../../../components/Layout';
import Header from '../../../components/Header';
import PostList from '../../../components/PostList';
import { getPostsByCategory, getAllPosts } from '../../../lib/posts';
import { Post } from '../../../lib/types';

export default function CategoryPage({ category, posts }: { category: string; posts: Post[] }) {
  return (
    <Layout title={`${category} - Category`}>
      <Header />
      <h1 className="text-3xl font-bold mb-4">Category: {category}</h1>
      <PostList posts={posts} />
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getAllPosts();
  const categories = Array.from(new Set(posts.map(p => p.category)));
  const paths = categories.map(c => ({ params: { category: c } }));
  return { paths, fallback: 'blocking' };
};

export const getStaticProps: GetStaticProps = async (context) => {
  const category = context.params?.category as string;
  const posts = await getPostsByCategory(category);
  return { props: { category, posts }, revalidate: 60 };
};
