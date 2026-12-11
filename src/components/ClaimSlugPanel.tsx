"use client";

import { useState } from "react";

export function ClaimSlugPanel() {
  const [slug, setSlug] = useState("");
  return (
    <div className="rounded-xl border border-gray-800 p-6 space-y-3">
      <h3 className="font-semibold">Claim vanity slug</h3>
      <input
        className="w-full bg-gray-900 border border-gray-700 rounded px-3 py-2 text-sm"
        placeholder="your-token-slug"
        value={slug}
        onChange={(e) => setSlug(e.target.value)}
      />
      <button className="btn-primary text-sm">Claim</button>
    </div>
  );
}
