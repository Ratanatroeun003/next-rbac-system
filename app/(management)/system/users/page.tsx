import { requireSuperAdmin } from '@/lib/auth-helper';
import List from '@/features/sys/components/user-list';
import { Suspense } from 'react';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { TableSkeleton } from '@/components/shared/table-skeleton';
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
        title="Users Management"
        description="Manage users in system."
        badge={
          <Button
            nativeButton={false}
            render={
              <Link href="/system/users/create">
                <Plus />
                Add User
              </Link>
            }
          />
        }
      />
      <Suspense fallback={<TableSkeleton rows={6} />}>
        <Content />
      </Suspense>
    </main>
  );
}
