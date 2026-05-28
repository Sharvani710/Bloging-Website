import type { Dispatch, SetStateAction } from "react";

interface BlogFiltersProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  category: string;
  setCategory: Dispatch<SetStateAction<string>>;
  sort: string;
  setSort: Dispatch<SetStateAction<string>>;
  categories: string[];
}

export function BlogFilters({ search, setSearch, category, setCategory, sort, setSort, categories }: BlogFiltersProps) {
  return (
    <div className="grid gap-3 rounded-[1.25rem] border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-4 dark:border-slate-800 dark:bg-slate-900/80">
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search blogs, authors, or tags"
        className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-950/50"
      />
      <select value={category} onChange={(event) => setCategory(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-950/50">
        <option value="">All categories</option>
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-cyan-500 dark:border-slate-800 dark:bg-slate-950/50">
        <option value="latest">Latest</option>
        <option value="trending">Trending</option>
        <option value="popular">Popular</option>
        <option value="oldest">Oldest</option>
      </select>
      <button onClick={() => { setSearch(""); setCategory(""); setSort("latest"); }} className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">
        Reset filters
      </button>
    </div>
  );
}