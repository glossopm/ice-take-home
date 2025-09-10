export function ProgressBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div className="w-full h-3 bg-gray-200 rounded" aria-label={`Progress ${pct.toFixed(0)}%`}>
      <div className="h-3 rounded bg-blue-500" style={{ width: `${pct}%` }} />
    </div>
  );
}