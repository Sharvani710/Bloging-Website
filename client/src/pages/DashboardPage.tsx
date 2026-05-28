import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { fetchDashboard } from "../services/api";
import { ListSkeleton } from "../components/Skeletons";
import { StatCard } from "../components/StatCard";
import { formatDate } from "../utils/format";
import type { DashboardPayload, BlogPost } from "../types";

export function DashboardPage() {
  const dashboard = useQuery<DashboardPayload>({ queryKey: ["dashboard"], queryFn: async () => (await fetchDashboard()).data.data });

  if (dashboard.isLoading || !dashboard.data) {
    return <div className="grid gap-4 md:grid-cols-2"><ListSkeleton /><ListSkeleton /></div>;
  }

  const { stats, posts, bookmarks } = dashboard.data;

  return (
    <div className="space-y-8">
      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Posts" value={stats.postsCount} />
        <StatCard label="Likes" value={stats.likesCount} accent="from-fuchsia-500 to-pink-500" />
        <StatCard label="Comments" value={stats.commentsCount} accent="from-emerald-500 to-teal-500" />
        <StatCard label="Bookmarks" value={stats.bookmarksCount} accent="from-amber-500 to-orange-500" />
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Your posts</h2>
            <Link to="/create" className="text-sm font-medium text-cyan-600 dark:text-cyan-300">New post</Link>
          </div>
          <div className="mt-4 space-y-4">
            {posts.map((post: BlogPost) => (
              <Link key={post._id} to={`/blog/${post.slug}`} className="block rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                <p className="font-semibold">{post.title}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{post.category} • {formatDate(post.createdAt)} • {post.likesCount} likes</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <h2 className="text-xl font-bold">Saved posts</h2>
          <div className="mt-4 space-y-4">
            {bookmarks.map((post: BlogPost) => (
              <Link key={post._id} to={`/blog/${post.slug}`} className="block rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/50">
                <p className="font-semibold">{post.title}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{post.readingTime} min read</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}