import { requireSuperAdmin } from '@/lib/auth-helper';
import { getStoreSelect } from '@/features/sys/queries';
import Create from '@/features/sys/components/user-create';
import { PageHeader } from '@/components/shared/page-header';
import { Suspense } from 'react';
import { FormSkeleton } from '@/components/shared/form-skeleton';

async function Content() {
  await requireSuperAdmin();
  const stores = await getStoreSelect();
  return (
    <section>
      <Create stores={stores} />
    </section>
  );
}
export default function Page() {
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6">
      <PageHeader
        title="Create User"
        description="Fill in the information below to create user."
        backHref="/system/users"
        backLabel="Back to user list"
      />
      <Suspense fallback={<FormSkeleton fields={2} />}>
        <Content />
      </Suspense>
    </main>
  );
}
