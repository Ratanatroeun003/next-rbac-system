import { FormSkeleton } from '@/components/shared/form-skeleton';
import { PageHeader } from '@/components/shared/page-header';
import { Update } from '@/features/sys/components/store-update';
import { getStoreById } from '@/features/sys/queries';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
async function Content({ params }: { params: Promise<{ id: string }> }) {
  await requireSuperAdmin();
  const { id } = await params;
  const store = await getStoreById(id);
  if (!store) notFound();
  return (
    <section className="space-y-6 p-6">
      <PageHeader
        title="Update Store"
        description={`Editing details for ${store.name}`}
        backHref="/system/stores"
        backLabel="Back to stores"
      />
      <Update id={id} store={store} />
    </section>
  );
}
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <main className="mx-auto max-w-2xl">
      <Suspense fallback={<FormSkeleton fields={6} />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
