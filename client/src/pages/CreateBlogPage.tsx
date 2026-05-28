import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createBlog, uploadThumbnail } from "../services/api";
import { RichTextEditor } from "../components/RichTextEditor";

const categories = ["Development", "Design", "Business", "Lifestyle", "Education", "AI"];

export function CreateBlogPage() {
  const [form, setForm] = useState({ title: "", excerpt: "", content: "", category: categories[0], tags: "", format: "html" as "html" | "markdown", status: "published" });
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    try {
      let imageUrl = "";
      if (thumbnail) {
        const response = await uploadThumbnail(thumbnail);
        imageUrl = response.data.data.url;
      }

      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => payload.append(key, String(value)));
      if (imageUrl) payload.append("thumbnail", imageUrl);
      const response = await createBlog(payload);
      toast.success("Blog published");
      navigate(`/blog/${response.data.data.slug}`);
    } catch {
      toast.error("Unable to publish blog");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:p-8">
      <h1 className="text-3xl font-black">Create a new blog post</h1>
      <form onSubmit={submit} className="mt-8 space-y-5">
        <input value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} placeholder="Title" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
        <textarea value={form.excerpt} onChange={(event) => setForm((current) => ({ ...current, excerpt: event.target.value }))} placeholder="Short excerpt" rows={3} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
        <div className="grid gap-4 md:grid-cols-2">
          <select value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950">
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
          <input value={form.tags} onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))} placeholder="tags, separated, by, comma" className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <input type="file" accept="image/*" onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            setThumbnail(file);
            setThumbnailUrl(file ? URL.createObjectURL(file) : "");
          }} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
          <select value={form.status} onChange={(event) => setForm((current) => ({ ...current, status: event.target.value }))} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950">
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        {thumbnailUrl ? <img src={thumbnailUrl} alt="Preview" className="max-h-80 w-full rounded-[1.5rem] object-cover" /> : null}
        <RichTextEditor value={form.content} onChange={(content: string) => setForm((current) => ({ ...current, content }))} mode={form.format} onModeChange={(format: "html" | "markdown") => setForm((current) => ({ ...current, format }))} />
        <button disabled={saving} className="rounded-full bg-slate-900 px-6 py-3 font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">
          {saving ? "Publishing..." : "Publish post"}
        </button>
      </form>
    </div>
  );
}