import { requireAuth } from '@/lib/auth-helper';
import { ReactNode } from 'react';

const AuthenticatedShell = async ({ children }: { children: ReactNode }) => {
  await requireAuth();
  return <>{children}</>;
};

export default AuthenticatedShell;
