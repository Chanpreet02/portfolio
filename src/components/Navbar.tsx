import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { siteContent } from '../data/content';
import { useEffects } from '../context/EffectsContext';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme, scrollToTarget } = useEffects();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    setMobileOpen(false);
    if (href === '/projects') return;

    if (href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.slice(1); // '#about'
      if (location.pathname !== '/') {
        navigate('/');
        window.setTimeout(() => scrollToTarget(targetId), 140);
      } else {
        scrollToTarget(targetId);
      }
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-borderc bg-bg-glass backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') scrollToTarget(0);
          }}
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-text-primary"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-accent/40 bg-accent-soft text-xs font-mono text-accent">
            CS
          </span>
          <span>{siteContent.nav.brand}</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {siteContent.nav.links.map((item) =>
            item.href === '/projects' ? (
              <Link
                key={item.label}
                to="/projects"
                className={`link-underline text-sm font-medium transition-colors ${
                  location.pathname === '/projects'
                    ? 'text-accent'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(item.href, e)}
                className="link-underline text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-borderc bg-bg-elevated text-text-primary hover:border-accent/60 transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-warm" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-borderc bg-bg-elevated text-text-primary md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-borderc bg-bg-secondary px-6 py-5 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {siteContent.nav.links.map((item) => (
              <li key={item.label}>
                {item.href === '/projects' ? (
                  <Link
                    to="/projects"
                    onClick={() => setMobileOpen(false)}
                    className="block text-base font-medium text-text-primary hover:text-accent"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(item.href, e)}
                    className="block text-base font-medium text-text-primary hover:text-accent"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
