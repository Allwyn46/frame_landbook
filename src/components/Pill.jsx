export default function Pill({ icon, children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-ink ${className}`}
    >
      {icon && (
        <span className="inline-flex items-center justify-center shrink-0">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </span>
  );
}
