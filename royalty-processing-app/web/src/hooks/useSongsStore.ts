import { useSongs } from "./useSongs";
import { useInvoices } from "./useInvoices";

export function useSongsStore() {
  const { songsById, songIds, status, error, loadSongs } = useSongs();
  const { invoices, lastClickBySong, issueInvoice } = useInvoices();

  return {
    songsById,
    songIds,
    invoices,
    lastClickBySong,
    status,
    error,
    loadSongs,
    issueInvoice
  };
}
