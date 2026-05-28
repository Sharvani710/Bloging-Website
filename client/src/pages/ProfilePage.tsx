import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../context/AuthContext";
import { fetchProfile, followUser, updateProfile } from "../services/api";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

export function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const params = useParams();
  const profileId = params.id ?? user?.id;
  const isOwnProfile = !params.id || params.id === user?.id;
  const profileQuery = useQuery({ queryKey: ["profile", profileId], queryFn: async () => (await fetchProfile(profileId ?? "")).data.data, enabled: Boolean(profileId) });
  const profile = isOwnProfile ? user : profileQuery.data;
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name ?? "", bio: user?.bio ?? "", website: user?.website ?? "", location: user?.location ?? "" });

  const followers = useMemo(() => profile?.followers?.length ?? 0, [profile]);
  const following = useMemo(() => profile?.following?.length ?? 0, [profile]);

  if (!profile) return <div className="grid min-h-[50vh] place-items-center">Loading profile...</div>;

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    await updateProfile(form);
    await refreshUser();
    setEditing(false);
    toast.success("Profile updated");
  };

  const toggleFollow = async () => {
    if (!profile.id) return;
    await followUser(profile.id);
    toast.success("Follow updated");
    profileQuery.refetch();
  };

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="grid h-20 w-20 place-items-center rounded-[1.5rem] bg-gradient-to-br from-cyan-500 to-blue-600 text-2xl font-black text-white">{profile.name.charAt(0)}</div>
            <div>
              <h1 className="text-3xl font-black">{profile.name}</h1>
              <p className="text-slate-500 dark:text-slate-400">@{profile.username}</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-400">{profile.bio || "This user has not added a bio yet."}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {!isOwnProfile ? <button onClick={toggleFollow} className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">Follow</button> : <button onClick={() => setEditing((current) => !current)} className="rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold dark:border-slate-800">{editing ? "Cancel" : "Edit profile"}</button>}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/50"><p className="text-sm text-slate-500">Followers</p><p className="mt-1 text-2xl font-black">{followers}</p></div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/50"><p className="text-sm text-slate-500">Following</p><p className="mt-1 text-2xl font-black">{following}</p></div>
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-950/50"><p className="text-sm text-slate-500">Role</p><p className="mt-1 text-2xl font-black capitalize">{profile.role ?? "user"}</p></div>
        </div>

        {editing && isOwnProfile ? (
          <form onSubmit={save} className="mt-6 grid gap-4 md:grid-cols-2">
            <input value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
            <input value={form.website} onChange={(event) => setForm((current) => ({ ...current, website: event.target.value }))} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
            <input value={form.location} onChange={(event) => setForm((current) => ({ ...current, location: event.target.value }))} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
            <input value={form.bio} onChange={(event) => setForm((current) => ({ ...current, bio: event.target.value }))} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-950" />
            <button className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white dark:bg-cyan-500 dark:text-slate-950">Save profile</button>
          </form>
        ) : null}
      </section>
    </div>
  );
}