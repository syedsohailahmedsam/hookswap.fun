"use client";

export function TokenActivity({ token }: { token?: string }) {
  return (
    <div className="rounded-xl border border-gray-800 p-4">
      <h4 className="font-medium mb-3">Recent Activity</h4>
      <div className="text-sm text-gray-500">
        {token ? `Trades for ${token.slice(0, 8)}…` : "Select a token to view activity"}
      </div>
    </div>
  );
}
