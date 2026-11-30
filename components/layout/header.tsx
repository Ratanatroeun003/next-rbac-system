import Link from 'next/link';
import { Suspense } from 'react';
import { Store } from 'lucide-react';

import { ModeToggle } from '@/features/theme/mode-toggle';
import HeaderActions from './header-actions';

const NAV_LINKS = [
  { href: '/', label: 'Stores' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight sm:text-xl"
        >
          <Store className="h-6 w-6 text-primary" />
          <span>T Show</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ModeToggle />
          <Suspense fallback={<div className="h-9 w-9" />}>
            <HeaderActions />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
