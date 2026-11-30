import { FormSkeleton } from '@/components/shared/form-skeleton';
import { PageHeader } from '@/components/shared/page-header';
import Create from '@/features/admin/components/category-create';
import { requireAdmin } from '@/lib/auth-helper';
import { Suspense } from 'react';
async function Content() {
  await requireAdmin();
  return (
    <section>
      <Create />
    </section>
  );
}
export default function Page() {
  return (
    <main className="space-y-6">
      <PageHeader
        backHref="/admin/category"
        backLabel="Back to category list"
        title="Add New Category"
        description="Fill in the information below to create a new category for your store"
      />
      <Suspense fallback={<FormSkeleton fields={4} />}>
        <Content />
      </Suspense>
    </main>
  );
}
