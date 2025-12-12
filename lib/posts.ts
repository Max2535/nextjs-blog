// ========================================
// 📘 lib/posts.ts - Post Utilities
// ========================================

import { Post, Category } from './types';
import postsData from '../data/posts.json';

// ========================================
// Get All Posts
// ========================================

export function getAllPosts(): Post[] {
  return postsData as Post[];
}

// ========================================
// Get Post by Slug
// ========================================

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find(post => post.slug === slug);
}

// ========================================
// Get Posts by Category
// ========================================

export function getPostsByCategory(category: string): Post[] {
  return getAllPosts().filter(post => post.category === category);
}

// ========================================
// Get All Categories
// ========================================

export function getAllCategories(): Category[] {
  const posts = getAllPosts();
  const categoryMap = new Map<string, number>();

  // Count posts per category
  posts.forEach(post => {
    const count = categoryMap.get(post.category) || 0;
    categoryMap.set(post.category, count + 1);
  });

  // Convert to Category objects
  const categories: Category[] = [];
  categoryMap.forEach((count, categorySlug) => {
    categories.push({
      name: categorySlug.split('-').map(word =>
        word.charAt(0).toUpperCase() + word.slice(1)
      ).join(' '),
      slug: categorySlug,
      description: `Posts about ${categorySlug.replace('-', ' ')}`,
      count
    });
  });

  return categories.sort((a, b) => b.count - a.count);
}

// ========================================
// Search Posts
// ========================================

export function searchPosts(query: string): Post[] {
  if (!query) return [];

  const searchTerm = query.toLowerCase();

  return getAllPosts().filter(post => {
    return (
      post.title.toLowerCase().includes(searchTerm) ||
      post.excerpt.toLowerCase().includes(searchTerm) ||
      post.content.toLowerCase().includes(searchTerm) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  });
}

// ========================================
// Get Related Posts
// ========================================

export function getRelatedPosts(currentPost: Post, limit: number = 3): Post[] {
  const allPosts = getAllPosts().filter(post => post.slug !== currentPost.slug);

  // Score posts by similarity
  const scoredPosts = allPosts.map(post => {
    let score = 0;

    // Same category: +3 points
    if (post.category === currentPost.category) {
      score += 3;
    }

    // Shared tags: +1 point per tag
    const sharedTags = post.tags.filter(tag =>
      currentPost.tags.includes(tag)
    );
    score += sharedTags.length;

    return { post, score };
  });

  // Sort by score and return top N
  return scoredPosts
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.post);
}

// ========================================
// Sort Posts
// ========================================

export function sortPostsByDate(posts: Post[], order: 'asc' | 'desc' = 'desc'): Post[] {
  return [...posts].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return order === 'desc' ? dateB - dateA : dateA - dateB;
  });
}

// ========================================
// Format Date
// ========================================

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date);
}

// ========================================
// Get All Tags
// ========================================

export function getAllTags(): string[] {
  const tags = new Set<string>();

  getAllPosts().forEach(post => {
    post.tags.forEach(tag => tags.add(tag));
  });

  return Array.from(tags).sort();
}

// ========================================
// Get Recent Posts
// ========================================

export function getRecentPosts(limit: number = 5): Post[] {
  return sortPostsByDate(getAllPosts()).slice(0, limit);
}