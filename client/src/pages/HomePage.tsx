import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Hero } from "../components/Hero";
import { BlogCard } from "../components/BlogCard";
import { BlogCardSkeleton } from "../components/Skeletons";
import { BlogFilters } from "../components/BlogFilters";
import { fetchBlogs, fetchLatest, fetchTrending } from "../services/api";
import { useDebounce } from "../hooks/useDebounce";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";
import { Link } from "react-router-dom";
import type { ApiListResponse, BlogPost } from "../types";

const defaultCategories = ["Development", "Design", "Business", "Lifestyle", "Education", "AI"];

export function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const debouncedSearch = useDebounce(search);
  const { setNode, isVisible } = useIntersectionObserver<HTMLDivElement>({ rootMargin: "400px" });

  const queryParams = useMemo(
    () => ({ search: debouncedSearch, category, sort, page, limit: 6 }),
    [category, debouncedSearch, page, sort]
  );

  const blogs = useQuery<ApiListResponse<BlogPost>>({ queryKey: ["blogs", queryParams], queryFn: async () => (await fetchBlogs(queryParams)).data });
  const trending = useQuery<BlogPost[]>({ queryKey: ["trending"], queryFn: async () => (await fetchTrending()).data.data });
  const latest = useQuery<BlogPost[]>({ queryKey: ["latest"], queryFn: async () => (await fetchLatest()).data.data });

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, category, sort]);

  useEffect(() => {
    setPosts([]);
  }, [debouncedSearch, category, sort]);

  useEffect(() => {
    if (!blogs.data?.data) return;
    setPosts((current) => {
      const nextPagePosts = blogs.data?.data ?? [];
      const merged = page === 1 ? nextPagePosts : [...current, ...nextPagePosts];
      return Array.from(new Map(merged.map((post) => [post._id, post])).values());
    });
  }, [blogs.data?.data, page]);

  useEffect(() => {
    if (isVisible && blogs.data?.meta && page < blogs.data.meta.pages) {
      setPage((current) => current + 1);
    }
  }, [blogs.data?.meta, isVisible, page]);

  return (
    <div className="space-y-10 pb-8">
      <Hero />

      <section className="grid gap-4 md:grid-cols-3">
        {[
          { label: "Readers" , value: "24k+" },
          { label: "Published stories", value: "1.2k" },
          { label: "Avg. read time", value: "7 min" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
            <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
            <p className="mt-2 text-3xl font-black">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">Explore</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">Latest articles</h2>
            </div>
            <Link to="/create" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">
              Write a post
            </Link>
          </div>

          <BlogFilters search={search} setSearch={setSearch} category={category} setCategory={setCategory} sort={sort} setSort={setSort} categories={blogs.data?.meta?.categories ?? defaultCategories} />

          <div className="grid gap-6 lg:grid-cols-2">
            {blogs.isLoading && page === 1 ? Array.from({ length: 6 }).map((_, index) => <BlogCardSkeleton key={index} />) : posts.map((post: BlogPost) => <BlogCard key={post._id} post={post} />)}
          </div>

          <div ref={setNode} className="grid place-items-center py-6 text-sm text-slate-500 dark:text-slate-400">
            {blogs.isFetching ? "Loading more stories..." : blogs.data?.meta && page < blogs.data.meta.pages ? "Scroll to load more" : "You’re all caught up"}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Trending now</h3>
              <span className="text-xs uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">Hot</span>
            </div>
            <div className="mt-4 space-y-4">
              {trending.data?.slice(0, 4).map((post) => (
                <Link key={post._id} to={`/blog/${post.slug}`} className="block rounded-2xl bg-slate-50 p-4 transition hover:-translate-y-0.5 dark:bg-slate-950/50">
                  <p className="text-sm font-semibold">{post.title}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{post.likesCount} likes • {post.views} views</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Latest picks</h3>
              <span className="text-xs uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">Fresh</span>
            </div>
            <div className="mt-4 space-y-4">
              {latest.data?.slice(0, 4).map((post) => (
                <Link key={post._id} to={`/blog/${post.slug}`} className="block rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                  <p className="text-sm font-semibold">{post.title}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{post.readingTime} min read • {post.category}</p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}