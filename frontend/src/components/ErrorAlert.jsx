import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

export function ErrorAlert({
  title = 'Something went wrong',
  message,
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center text-center gap-3 py-10 px-4 rounded-card border border-border-light dark:border-border-dark"
    >
      <AlertCircle size={40} className="text-error" aria-hidden="true" />
      <h3 className="font-semibold text-lg text-text-primary-light dark:text-text-primary-dark">
        {title}
      </h3>
      {message && (
        <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark max-w-sm">
          {message}
        </p>
      )}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry} className="mt-2">
          Retry
        </Button>
      )}
    </div>
  );
}