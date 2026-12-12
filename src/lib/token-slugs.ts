/** Client helpers for vanity slug claim / lookup via Supabase + API. */
export async function lookupSlug(slug: string) {
  const res = await fetch(`/api/slug?slug=${encodeURIComponent(slug)}`);
  if (!res.ok) return null;
  return res.json();
}
