import { useState, useCallback } from "react";
import type { Song } from "../types";
import { fetchSongs } from "../api";

export function useSongs() {
  const [songsById, setSongsById] = useState<Record<number, Song>>({});
  const [songIds, setSongIds] = useState<number[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | undefined>(undefined);

  const loadSongs = useCallback(async (signal?: AbortSignal) => {
    setStatus("loading");
    setError(undefined);
    try {
      const songs = await fetchSongs(signal);
      setSongsById(Object.fromEntries(songs.map(s => [s.id, s])));
      setSongIds(songs.map(s => s.id));
      setStatus("idle");
    } catch (e: any) {
      if (e.name !== "AbortError") {
        setStatus("error");
        setError(String(e));
      }
    }
  }, []);

  return { songsById, songIds, status, error, loadSongs };
}
