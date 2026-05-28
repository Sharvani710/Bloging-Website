import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { createComment } from "../services/api";
import { formatRelativeTime } from "../utils/format";
import type { Comment as CommentType } from "../types";

export function CommentSection({ blogId, comments, onCreated }: { blogId: string; comments: CommentType[]; onCreated: () => Promise<void> | void }) {
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    try {
      await createComment(blogId, content);
      toast.success("Comment posted");
      setContent("");
      await onCreated();
    } catch {
      toast.error("Unable to post comment");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
      <h2 className="text-xl font-bold">Comments</h2>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <textarea value={content} onChange={(event) => setContent(event.target.value)} rows={4} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950" placeholder="Write a thoughtful comment..." />
        <button disabled={submitting} className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">
          {submitting ? "Posting..." : "Post comment"}
        </button>
      </form>
      <div className="mt-6 space-y-4">
        {comments.map((comment) => (
          <article key={comment._id} className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/50">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{comment.author?.name ?? "Reader"}</p>
                <p className="text-xs text-slate-500">@{comment.author?.username ?? "reader"}</p>
              </div>
              <span className="text-xs text-slate-500">{formatRelativeTime(comment.createdAt)}</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-700 dark:text-slate-300">{comment.content}</p>
          </article>
        ))}
      </div>
    </section>
  );
}