import { notFound } from 'next/navigation';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { getStorDetail } from '@/features/sys/queries';
import { Info } from '@/features/sys/components/store-info';
import { Actions } from '@/features/sys/components/store-actions';
import { PageHeader } from '@/components/shared/page-header';
import { Button } from '@/components/ui/button';
import { Suspense } from 'react';
import { FormSkeleton } from '@/components/shared/form-skeleton';
async function Content({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdmin();
  const { id } = await params;
  const store = await getStorDetail(id);
  if (!store) notFound();
  return (
    <section className="space-y-6">
      <PageHeader
        title="Store Details"
        description="View and manage store information."
        backHref="/system/stores"
        backLabel="Back to stores"
        badge={
          <Button variant={store.isActive ? 'default' : 'destructive'}>
            {store.isActive ? 'Active' : 'Inactive'}
          </Button>
        }
      />
      <Info store={store} />
      <Actions store={store} />
    </section>
  );
}
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <Suspense fallback={<FormSkeleton fields={6} />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
