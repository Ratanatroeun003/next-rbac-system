import Link from 'next/link';
import { auth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

import { LogOutIcon, LogInIcon, SettingsIcon, Store, Menu } from 'lucide-react';

import { signoutAction } from '@/features/auth/actions/signout';

const NAV_LINKS = [
  { href: '/', label: 'Stores' },
  { href: '/about', label: 'About' },
];
const ROLE_LINKS = {
  SUPER_ADMIN: {
    href: '/system',
    label: 'System',
    fullLabel: 'System Dashboard',
  },
  ADMIN: {
    href: '/admin',
    label: 'Admin',
    fullLabel: 'Admin Dashboard',
  },
} as const;

function getRoleLink(role?: string) {
  if (!role || !(role in ROLE_LINKS)) return null;

  return ROLE_LINKS[role as keyof typeof ROLE_LINKS];
}

export default async function HeaderActions() {
  const session = await auth();
  const roleLink = getRoleLink(session?.user?.role);

  return (
    <>
      <div className="hidden items-center gap-3 md:flex">
        {!session ? (
          <Button
            nativeButton={false}
            variant={'outline'}
            render={
              <Link href="/sign-in">
                Sign In
                <LogInIcon className="h-4 w-4" />
              </Link>
            }
          />
        ) : (
          <>
            {roleLink && (
              <Button
                size="sm"
                nativeButton={false}
                variant={'outline'}
                render={
                  <Link href={roleLink.href} title={roleLink.fullLabel}>
                    <SettingsIcon className="h-4 w-4" />
                    {roleLink.label}
                  </Link>
                }
              />
            )}
            <form action={signoutAction}>
              <Button
                variant="outline"
                size="sm"
                type="submit"
                className="text-destructive"
              >
                <span>Sign Out</span>
                <LogOutIcon className="h-4 w-4" />
              </Button>
            </form>
          </>
        )}
      </div>
      <Sheet>
        <SheetTrigger
          render={
            <Button
              size="icon"
              variant="outline"
              className="md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
          }
        />

        <SheetContent side="right" className="w-72 p-0">
          <SheetHeader className="border-b border-border/60 px-6 py-4">
            <SheetTitle className="flex items-center gap-2">
              <Store className="h-5 w-5 text-primary" />
              Sass Menu
            </SheetTitle>
          </SheetHeader>

          <nav className="flex flex-col gap-1 p-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-accent"
              >
                {item.label}
              </Link>
            ))}

            <div className="my-2 h-px bg-border" />

            {!session ? (
              <Link
                href="/sign-in"
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-blue-600 hover:bg-accent"
              >
                Sign In
                <LogInIcon className="h-4 w-4" />
              </Link>
            ) : (
              <>
                {roleLink && (
                  <Link
                    href={roleLink.href}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-blue-600 hover:bg-accent"
                  >
                    {roleLink.fullLabel}
                    <SettingsIcon className="h-4 w-4" />
                  </Link>
                )}

                <form action={signoutAction}>
                  <button
                    type="submit"
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-600 hover:bg-accent"
                  >
                    Sign Out
                    <LogOutIcon className="h-4 w-4" />
                  </button>
                </form>
              </>
            )}
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
