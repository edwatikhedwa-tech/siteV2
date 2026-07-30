import { NavLink, Link } from 'react-router-dom';
import { Moon, Sun, Menu, X, Network, Languages } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '@/context/useTheme';
import { useLang } from '@/context/useLang';

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/process', key: 'nav.process' },
  { to: '/projects', key: 'nav.projects' },
  { to: '/thinking', key: 'nav.thinking' },
  { to: '/skills', key: 'nav.skills' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
];

export function Navbar() {
  const { theme, toggle } = useTheme();
  const { lang, toggle: toggleLang, t } = useLang();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="group flex items-center gap-2 font-bold tracking-tight">
          <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-lg bg-primary text-white shadow-glow">
            <Network className="h-5 w-5" />
            <span className="scanline absolute inset-0" />
          </span>
          <span className="hidden sm:inline">{t('nav.brand')}</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-muted hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {t(l.key)}
                  {isActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary glow-line" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label={t('nav.lang')}
            className="mono flex h-10 items-center gap-1.5 rounded-lg border border-strong px-2.5 text-xs font-semibold text-muted transition-colors hover:text-primary"
          >
            <Languages className="h-4 w-4" />
            {lang.toUpperCase()}
          </button>
          <button
            onClick={toggle}
            aria-label={t('nav.theme')}
            className="grid h-10 w-10 place-items-center rounded-lg border border-strong text-muted transition-colors hover:text-primary"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setOpen(o => !o)}
            aria-label={t('nav.menu')}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-lg border border-strong text-muted lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-border bg-bg-elev lg:hidden">
          <div className="container-page flex flex-col py-2">
            {links.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'text-primary' : 'text-muted'}`
                }
              >
                {t(l.key)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
