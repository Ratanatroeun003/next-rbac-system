import { PageHeader } from '@/components/shared/page-header';
import { AuthMessage } from '@/features/auth/components/auth-message';
import SignInForm from '@/features/auth/components/signin-form';
import { FormSkeleton } from '@/components/shared/form-skeleton';
import { LockKeyhole } from 'lucide-react';
import { Suspense } from 'react';
type PageProps = {
  searchParams: Promise<{ reason?: string; callbackUrl?: string }>;
};
async function Content({ searchParams }: PageProps) {
  const { reason, callbackUrl } = await searchParams;
  return (
    <section className="space-y-6">
      <AuthMessage reason={reason} />
      <SignInForm callbackUrl={callbackUrl} />
    </section>
  );
}
export default function Page({ searchParams }: PageProps) {
  return (
    <main className="space-y-6">
      <PageHeader
        title="Welcome Back"
        description="Sign in your account to continue."
        badge={<LockKeyhole />}
      />
      <Suspense fallback={<FormSkeleton fields={2} />}>
        <Content searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
