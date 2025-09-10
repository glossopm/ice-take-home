import type { Invoice } from "../types";

export function InvoiceHistory({ invoices }: { invoices: Invoice[] }) {
  if (invoices.length === 0) return <p className="text-gray-700">No invoices yet.</p>;
  return (
    <ul className="divide-y" aria-live="polite">
      {invoices.map((i) => (
        <li key={i.id} className="py-2 text-sm">
          <span className="text-gray-700">{new Date(i.dateISO).toLocaleString("en-GB")}</span> —{" "}
          <strong>{i.songName}</strong> by {i.author} — Progress at click: {(i.progressAtClick * 100).toFixed(0)}%
        </li>
      ))}
    </ul>
  );
}