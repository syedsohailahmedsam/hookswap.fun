"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { NetworkSwitcher } from "./NetworkSwitcher";

export function Header() {
  return (
    <header className="border-b border-gray-800 sticky top-0 bg-black/80 backdrop-blur z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/hooks" className="hover:text-blue-400">Hooks</Link>
          <Link href="/brokers" className="hover:text-blue-400">Brokers</Link>
          <Link href="/hookers" className="hover:text-blue-400">Hookers</Link>
          <Link href="/dust" className="hover:text-blue-400">Dust</Link>
        </nav>
        <div className="flex items-center gap-3">
          <NetworkSwitcher />
          {/* ConnectButton from RainbowKit would go here */}
        </div>
      </div>
    </header>
  );
}
