export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`font-bold text-xl ${className}`}>
      HookSwap<span className="text-blue-500">.fun</span>
    </div>
  );
}
