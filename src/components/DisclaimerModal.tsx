"use client";

export function DisclaimerModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 rounded-xl max-w-lg w-full p-6 border border-gray-700">
        <h2 className="text-xl font-bold mb-4">Disclaimer</h2>
        <p className="text-sm text-gray-300 mb-4">
          HookSwap is experimental software. Tokens and NFTs launched through this platform may have no value.
          Always do your own research. This is not financial advice.
        </p>
        <button className="btn-primary w-full" onClick={onClose}>
          I Understand
        </button>
      </div>
    </div>
  );
}
