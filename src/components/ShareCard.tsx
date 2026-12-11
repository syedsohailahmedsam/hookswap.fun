"use client";

export function ShareCard({ title, url }: { title: string; url: string }) {
  const share = async () => {
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await navigator.clipboard.writeText(url);
      alert("Link copied");
    }
  };

  return (
    <button onClick={share} className="text-sm text-blue-400 hover:underline">
      Share
    </button>
  );
}
