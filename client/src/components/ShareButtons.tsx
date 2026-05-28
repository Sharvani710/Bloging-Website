import { Share2, Link2 } from "lucide-react";
import toast from "react-hot-toast";

export function ShareButtons({ title }: { title: string }) {
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied");
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button onClick={share} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-800">
        <Share2 className="h-4 w-4" /> Share
      </button>
      <button onClick={share} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium dark:border-slate-800">
        <Link2 className="h-4 w-4" /> Copy link
      </button>
    </div>
  );
}