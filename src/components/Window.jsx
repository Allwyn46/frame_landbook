export default function Window({ title, children, className = '' }) {
  return (
    <div
      className={`rounded-2xl bg-white border border-line shadow-[0_12px_36px_rgba(10,10,10,0.06)] overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-line bg-white">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        {title && (
          <span className="text-xs font-medium text-muted truncate">
            {title}
          </span>
        )}
        <div className="w-8" />
      </div>
      <div>{children}</div>
    </div>
  );
}
