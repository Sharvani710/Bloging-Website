import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import type { ReactNode } from "react";

export function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.08),_transparent_40%),linear-gradient(180deg,_#f8fafc,_#eef2ff_100%)] text-slate-900 dark:bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.06),_transparent_40%),linear-gradient(180deg,_#020617,_#0f172a_100%)] dark:text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      <Footer />
    </div>
  );
}