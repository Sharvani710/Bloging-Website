import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { fetchBlog, updateBlog, uploadThumbnail } from "../services/api";
import { RichTextEditor } from "../components/RichTextEditor";
import type { BlogPost } from "../types";

const categories = ["Development", "Design", "Business", "Lifestyle", "Education", "AI"];

export function EditBlogPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!slug) return;
    fetchBlog(slug).then((response: Awaited<ReturnType<typeof fetchBlog>>) => setPost(response.data.data));
  }, [slug]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!post) return;
    setSaving(true);
    try {
      const payload = new FormData();
      payload.append("title", post.title);
      payload.append("excerpt", post.excerpt);
      payload.append("content", post.content);
      payload.append("category", post.category);
      payload.append("tags", post.tags.join(","));
      payload.append("format", post.format);
      payload.append("status", post.status);
      if (thumbnail) {
        const response = await uploadThumbnail(thumbnail);
        payload.append("thumbnail", response.data.data.url);
      }
      const response = await updateBlog(post._id, payload);
      toast.success("Blog updated");
      navigate(`/blog/${response.data.data.slug}`);
    } catch {
      toast.error("Unable to update blog");
    } finally {
      setSaving(false);
    }
  };

  if (!post) return <div className="grid min-h-[50vh] place-items-center">Loading post...</div>;

  return (
    <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-8">
      <h1 className="text-3xl font-black">Edit blog post</h1>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <input value={post.title} onChange={(event) => setPost({ ...post, title: event.target.value })} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
        <textarea value={post.excerpt} onChange={(event) => setPost({ ...post, excerpt: event.target.value })} rows={3} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
        <div className="grid gap-4 md:grid-cols-2">
          <select value={post.category} onChange={(event) => setPost({ ...post, category: event.target.value })} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950">
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <input value={post.tags.join(", ")} onChange={(event) => setPost({ ...post, tags: event.target.value.split(",").map((tag) => tag.trim()) })} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
        </div>
        <input type="file" accept="image/*" onChange={(event) => setThumbnail(event.target.files?.[0] ?? null)} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
        <RichTextEditor value={post.content} onChange={(content: string) => setPost({ ...post, content })} mode={post.format} onModeChange={(format: "html" | "markdown") => setPost({ ...post, format })} />
        <button disabled={saving} className="rounded-full bg-slate-900 px-6 py-3 font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">{saving ? "Updating..." : "Save changes"}</button>
      </form>
    </div>
  );
}