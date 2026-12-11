import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://hookswap.fun", lastModified: new Date() },
    { url: "https://hookswap.fun/hooks", lastModified: new Date() },
    { url: "https://hookswap.fun/brokers", lastModified: new Date() },
  ];
}
