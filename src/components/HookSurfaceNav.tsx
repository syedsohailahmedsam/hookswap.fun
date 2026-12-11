"use client";

import Link from "next/link";

const LINKS = [
  { href: "/hooks", label: "Browse" },
  { href: "/hooks/marketplace", label: "Marketplace" },
  { href: "/hook-nft", label: "Hook NFT" },
];

export function HookSurfaceNav() {
  return (
    <nav className="flex gap-4 text-sm border-b border-gray-800 pb-3 mb-6">
      {LINKS.map((l) => (
        <Link key={l.href} href={l.href} className="hover:text-blue-400">
          {l.label}
        </Link>
      ))}
    </nav>
  );
}
