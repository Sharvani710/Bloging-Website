import { Link, NavLink } from "react-router-dom";
import { Menu, MoonStar, SunMedium, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/admin", label: "Admin" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-900 text-white shadow-glow dark:bg-cyan-500 dark:text-slate-950">I</span>
          Inkspire
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? "bg-slate-900 text-white dark:bg-cyan-500 dark:text-slate-950" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button onClick={toggleTheme} className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 shadow-sm transition hover:-translate-y-0.5 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200" aria-label="Toggle theme">
            {theme === "dark" ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          </button>
          {user ? (
            <>
              <Link to="/profile" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900">
                {user.name}
              </Link>
              <button onClick={logout} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900">
                Login
              </Link>
              <Link to="/signup" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">
                Sign up
              </Link>
            </>
          )}
        </div>

        <button onClick={() => setOpen((current) => !current)} className="inline-flex rounded-full border border-slate-200 p-2 text-slate-600 lg:hidden dark:border-slate-800 dark:text-slate-200" aria-label="Open menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 px-4 pb-4 lg:hidden dark:border-slate-800">
          <div className="flex flex-col gap-2 pt-4">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-2xl px-4 py-3 text-sm font-medium ${isActive ? "bg-slate-900 text-white dark:bg-cyan-500 dark:text-slate-950" : "bg-slate-100 text-slate-700 dark:bg-slate-900 dark:text-slate-200"}`}>
                {item.label}
              </NavLink>
            ))}
            <button onClick={toggleTheme} className="rounded-2xl bg-slate-100 px-4 py-3 text-left text-sm font-medium dark:bg-slate-900">
              Toggle {theme === "dark" ? "light" : "dark"} mode
            </button>
            {user ? (
              <button onClick={logout} className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">
                Logout
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link to="/login" className="rounded-2xl bg-slate-100 px-4 py-3 text-center text-sm font-medium dark:bg-slate-900">
                  Login
                </Link>
                <Link to="/signup" className="rounded-2xl bg-slate-900 px-4 py-3 text-center text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}