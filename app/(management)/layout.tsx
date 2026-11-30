import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { ManagementSidebar } from '@/components/layout/mgt-sidebar';
import { auth } from '@/lib/auth';
import React, { Suspense } from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { redirect } from 'next/navigation';

async function ManagementBody({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session) redirect('/sign-in');
  return (
    <TooltipProvider>
      <SidebarProvider>
        <ManagementSidebar
          user={{
            name: session.user.username,
            role: session.user.role,
          }}
        />
        <main className="flex-1 flex flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:px-6">
            <SidebarTrigger className="-ml-1" />
            <div className="flex-1" />
          </header>
          <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl">{children}</div>
          </div>
        </main>
      </SidebarProvider>
    </TooltipProvider>
  );
}
export default function ManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <p className="flex min-h-screen w-full items-center justify-center">
          Loading workspace...
        </p>
      }
    >
      <ManagementBody>{children}</ManagementBody>
    </Suspense>
  );
}
