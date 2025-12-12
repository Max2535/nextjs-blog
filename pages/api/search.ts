// ========================================
// 📘 pages/api/search.ts - Search posts
// ========================================

import type { NextApiRequest, NextApiResponse } from 'next';
import { searchPosts } from '../../lib/posts';
import { SearchResult } from '../../lib/types';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<SearchResult | { error: string }>
) {
  if (req.method === 'GET') {
    try {
      const query = req.query.q as string || '';
      const posts = searchPosts(query);

      res.status(200).json({
        posts,
        total: posts.length
      });
    } catch (error) {
      res.status(500).json({ error: 'Search failed' });
    }
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}