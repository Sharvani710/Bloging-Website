import { Bookmark, Eye, MessageCircle, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import type { BlogPost } from "../types";
import { formatDate, truncate } from "../utils/format";
import { motion } from "framer-motion";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition dark:border-slate-800 dark:bg-slate-900/80">
      <Link to={`/blog/${post.slug}`} className="block">
        <div className="aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
          {post.thumbnail ? <img src={post.thumbnail} alt={post.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center bg-gradient-to-br from-cyan-500/25 to-slate-900/10 text-sm font-semibold text-slate-500 dark:text-slate-300">{post.category}</div>}
        </div>
        <div className="space-y-4 p-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">
            <span>{post.category}</span>
            <span>•</span>
            <span>{formatDate(post.createdAt)}</span>
          </div>
          <h3 className="text-xl font-bold leading-snug text-slate-900 dark:text-white">{post.title}</h3>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">{truncate(post.excerpt)}</p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="inline-flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {post.views}</span>
            <span className="inline-flex items-center gap-1"><Heart className="h-3.5 w-3.5" /> {post.likesCount}</span>
            <span className="inline-flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5" /> {post.commentsCount}</span>
            <span className="inline-flex items-center gap-1"><Bookmark className="h-3.5 w-3.5" /> {post.bookmarksCount}</span>
            <span>{post.readingTime} min read</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 4).map((tag: string) => (
              <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}