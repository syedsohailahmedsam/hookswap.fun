export async function fetchNativeUsd(): Promise<number | null> {
  try {
    const res = await fetch("/api/native-usd");
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.usd === "number" ? data.usd : null;
  } catch {
    return null;
  }
}
