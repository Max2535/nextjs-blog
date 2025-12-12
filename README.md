# 📝 Simple Blog with Next.js - Project Overview

## 🎯 Project Goals

Build a complete blog application using:
- ✅ File-based routing
- ✅ SSG (Static Site Generation)
- ✅ ISR (Incremental Static Regeneration)
- ✅ Dynamic routes
- ✅ API routes
- ✅ TypeScript
- ✅ Tailwind CSS

## 🌟 Features

### Public Features
1. **Homepage** - List of all blog posts
2. **Individual Post Pages** - Read full articles
3. **Category Pages** - Filter by category
4. **Search** - Find posts
5. **Responsive Design** - Mobile-friendly

### Admin Features (Bonus)
6. **Create Post** - Add new articles
7. **Edit Post** - Update existing posts
8. **Delete Post** - Remove posts

## 📁 Project Structure

```
nextjs-blog/
├── pages/
│   ├── index.tsx                    → Homepage (SSG)
│   ├── posts/
│   │   ├── [slug].tsx              → Individual post (SSG + ISR)
│   │   └── category/
│   │       └── [category].tsx      → Category page (SSG)
│   └── api/
│       ├── posts/
│       │   ├── index.ts            → GET all posts
│       │   └── [slug].ts           → GET/PUT/DELETE post
│       └── search.ts               → Search endpoint
├── components/
│   ├── Layout.tsx
│   ├── Header.tsx
│   ├── PostCard.tsx
│   ├── PostList.tsx
│   └── SearchBar.tsx
├── lib/
│   ├── posts.ts                    → Post utilities
│   └── types.ts                    → TypeScript types
├── data/
│   └── posts.json                  → Mock database
└── styles/
    └── globals.css
```

## 🔄 Data Flow

```
1. Build Time (SSG):
   ├─ Read posts from JSON
   ├─ Generate static pages
   └─ Deploy to Vercel/Netlify

2. Runtime (ISR):
   ├─ User visits post
   ├─ Serve cached version
   ├─ Revalidate in background
   └─ Update cache

3. Search (CSR):
   ├─ User types in search
   ├─ Debounce input
   ├─ Call API route
   └─ Display results
```

## 🚀 Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data:** JSON (mock database)
- **Deployment:** Vercel

## 📝 Post Structure

```typescript
type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  coverImage: string;
  readTime: number;
};
```

## ⏱️ Development Timeline

- **Phase 1 (30 min):** Setup & Types
- **Phase 2 (45 min):** Homepage & Post List
- **Phase 3 (45 min):** Individual Post Pages
- **Phase 4 (30 min):** Category & Search
- **Phase 5 (30 min):** Styling & Polish

**Total:** ~3 hours

Ready to start? 🎉
EOF
cat PROJECT-OVERVIEW.md
Output

# 📝 Simple Blog with Next.js - Project Overview

## 🎯 Project Goals

Build a complete blog application using:
- ✅ File-based routing
- ✅ SSG (Static Site Generation)
- ✅ ISR (Incremental Static Regeneration)
- ✅ Dynamic routes
- ✅ API routes
- ✅ TypeScript
- ✅ Tailwind CSS

## 🌟 Features

### Public Features
1. **Homepage** - List of all blog posts
2. **Individual Post Pages** - Read full articles
3. **Category Pages** - Filter by category
4. **Search** - Find posts
5. **Responsive Design** - Mobile-friendly

### Admin Features (Bonus)
6. **Create Post** - Add new articles
7. **Edit Post** - Update existing posts
8. **Delete Post** - Remove posts

## 📁 Project Structure

```
nextjs-blog/
├── pages/
│   ├── index.tsx                    → Homepage (SSG)
│   ├── posts/
│   │   ├── [slug].tsx              → Individual post (SSG + ISR)
│   │   └── category/
│   │       └── [category].tsx      → Category page (SSG)
│   └── api/
│       ├── posts/
│       │   ├── index.ts            → GET all posts
│       │   └── [slug].ts           → GET/PUT/DELETE post
│       └── search.ts               → Search endpoint
├── components/
│   ├── Layout.tsx
│   ├── Header.tsx
│   ├── PostCard.tsx
│   ├── PostList.tsx
│   └── SearchBar.tsx
├── lib/
│   ├── posts.ts                    → Post utilities
│   └── types.ts                    → TypeScript types
├── data/
│   └── posts.json                  → Mock database
└── styles/
    └── globals.css
```

## 🔄 Data Flow

```
1. Build Time (SSG):
   ├─ Read posts from JSON
   ├─ Generate static pages
   └─ Deploy to Vercel/Netlify

2. Runtime (ISR):
   ├─ User visits post
   ├─ Serve cached version
   ├─ Revalidate in background
   └─ Update cache

3. Search (CSR):
   ├─ User types in search
   ├─ Debounce input
   ├─ Call API route
   └─ Display results
```

## 🚀 Tech Stack

- **Framework:** Next.js 14
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data:** JSON (mock database)
- **Deployment:** Vercel

## 📝 Post Structure

```typescript
type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  coverImage: string;
  readTime: number;
};
```

## ⏱️ Development Timeline

- **Phase 1 (30 min):** Setup & Types
- **Phase 2 (45 min):** Homepage & Post List
- **Phase 3 (45 min):** Individual Post Pages
- **Phase 4 (30 min):** Category & Search
- **Phase 5 (30 min):** Styling & Polish

**Total:** ~3 hours

Ready to start? 🎉