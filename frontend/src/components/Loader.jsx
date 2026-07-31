const SIZE_MAP = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-10 w-10 border-[3px]',
};

export function Loader({ size = 'md', label = 'Loading' }) {
  return (
    <div role="status" aria-label={label} className="inline-flex items-center justify-center">
      <span
        className={`
          ${SIZE_MAP[size]}
          border-border-light dark:border-border-dark
          border-t-primary rounded-full animate-spin
        `}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}