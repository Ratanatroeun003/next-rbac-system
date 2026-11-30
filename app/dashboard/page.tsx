import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
export default async function Page() {
  const session = await auth();
  if (!session?.user) {
    redirect('/sign-in');
  }
  if (session.user.role === 'SUPER_ADMIN') {
    redirect('/system');
  }
  if (session.user.role === 'ADMIN') {
    redirect('/admin');
  }
  redirect('/unauthorized');
}
