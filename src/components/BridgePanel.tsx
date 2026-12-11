"use client";

export function BridgePanel() {
  return (
    <div className="rounded-xl border border-gray-800 p-6">
      <h3 className="text-lg font-semibold mb-4">Bridge</h3>
      <p className="text-sm text-gray-400 mb-4">
        Cross-chain bridging powered by LayerZero / Stargate / LiFi.
      </p>
      <div className="text-center text-gray-500 py-8">
        Select source and destination chains to bridge assets.
      </div>
    </div>
  );
}
