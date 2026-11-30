import Edit from '@/features/admin/components/menu-edit';
import { requireAdmin } from '@/lib/auth-helper';
import { notFound } from 'next/navigation';
import { getMenuById, getCateSelect } from '@/features/admin/queries';
import { PageHeader } from '@/components/shared/page-header';
import { Suspense } from 'react';
import { FormSkeleton } from '@/components/shared/form-skeleton';
interface PageProp {
  params: Promise<{ id: string }>;
}
async function Content({ params }: PageProp) {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const { id } = await params;
  const [menu, categories] = await Promise.all([
    getMenuById(id, user.storeId),
    getCateSelect(user.storeId),
  ]);
  if (!menu) notFound();
  return (
    <section>
      <Edit menu={menu} categories={categories} />
    </section>
  );
}
export default function Page({ params }: PageProp) {
  return (
    <main>
      <PageHeader
        title="Edit Menu"
        description="Update menu information"
        backHref="/admin/menu"
        backLabel="Back to menus list"
      />
      <Suspense fallback={<FormSkeleton fields={6} />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
