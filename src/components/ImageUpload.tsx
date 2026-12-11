"use client";

import { useState } from "react";

export function ImageUpload({ onUploaded }: { onUploaded?: (url: string) => void }) {
  const [preview, setPreview] = useState<string | null>(null);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    // Full version uploads to API / storage and returns permanent URL
    onUploaded?.(url);
  };

  return (
    <div className="space-y-2">
      <input type="file" accept="image/*" onChange={onFile} className="text-sm" />
      {preview && (
        <img src={preview} alt="preview" className="w-24 h-24 object-cover rounded" />
      )}
    </div>
  );
}
