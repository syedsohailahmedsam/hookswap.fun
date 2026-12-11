"use client";

export function HooksBrowsePanel() {
  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <input
          className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm"
          placeholder="Search hooks or tokens..."
        />
        <button className="btn-primary text-sm">Search</button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-gray-800 p-4 text-center text-gray-500">
          Hook / token cards load from the API
        </div>
      </div>
    </div>
  );
}
