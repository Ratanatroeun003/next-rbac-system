import { PageHeader } from '@/components/shared/page-header';
import { TableSkeleton } from '@/components/shared/table-skeleton';
import { Button } from '@/components/ui/button';
import List from '@/features/sys/components/store-list';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { PlusIcon } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
async function Content() {
  await requireSuperAdmin();
  return (
    <section className="space-y-6">
      <List />
    </section>
  );
}
export default function Page() {
  return (
    <main className="space-y-6">
      <PageHeader
        title="Stores Management"
        description="Manage stores in system."
        badge={
          <Button
            nativeButton={false}
            render={
              <Link href="/system/stores/create">
                <PlusIcon /> Add store
              </Link>
            }
          />
        }
      />
      <Suspense fallback={<TableSkeleton />}>
        <Content />
      </Suspense>
    </main>
  );
}
