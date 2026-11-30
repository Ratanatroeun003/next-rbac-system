
import { redirect } from "next/navigation";
import { cache } from 'react';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export const requireAuth = cache(async () => {
  const session = await auth();
  if (!session?.user?.id) redirect('/sign-in');
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      id: true,
      username: true,
      role: true,
      disabled: true,
      storeId: true,
      store: { select: { isActive: true, slug: true } },
      tokenVersion: true
    },
  });
  if (!user || user.disabled) {
    redirect('/api/force-signout?reason=disabled');
  }
  if (user.tokenVersion !== session.user.tokenVersion) {
    redirect('/api/force-signout?reason=session-expired')
  }
  if (user.role === 'ADMIN' && (!user.storeId || !user.store?.isActive)) {
    redirect('/api/force-signout?reason=no-store');
  }
  return user
});
export type UserSession = Awaited<ReturnType<typeof requireAuth>>
export type AppRole = UserSession['role']
export const requireRole = async (allowedRoles: AppRole[]): Promise<UserSession> => {
  const user = await requireAuth()
  if (!allowedRoles.includes(user.role)) {
    redirect('/unauthorized')
  }
  return user
}

export async function requireSuperAdmin() {
  const user = await requireRole(['SUPER_ADMIN'])
  return user;
}

export async function requireAdmin() {
  const user = await requireRole(['SUPER_ADMIN', 'ADMIN'])

  return user
}

