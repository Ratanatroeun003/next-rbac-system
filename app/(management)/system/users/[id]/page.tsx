import { notFound } from 'next/navigation';
import { requireSuperAdmin } from '@/lib/auth-helper';
import { getUserDetail } from '@/features/sys/queries';
import { Info } from '@/features/sys/components/user-info';
import { PageHeader } from '@/components/shared/page-header';
import { getStoreSelect } from '@/features/sys/queries';
import { Suspense } from 'react';
import { FormSkeleton } from '@/components/shared/form-skeleton';
import { User } from 'lucide-react';
import { ChangeStore } from '@/features/sys/components/user-store-change';
import { ChangePassword } from '@/features/sys/components/user-change-password';
import { ToggleStatusButton } from '@/features/sys/components/user-toggle-status';
interface PageProp {
  params: Promise<{ id: string }>;
}
async function Content({ params }: PageProp) {
  await requireSuperAdmin();
  const { id } = await params;
  const [user, stores] = await Promise.all([
    getUserDetail(id),
    getStoreSelect(),
  ]);
  if (!user) notFound();
  return (
    <section className="space-y-2">
      <Info user={user} />
      {user.role === 'ADMIN' && user.storeId && (
        <ChangeStore
          userId={user.id}
          currentStoreId={user.storeId}
          stores={stores}
        />
      )}
      <ChangePassword userId={user.id} />
      <ToggleStatusButton userId={user.id} disabled={user.disabled} />
    </section>
  );
}
export default function Page({ params }: PageProp) {
  return (
    <main className="mx-auto max-w-xl space-y-6">
      <PageHeader
        title="User information"
        description="Information & Actions"
        backHref="/system/users"
        backLabel="Back to list"
        badge={<User />}
      />
      <Suspense fallback={<FormSkeleton fields={6} />}>
        <Content params={params} />
      </Suspense>
    </main>
  );
}
