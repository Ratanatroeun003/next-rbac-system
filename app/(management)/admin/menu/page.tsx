import { getMenuList } from '@/features/admin/queries';
import { requireAdmin } from '@/lib/auth-helper';
import List from '@/features/admin/components/menu-list';
import { PlusIcon } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { TableSkeleton } from '@/components/shared/table-skeleton';
async function Content() {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const menus = await getMenuList(user.storeId);
  return (
    <section className="space-y-6">
      <List menus={menus} />
    </section>
  );
}
export default function Page() {
  return (
    <main className="space-y-6">
      <PageHeader
        title="Menus Management"
        description="Manage all menus in your store"
        badge={
          <Button
            nativeButton={false}
            render={
              <Link href="/admin/menu/create">
                <PlusIcon />
                Add Menu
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
