export default function Button({
  variant = 'dark',
  children,
  className = '',
  ...props
}) {
  const styles =
    variant === 'light'
      ? 'bg-white text-ink border border-line hover:bg-mist'
      : 'bg-ink text-white hover:opacity-90';

  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition cursor-pointer ${styles} ${className}`}
      {...props}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="text-base leading-none">
        ›
      </span>
    </button>
  );
}
