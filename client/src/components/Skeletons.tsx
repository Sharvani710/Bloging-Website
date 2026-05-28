export function BlogCardSkeleton() {
  return <div className="h-[420px] animate-pulse rounded-[1.5rem] bg-slate-200/70 dark:bg-slate-800/70" />;
}

export function DetailSkeleton() {
  return <div className="space-y-4 animate-pulse rounded-[2rem] bg-slate-200/60 p-6 dark:bg-slate-800/60">
    <div className="h-72 rounded-[1.5rem] bg-slate-300/60 dark:bg-slate-700/60" />
    <div className="h-8 w-3/4 rounded bg-slate-300/60 dark:bg-slate-700/60" />
    <div className="h-4 w-1/2 rounded bg-slate-300/60 dark:bg-slate-700/60" />
    <div className="space-y-2">
      <div className="h-4 rounded bg-slate-300/60 dark:bg-slate-700/60" />
      <div className="h-4 rounded bg-slate-300/60 dark:bg-slate-700/60" />
      <div className="h-4 w-5/6 rounded bg-slate-300/60 dark:bg-slate-700/60" />
    </div>
  </div>;
}

export function ListSkeleton() {
  return <div className="space-y-3 animate-pulse rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80">
    <div className="h-5 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
    <div className="h-4 rounded bg-slate-200 dark:bg-slate-800" />
    <div className="h-4 rounded bg-slate-200 dark:bg-slate-800" />
  </div>;
}