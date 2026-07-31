export function Input({
  value,
  onChange,
  placeholder = 'Paste YouTube or Instagram link...',
  error = '',
  disabled = false,
  ariaLabel = 'Media URL',
  id = 'media-url-input',
}) {
  const hasError = Boolean(error);

  return (
    <div className="w-full">
      <input
        id={id}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${id}-error` : undefined}
        className={`
          w-full h-[52px] px-4 rounded-input
          bg-surface-light dark:bg-surface-card-dark
          text-text-primary-light dark:text-text-primary-dark
          border transition-colors duration-200
          placeholder:text-text-secondary-light dark:placeholder:text-text-secondary-dark
          disabled:opacity-50 disabled:cursor-not-allowed
          focus:outline-none
          ${
            hasError
              ? 'border-error focus:border-error'
              : 'border-border-light dark:border-border-dark focus:border-primary'
          }
        `}
      />
      {hasError && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}