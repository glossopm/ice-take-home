import { memo } from "react";
import type { Song } from "../types";
import { ProgressBar } from "./ProgressBar";

type LastClick = Record<number, { dateISO: string; progressAtClick: number }>;

export const SongsTable = memo(function SongsTable({
  songs, lastClickBySong, onIssueInvoice, loading
}: { songs: Song[]; lastClickBySong: LastClick; onIssueInvoice: (s: Song) => void; loading: boolean; }) {
  if (loading && songs.length === 0) {
    return <div className="animate-pulse h-24 bg-gray-100 rounded" aria-hidden />;
  }
  if (songs.length === 0) {
    return <p className="text-gray-700">No songs.</p>;
  }
  return (
    <table className="w-full border-separate border-spacing-0 text-sm">
      <thead>
        <tr className="bg-gray-50 [&>th]:text-left [&>th]:px-3 [&>th]:py-2">
          <th scope="col">ID</th>
          <th scope="col">Song name</th>
          <th scope="col">Author</th>
          <th scope="col">Progress</th>
          <th scope="col">Issue Invoice</th>
          <th scope="col">Last Invoice</th>
        </tr>
      </thead>
      <tbody>
        {songs.map((s, idx) => {
          const meta = lastClickBySong[s.id];
          return (
            <tr
              key={s.id}
              className={`border-t transition-colors ${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-blue-50`}
              style={{ minHeight: 56 }}
            >
              <td className="px-3 py-2 align-middle">{s.id}</td>
              <td className="px-3 py-2 align-middle">{s.name}</td>
              <td className="px-3 py-2 align-middle">{s.author}</td>
              <td className="px-3 py-2 align-middle whitespace-nowrap">
                <ProgressBar value={s.progress} />
                <span className="ml-2 font-mono">{(s.progress * 100).toFixed(0)}%</span>
              </td>
              <td className="px-3 py-2 align-middle" style={{ minWidth: 140 }}>
                <button
                  type="button"
                  onClick={() => onIssueInvoice(s)}
                  className="px-2 py-1 border rounded text-sm font-medium hover:bg-gray-100 focus:outline-none focus:ring"
                  aria-label={`Issue invoice for ${s.name} by ${s.author}`}
                >
                  Issue Invoice
                </button>
              </td>
              <td className="px-3 py-2 align-middle" style={{ minWidth: 160, height: 40, verticalAlign: "middle", wordBreak: "break-word" }}>
                {meta ? (
                  <div className="flex flex-col justify-center h-full">
                    <span className="block text-xs text-gray-700">{new Date(meta.dateISO).toLocaleString("en-GB")}</span>
                    <span className="block text-xs text-gray-700">Progress: {(meta.progressAtClick * 100).toFixed(0)}%</span>
                  </div>
                ) : (
                  <span className="block text-xs text-gray-400">—</span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
});