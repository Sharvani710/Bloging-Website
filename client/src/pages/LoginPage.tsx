import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login({ email, password });
      toast.success("Welcome back");
      navigate("/");
    } catch {
      toast.error("Login failed");
    } finally {
      setLoading(false);
    }
  };

  return <AuthShell title="Welcome back" subtitle="Sign in to manage your stories, comments, and bookmarks.">
    <form onSubmit={submit} className="mt-8 space-y-4">
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
      <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
      <button disabled={loading} className="w-full rounded-2xl bg-slate-900 px-4 py-3 font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">{loading ? "Signing in..." : "Login"}</button>
    </form>
  </AuthShell>;
}

function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return <div className="mx-auto grid min-h-[75vh] max-w-5xl items-center lg:grid-cols-2">
    <div className="hidden rounded-[2rem] bg-hero p-10 text-white shadow-glow lg:block">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Inkspire</p>
      <h1 className="mt-4 text-5xl font-black leading-tight">A clean publishing workspace for modern teams.</h1>
      <p className="mt-4 text-slate-200">Create polished content, moderate engagement, and keep readers coming back.</p>
    </div>
    <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
      <h2 className="text-3xl font-black">{title}</h2>
      <p className="mt-2 text-slate-500 dark:text-slate-400">{subtitle}</p>
      {children}
      <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">No account yet? <Link to="/signup" className="font-semibold text-cyan-600 dark:text-cyan-300">Create one</Link></p>
    </div>
  </div>;
}