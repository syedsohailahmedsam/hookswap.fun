"use client";

export function TrendingCarousel() {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Trending</h2>
      <div className="flex gap-4 overflow-x-auto pb-4">
        <div className="min-w-[200px] rounded-xl border border-gray-800 p-4 text-center text-gray-500">
          Trending tokens carousel
        </div>
      </div>
    </section>
  );
}
