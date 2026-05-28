import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import toast from "react-hot-toast";
import { Bookmark, Heart, Pencil, MessageCircle } from "lucide-react";
import { fetchBlog, fetchComments, fetchRelated, likeBlog, bookmarkBlog, removeBlog } from "../services/api";
import { DetailSkeleton } from "../components/Skeletons";
import { CommentSection } from "../components/CommentSection";
import { ShareButtons } from "../components/ShareButtons";
import { BlogCard } from "../components/BlogCard";
import { useAuth } from "../context/AuthContext";
import type { BlogPost } from "../types";

export function BlogDetailsPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const blogQuery = useQuery({ queryKey: ["blog", slug], queryFn: async () => (await fetchBlog(slug ?? "")).data.data, enabled: Boolean(slug) });
  const commentsQuery = useQuery({ queryKey: ["comments", blogQuery.data?._id], queryFn: async () => (await fetchComments(blogQuery.data!._id)).data.data, enabled: Boolean(blogQuery.data?._id) });
  const relatedQuery = useQuery({ queryKey: ["related", slug], queryFn: async () => (await fetchRelated(slug ?? "")).data.data, enabled: Boolean(slug) });
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    if (refresh) {
      commentsQuery.refetch();
      blogQuery.refetch();
    }
  }, [refresh]);

  if (blogQuery.isLoading || !blogQuery.data) return <DetailSkeleton />;

  const post = blogQuery.data;

  const toggleLike = async () => {
    await likeBlog(post._id);
    toast.success("Reaction saved");
    await blogQuery.refetch();
  };

  const toggleBookmark = async () => {
    await bookmarkBlog(post._id);
    toast.success("Saved to bookmarks");
  };

  const remove = async () => {
    await removeBlog(post._id);
    toast.success("Post removed");
    window.location.href = "/";
  };

  return (
    <div className="space-y-8">
      <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
        {post.thumbnail ? <img src={post.thumbnail} alt={post.title} className="h-80 w-full object-cover" /> : null}
        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-600 dark:text-cyan-300">
            <span>{post.category}</span>
            <span>•</span>
            <span>{post.readingTime} min read</span>
            <span>•</span>
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
          </div>
          <h1 className="text-4xl font-black leading-tight sm:text-5xl">{post.title}</h1>
          <p className="max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-400">{post.excerpt}</p>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag: string) => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">#{tag}</span>)}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={toggleLike} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950"><Heart className="h-4 w-4" /> {post.likesCount}</button>
            <button onClick={toggleBookmark} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-800"><Bookmark className="h-4 w-4" /> Save</button>
            {user?.role === "admin" || user?.id === post.author?.id ? <Link to={`/edit/${post.slug}`} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-800"><Pencil className="h-4 w-4" /> Edit</Link> : null}
            {user?.role === "admin" ? <button onClick={remove} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white">Delete</button> : null}
          </div>
          <ShareButtons title={post.title} />
          <div className="prose max-w-none prose-slate dark:prose-invert">
            {post.format === "markdown" ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown> : <div dangerouslySetInnerHTML={{ __html: post.content }} />}
          </div>
        </div>
      </article>

      {commentsQuery.data ? <CommentSection blogId={post._id} comments={commentsQuery.data} onCreated={async () => setRefresh((value) => value + 1)} /> : null}

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">More reading</p>
            <h2 className="mt-2 text-2xl font-black">Related posts</h2>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {relatedQuery.data?.map((item: BlogPost) => <BlogCard key={item._id} post={item} />)}
        </div>
      </section>
    </div>
  );
}