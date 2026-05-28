import { useQuery } from "@tanstack/react-query";
import { fetchAdminBlogs, fetchAdminStats, fetchAdminUsers, removeAdminBlog, removeUser, updateUserRole } from "../services/api";
import toast from "react-hot-toast";

export function AdminPage() {
  const stats = useQuery({ queryKey: ["admin-stats"], queryFn: async () => (await fetchAdminStats()).data.data });
  const users = useQuery({ queryKey: ["admin-users"], queryFn: async () => (await fetchAdminUsers()).data.data });
  const blogs = useQuery({ queryKey: ["admin-blogs"], queryFn: async () => (await fetchAdminBlogs()).data.data });

  if (stats.isLoading || users.isLoading || blogs.isLoading || !stats.data || !users.data || !blogs.data) {
    return <div className="grid min-h-[40vh] place-items-center">Loading admin dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <section className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Users", value: stats.data.users },
          { label: "Blogs", value: stats.data.blogs },
          { label: "Published", value: stats.data.publishedBlogs },
          { label: "Drafts", value: stats.data.draftBlogs },
        ].map((stat) => (
          <div key={stat.label} className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/80">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-black">{stat.value}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <h2 className="text-xl font-bold">Users</h2>
          <div className="mt-4 space-y-3">
              {users.data.map((user) => (
              <div key={user.id} className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-slate-500">@{user.username}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={async () => { await updateUserRole(user.id, user.role === "admin" ? "user" : "admin"); toast.success("Role updated"); users.refetch(); }} className="rounded-full border border-slate-200 px-4 py-2 text-sm dark:border-slate-800">Toggle role</button>
                  <button onClick={async () => { await removeUser(user.id); toast.success("User removed"); users.refetch(); }} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white">Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
          <h2 className="text-xl font-bold">Blogs</h2>
          <div className="mt-4 space-y-3">
              {blogs.data.map((blog) => (
              <div key={blog._id} className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                <div>
                  <p className="font-semibold">{blog.title}</p>
                  <p className="text-sm text-slate-500">{blog.category} • {blog.likesCount} likes</p>
                </div>
                <button onClick={async () => { await removeAdminBlog(blog._id); toast.success("Blog removed"); blogs.refetch(); }} className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white">Delete</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}