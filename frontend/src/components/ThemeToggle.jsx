import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { THEME } from '../constants/theme';

const OPTIONS = [
  { value: THEME.LIGHT, icon: Sun, label: 'Light mode' },
  { value: THEME.DARK, icon: Moon, label: 'Dark mode' },
  { value: THEME.SYSTEM, icon: Monitor, label: 'System theme' },
];

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Theme selection"
      className="inline-flex items-center gap-1 p-1 rounded-btn bg-surface-light dark:bg-surface-card-dark border border-border-light dark:border-border-dark"
    >
      {OPTIONS.map(({ value, icon: Icon, label }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={label}
            onClick={() => setTheme(value)}
            className={`
              h-9 w-9 flex items-center justify-center rounded-lg
              transition-colors duration-200
              ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-text-secondary-light dark:text-text-secondary-dark hover:bg-black/5 dark:hover:bg-white/5'
              }
            `}
          >
            <Icon size={18} strokeWidth={2} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}