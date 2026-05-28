import { Link } from "react-router-dom";

export function NotFoundPage() {
  return <div className="grid min-h-[70vh] place-items-center text-center">
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">404</p>
      <h1 className="mt-3 text-5xl font-black">Page not found</h1>
      <p className="mt-4 text-slate-600 dark:text-slate-400">The route you requested does not exist.</p>
      <Link to="/" className="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">Go home</Link>
    </div>
  </div>;
}