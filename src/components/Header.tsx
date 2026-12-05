import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

const navItems = [
  { to: '/', key: 'home' },
  { to: '/education', key: 'education' },
  { to: '/learning', key: 'learning' },
  { to: '/activities', key: 'activities' },
  { to: '/projects', key: 'projects' },
  { to: '/plans', key: 'plans' },
  { to: '/contact', key: 'contact' },
] as const;

export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [t]);

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="text-base font-semibold text-neutral-900">
          {t.home.name}
        </Link>

        <nav className="hidden md:block" aria-label={t.meta.siteTitle}>
          <ul className="flex items-center gap-1">
            {navItems.map(({ to, key }) => (
              <li key={key}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'bg-accent-50 font-medium text-accent-700'
                        : 'text-neutral-600 hover:text-accent-600'
                    }`
                  }
                >
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-neutral-700 hover:bg-neutral-100 md:hidden"
            aria-expanded={open}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-neutral-200 md:hidden" aria-label={t.meta.siteTitle}>
          <ul className="mx-auto max-w-4xl space-y-1 px-4 py-3">
            {navItems.map(({ to, key }) => (
              <li key={key}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-md px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'bg-accent-50 font-medium text-accent-700'
                        : 'text-neutral-700 hover:bg-neutral-100'
                    }`
                  }
                >
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
