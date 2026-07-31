import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Settings', href: '/settings' },
  { label: 'About', href: '/about' },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-border-light dark:border-border-dark">
      <nav
        aria-label="Main navigation"
        className="max-w-page mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between"
      >
        <Link to="/" className="flex items-center gap-2 font-semibold text-lg">
          <Download size={22} className="text-primary" aria-hidden="true" />
          MediaFlow
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-primary'
                    : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-primary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <ThemeToggle />
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="h-11 w-11 flex items-center justify-center rounded-lg text-text-primary-light dark:text-text-primary-dark"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden border-t border-border-light dark:border-border-dark px-4 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.href}
              to={link.href}
              end={link.href === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-primary'
                    : 'text-text-secondary-light dark:text-text-secondary-dark hover:text-primary'
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}