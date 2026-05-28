import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

export function SignupPage() {
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    try {
      await register(form);
      toast.success("Account created");
      navigate("/");
    } catch {
      toast.error("Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return <AuthShell title="Join Inkspire" subtitle="Launch your blog, write editorial stories, and manage your audience.">
    <form onSubmit={submit} className="mt-8 space-y-4">
      {(["name", "username", "email", "password"] as const).map((field) => (
        <input key={field} value={form[field]} onChange={(event) => setForm((current) => ({ ...current, [field]: event.target.value }))} type={field === "password" ? "password" : field === "email" ? "email" : "text"} placeholder={field[0].toUpperCase() + field.slice(1)} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none dark:border-slate-800 dark:bg-slate-950" />
      ))}
      <button disabled={loading} className="w-full rounded-2xl bg-slate-900 px-4 py-3 font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">{loading ? "Creating account..." : "Sign up"}</button>
    </form>
    <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">Already have an account? <Link to="/login" className="font-semibold text-cyan-600 dark:text-cyan-300">Log in</Link></p>
  </AuthShell>;
}

function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return <div className="mx-auto grid min-h-[75vh] max-w-5xl items-center lg:grid-cols-2">
    <div className="hidden rounded-[2rem] bg-hero p-10 text-white shadow-glow lg:block">
      <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Inkspire</p>
      <h1 className="mt-4 text-5xl font-black leading-tight">Build a publishing brand with powerful author tools.</h1>
      <p className="mt-4 text-slate-200">From drafts to published stories, keep everything in one polished workspace.</p>
    </div>
    <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
      <h2 className="text-3xl font-black">{title}</h2>
      <p className="mt-2 text-slate-500 dark:text-slate-400">{subtitle}</p>
      {children}
    </div>
  </div>;
}