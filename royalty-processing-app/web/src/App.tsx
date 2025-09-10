import { useEffect, useMemo } from "react";
import { useSongsStore } from "./hooks/useSongsStore";
import { SongsTable } from "./components/SongsTable";
import { InvoiceHistory } from "./components/InvoiceHistory";
import "./index.css";

export function App() {
  const {
    songsById,
    songIds,
    invoices,
    lastClickBySong,
    status,
    error,
    loadSongs,
    issueInvoice
  } = useSongsStore();

  useEffect(() => {
    const controller = new AbortController();
    loadSongs(controller.signal);
    return () => controller.abort();
  }, [loadSongs]);

  const songs = useMemo(
    () => songIds.map((id) => songsById[id]),
    [songIds, songsById]
  );

  return (
    <div className="mx-auto max-w-5xl p-6 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">Songs</h1>
      </header>

      {status === "error" && (
        <p role="alert" className="text-red-600">Error: {error}</p>
      )}

      <SongsTable
        songs={songs}
        lastClickBySong={lastClickBySong}
        onIssueInvoice={issueInvoice}
        loading={status === "loading"}
      />

      <section>
        <h2 className="text-xl font-semibold mb-2">Invoice history</h2>
        <InvoiceHistory invoices={invoices} />
      </section>
    </div>
  );
}