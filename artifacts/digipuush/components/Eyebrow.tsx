export function Eyebrow({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-sm font-bold ${light ? "text-white" : "text-orange-dark"} ${className}`}
    >
      <span aria-hidden="true" className="h-1 w-8 shrink-0 rounded-full bg-flame" />
      {children}
    </p>
  );
}
