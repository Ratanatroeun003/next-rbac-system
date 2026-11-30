import { FormSkeleton } from '@/components/shared/form-skeleton';
import { PageHeader } from '@/components/shared/page-header';
import { Create } from '@/features/sys/components/store-create';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { Suspense } from 'react';
const Content = async () => {
  await requireSuperAdmin();
  return (
    <section>
      <Create />
    </section>
  );
};
export default function Page() {
  return (
    <main className="max-w-2xl mx-auto p-6 space-y-6">
      <PageHeader
        title="Add New Store"
        description="Fill in the information below to create a new store to your system."
        backHref="/system/stores"
        backLabel="Back to stores"
      />
      <Suspense fallback={<FormSkeleton />}>
        <Content />
      </Suspense>
    </main>
  );
}
