"use client";

import { useParams } from "next/navigation";

export default function TokenManagePage() {
  const params = useParams();
  const address = params?.address as string;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">Manage Token</h1>
      <p className="font-mono text-sm text-gray-400 mb-8">{address}</p>
      <div className="rounded-xl border border-gray-800 p-6 text-gray-500">
        Owner controls, fees, metadata updates
      </div>
    </div>
  );
}
