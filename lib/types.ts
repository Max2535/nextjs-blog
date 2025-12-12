export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string; // ISO date
  category: string;
  tags: string[];
  coverImage?: string;
  readTime?: number;
};
