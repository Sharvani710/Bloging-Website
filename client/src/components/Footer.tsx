import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/90 dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="text-xl font-bold">Inkspire</h3>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600 dark:text-slate-400">A modern blogging platform for creators, teams, and editorial communities.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm text-slate-600 dark:text-slate-400">
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/admin">Admin</Link>
        </div>
        <div className="text-sm text-slate-600 dark:text-slate-400">
          <p>Responsive. Fast. SEO-aware.</p>
          <p className="mt-2">Built for blogs, newsletters, and knowledge hubs.</p>
        </div>
      </div>
    </footer>
  );
}