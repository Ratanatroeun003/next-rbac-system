// app/admin/menu/create/page.tsx
import Create from '@/features/admin/components/menu-create';
import { requireAdmin } from '@/lib/auth-helper';
import { getCateSelect } from '@/features/admin/queries';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/shared/page-header';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
export const metadata: Metadata = {
  title: 'Add New Menu Item',
  description: 'Create a new dish for your sgetCateSelecttore.',
};
async function Content() {
  const user = await requireAdmin();
  if (!user.storeId) notFound();
  const categories = await getCateSelect(user.storeId);
  return (
    <section>
      <Create categories={categories} />
    </section>
  );
}
export default function Page() {
  return (
    <main className="w-full max-w-2xl mx-auto space-y-6">
      <PageHeader
        title="Add New Menu"
        description="Fill in the details below to add a new menu to your store."
        backHref="/admin/menu"
        backLabel="Back to menus list"
      />
      <Suspense>
        <Content />
      </Suspense>
    </main>
  );
}
