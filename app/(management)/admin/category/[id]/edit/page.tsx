import { FormSkeleton } from '@/components/shared/form-skeleton';
import { PageHeader } from '@/components/shared/page-header';
import Edit from '@/features/admin/components/category-edit';
import { getCateById } from '@/features/admin/queries';
import { requireAdmin } from '@/lib/auth-helper';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
interface PageProp {
  params: Promise<{ id: string }>;
}
async function Content({ params }: PageProp) {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const { id } = await params;
  const category = await getCateById(id, user.storeId);
  if (!category) {
    notFound();
  }
  return (
    <section>
      <Edit category={category} />
    </section>
  );
}
export default function Page({ params }: PageProp) {
  return (
    <main className="space-y-6">
      <PageHeader
        backHref="/admin/category"
        backLabel="Back to category list"
        title="Edit Category"
        description="Update category information."
      />
      <Suspense fallback={<FormSkeleton fields={4} />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
