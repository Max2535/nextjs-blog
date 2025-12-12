// ========================================
// 📘 pages/api/posts/index.ts - GET all posts
// ========================================

import type { NextApiRequest, NextApiResponse } from 'next';
import { Post } from '../../../lib/types';
import { getAllPosts, sortPostsByDate } from '../../../lib/posts';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Post[] | { error: string }>
) {
  if (req.method === 'GET') {
    try {
      const posts = sortPostsByDate(getAllPosts());
      res.status(200).json(posts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch posts' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}