import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-800 mt-16 py-8">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-sm text-gray-500">
          © {new Date().getFullYear()} HookSwap.fun — Open source
        </div>
        <div className="flex gap-6 text-sm">
          <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
          <a href="https://github.com/syedsohailahmedsam/hookswap.fun" target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
