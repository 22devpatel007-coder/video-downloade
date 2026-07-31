const VARIANT_CLASSES = {
  primary:
    'bg-primary text-white hover:bg-primary-hover disabled:bg-gray-400 disabled:cursor-not-allowed',
  secondary:
    'bg-transparent border border-primary text-primary hover:bg-primary/5 disabled:border-gray-400 disabled:text-gray-400 disabled:cursor-not-allowed',
  danger:
    'bg-error text-white hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed',
};

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  loading = false,
  fullWidth = false,
  ariaLabel,
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading}
      className={`
        h-[52px] px-6 rounded-btn font-medium text-base
        transition-colors duration-200
        flex items-center justify-center gap-2
        ${fullWidth ? 'w-full' : 'w-auto'}
        ${VARIANT_CLASSES[variant]}
        ${className}
      `}
    >
      {loading ? (
        <span
          className="h-5 w-5 border-2 border-white/40 border-t-white rounded-full animate-spin"
          aria-hidden="true"
        />
      ) : (
        children
      )}
    </button>
  );
}