import { Check, X } from "lucide-react";

export type ComparisonRow = {
  label: string;
  left: string | boolean;
  right: string | boolean;
};

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-sun text-ink">
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
    ) : (
      <span className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-navy/5 text-slate">
        <X className="h-4 w-4" />
      </span>
    );
  }
  return <span>{value}</span>;
}

export function ComparisonTable({
  leftLabel,
  rightLabel,
  rows,
}: {
  leftLabel: string;
  rightLabel: string;
  rows: ComparisonRow[];
}) {
  return (
    <div className="overflow-x-auto rounded-[1.75rem] border-2 border-navy/10 shadow-[0_30px_60px_-40px_rgba(31,58,147,0.5)]">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <thead>
          <tr className="text-left">
            <th className="bg-sky px-5 py-5 font-display text-base font-bold text-navy">Factor</th>
            <th className="bg-sky px-5 py-5 text-center font-display text-base font-bold text-navy">{leftLabel}</th>
            <th className="bg-cobalt px-5 py-5 text-center font-display text-base font-bold text-white">{rightLabel}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-navy/10 bg-white">
          {rows.map((row) => (
            <tr key={row.label} className="transition-colors hover:bg-sky/60">
              <td className="px-5 py-4 font-semibold text-navy">{row.label}</td>
              <td className="px-5 py-4 text-center text-slate">
                <Cell value={row.left} />
              </td>
              <td className="bg-sky/50 px-5 py-4 text-center font-medium text-navy">
                <Cell value={row.right} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
