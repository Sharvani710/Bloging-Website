import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export function Hero() {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-hero px-6 py-14 text-white shadow-glow sm:px-10 lg:px-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">
        <div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-100">
            Modern blogging engine
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Publish beautiful stories with a Medium-style experience and full-stack control.
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-5 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            Write, edit, moderate, bookmark, comment, and grow an editorial community with a polished responsive interface and JWT-secured backend.
          </motion.p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/signup" className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5">
              Get started
            </Link>
            <Link to="/create" className="rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15">
              Create blog
            </Link>
          </div>
        </div>

        <div className="grid gap-4 rounded-[1.75rem] border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
          <div className="rounded-3xl bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Featured writing stack</p>
            <p className="mt-2 text-xl font-bold">Markdown + Rich Text</p>
            <p className="mt-2 text-sm text-slate-300">Compose with Quill, preview with markdown rendering, and publish with SEO-friendly slugs.</p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-200">
            <div className="rounded-2xl bg-black/20 p-4">Auth</div>
            <div className="rounded-2xl bg-black/20 p-4">Editor</div>
            <div className="rounded-2xl bg-black/20 p-4">Analytics</div>
          </div>
        </div>
      </div>
    </section>
  );
}