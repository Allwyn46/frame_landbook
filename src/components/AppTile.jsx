export default function AppTile({
  letter,
  color = 'bg-ink',
  badge,
  className = '',
}) {
  const isHex = typeof color === 'string' && color.startsWith('#');
  const bgClass = isHex ? '' : color;
  const style = isHex ? { backgroundColor: color } : undefined;

  return (
    <div
      style={style}
      className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm select-none ${bgClass} ${className}`}
    >
      <span className="text-xl font-semibold leading-none">{letter}</span>
      {badge !== undefined && badge !== null && (
        <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white shadow">
          {badge}
        </span>
      )}
    </div>
  );
}
