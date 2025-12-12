import type { NextApiRequest, NextApiResponse } from 'next';
import { getPostBySlug, updatePost, deletePost } from '../../../lib/posts';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query as { slug: string };

  if (req.method === 'GET') {
    const post = await getPostBySlug(slug);
    if (!post) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(post);
  }

  if (req.method === 'PUT') {
    const patch = req.body;
    const updated = await updatePost(slug, patch);
    if (!updated) return res.status(404).json({ error: 'Not found' });
    return res.status(200).json(updated);
  }

  if (req.method === 'DELETE') {
    const ok = await deletePost(slug);
    if (!ok) return res.status(404).json({ error: 'Not found' });
    return res.status(204).end();
  }

  return res.setHeader('Allow', ['GET', 'PUT', 'DELETE']).status(405).end('Method Not Allowed');
}
