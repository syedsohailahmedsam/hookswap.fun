"use client";

import Link from "next/link";

const ITEMS = [
  { href: "/", label: "Home" },
  { href: "/hooks", label: "Hooks" },
  { href: "/brokers", label: "Brokers" },
  { href: "/dust", label: "Dust" },
];

export function MobileBottomNav() {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black/90 border-t border-gray-800 flex justify-around py-2 z-40">
      {ITEMS.map((i) => (
        <Link key={i.href} href={i.href} className="text-xs text-gray-400 hover:text-white">
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
