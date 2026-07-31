const APP_VERSION = '1.0.0';
const SUPPORTED_PLATFORMS = ['YouTube', 'Instagram'];

export function Footer() {
  return (
    <footer className="border-t border-border-light dark:border-border-dark mt-auto">
      <div className="max-w-page mx-auto px-4 md:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-secondary-light dark:text-text-secondary-dark">
        <div className="flex items-center gap-2">
          <span className="font-medium text-text-primary-light dark:text-text-primary-dark">
            MediaFlow
          </span>
          <span>v{APP_VERSION}</span>
        </div>

        <div>Supports: {SUPPORTED_PLATFORMS.join(', ')}</div>

        <div>&copy; {new Date().getFullYear()} MediaFlow. All rights reserved.</div>
      </div>
    </footer>
  );
}