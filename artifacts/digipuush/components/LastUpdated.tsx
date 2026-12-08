function formatDate(dateStr: string) {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function LastUpdated({ date, onDark = false }: { date: string; onDark?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
        onDark ? "bg-white/15 text-white" : "bg-sky text-cobalt"
      }`}
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sun" />
      Last updated: <time dateTime={date}>{formatDate(date)}</time>
    </p>
  );
}
