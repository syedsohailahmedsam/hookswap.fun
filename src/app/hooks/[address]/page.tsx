"use client";

import { useParams } from "next/navigation";

export default function HookDetailPage() {
  const params = useParams();
  const address = params?.address as string;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Hook</h1>
      <p className="font-mono text-sm text-gray-400 mb-8">{address}</p>
      <div className="rounded-xl border border-gray-800 p-6 text-gray-500">
        Hook detail, stats, and trade panel load here.
      </div>
    </div>
  );
}
