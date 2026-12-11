export default function DisclaimerPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">Disclaimer</h1>
      <div className="prose prose-invert text-gray-300 space-y-4">
        <p>
          HookSwap.fun is experimental open-source software. Tokens, NFTs, and any assets
          created or traded through this platform may have no intrinsic value and can lose
          all value.
        </p>
        <p>
          Nothing on this site constitutes financial, investment, or legal advice.
          Always do your own research and never invest more than you can afford to lose.
        </p>
        <p>
          Smart contracts may contain bugs. Use at your own risk.
        </p>
      </div>
    </div>
  );
}
