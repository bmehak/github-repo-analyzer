'use client'; 

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GitBranch, History, Home, MoonStar, SunMedium } from 'lucide-react';
import { useTheme } from '@/components/theme/ThemeProvider';

const Navbar = () => {

  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { href: '/', label: 'Analyze', icon: Home },
    { href: '/history', label: 'History', icon: History },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-brand-border bg-brand-surface/80 backdrop-blur-sm">
      {}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">

          {}
          <Link href="/" className="flex items-center gap-2 font-semibold text-brand-text hover:text-brand-accent transition-colors">
            <GitBranch size={20} className="text-brand-accent" />
            <span>RepoAnalyzer</span>
          </Link>

          {}
          <div className="flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {

              const isActive = pathname === href;

              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-brand-accent/10 text-brand-accent'
                      : 'text-brand-muted hover:text-brand-text hover:bg-brand-border/30'
                  }`}
                >
                  <Icon size={15} />
                  {label}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={toggleTheme}
              className="ml-1 inline-flex items-center gap-1.5 rounded-md border border-brand-border px-3 py-1.5 text-sm text-brand-muted transition-colors hover:border-brand-accent/50 hover:text-brand-text"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <SunMedium size={15} /> : <MoonStar size={15} />}
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;