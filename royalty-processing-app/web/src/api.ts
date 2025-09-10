import type { Song } from "./types";

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

export async function fetchSongs(signal?: AbortSignal): Promise<Song[]> {
  const res = await fetch(`${API_URL}/api/songs`, { signal });
  if (!res.ok) throw new Error(`Failed to fetch songs: ${res.status}`);
  const data = (await res.json()) as unknown;

  if (!Array.isArray(data)) throw new Error("Schema mismatch: expected array");
  for (const s of data as any[]) {
    if (
      typeof s?.id !== "number" ||
      typeof s?.name !== "string" ||
      typeof s?.author !== "string" ||
      typeof s?.progress !== "number" ||
      s.progress < 0 || s.progress > 1
    ) throw new Error("Schema mismatch: invalid song shape");
  }
  return data as Song[];
}