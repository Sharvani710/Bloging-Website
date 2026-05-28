import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  mode: "html" | "markdown";
  onModeChange: (mode: "html" | "markdown") => void;
}

export function RichTextEditor({ value, onChange, mode, onModeChange }: RichTextEditorProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm">
        <button type="button" onClick={() => onModeChange("html")} className={`rounded-full px-4 py-2 font-medium ${mode === "html" ? "bg-slate-900 text-white dark:bg-cyan-500 dark:text-slate-950" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>
          Rich text
        </button>
        <button type="button" onClick={() => onModeChange("markdown")} className={`rounded-full px-4 py-2 font-medium ${mode === "markdown" ? "bg-slate-900 text-white dark:bg-cyan-500 dark:text-slate-950" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>
          Markdown
        </button>
      </div>
      {mode === "html" ? (
        <ReactQuill theme="snow" value={value} onChange={onChange} className="rounded-2xl bg-white dark:bg-slate-950" />
      ) : (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows={14}
          placeholder="Write markdown content..."
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none dark:border-slate-800 dark:bg-slate-950"
        />
      )}
    </div>
  );
}