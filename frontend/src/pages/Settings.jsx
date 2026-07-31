import { ThemeToggle } from '../components/ThemeToggle';

export function Settings() {
  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6 py-8">
      <h1 className="text-3xl font-bold text-text-primary-light dark:text-text-primary-dark">
        Settings
      </h1>
      <div className="flex items-center justify-between border border-border-light dark:border-border-dark rounded-2xl p-4">
        <div>
          <p className="font-medium text-text-primary-light dark:text-text-primary-dark">
            Theme
          </p>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark">
            Switch between light, dark, or system.
          </p>
        </div>
        <ThemeToggle />
      </div>
    </div>
  );
}