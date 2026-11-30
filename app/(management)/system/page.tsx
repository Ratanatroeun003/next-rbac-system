import React from 'react';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { Suspense } from 'react';
import Count from '@/features/sys/components/dashboard-count';
import RecentStore from '@/features/sys/components/dashboard-recent-store';
import { DashboardSkeleton } from '@/components/shared/dashboard-skeleton';

const Content = async () => {
  await requireSuperAdmin();
  return (
    <section className="space-y-6">
      <Count />
      <RecentStore />
    </section>
  );
};

export default function Page() {
  return (
    <Suspense fallback={<DashboardSkeleton statsCount={2} tableRows={5} />}>
      <Content />
    </Suspense>
  );
}
