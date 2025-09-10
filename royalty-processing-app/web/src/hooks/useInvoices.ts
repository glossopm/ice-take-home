import { useState, useCallback } from "react";
import type { Song, Invoice } from "../types";

export function useInvoices() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [lastClickBySong, setLastClickBySong] = useState<Record<number, { dateISO: string; progressAtClick: number }>>({});

  const issueInvoice = useCallback((song: Song) => {
    const dateISO = new Date().toISOString();
    const invoice: Invoice = {
      id: `${dateISO}-${song.id}`,
      dateISO,
      songId: song.id,
      songName: song.name,
      author: song.author,
      progressAtClick: song.progress
    };
    setInvoices(prev => [invoice, ...prev]);
    setLastClickBySong(prev => ({
      ...prev,
      [song.id]: { dateISO, progressAtClick: song.progress }
    }));
  }, []);

  return { invoices, lastClickBySong, issueInvoice };
}
