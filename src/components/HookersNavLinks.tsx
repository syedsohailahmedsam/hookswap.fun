"use client";

import Link from "next/link";

export function HookersNavLinks() {
  return (
    <nav className="flex gap-4 text-sm">
      <Link href="/hookers" className="hover:text-blue-400">Overview</Link>
      <Link href="/hookers#mint" className="hover:text-blue-400">Mint</Link>
      <Link href="/hookers#portfolio" className="hover:text-blue-400">Portfolio</Link>
    </nav>
  );
}
