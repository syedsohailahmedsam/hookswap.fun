"use client";

import { useParams } from "next/navigation";
import { TradePanel } from "@/components/TradePanel";
import { TokenActivity } from "@/components/TokenActivity";

export default function TokenPage() {
  const params = useParams();
  const address = (params?.address as string) || "";

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold font-mono mb-6">{address}</h1>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <TokenActivity token={address} />
        </div>
        <TradePanel token={address} />
      </div>
    </div>
  );
}
