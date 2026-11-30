// features/auth/components/auth-message.tsx
import { AUTH_MESSAGES } from '../message';
export function AuthMessage({ reason }: { reason?: string }) {
  const message = reason ? AUTH_MESSAGES[reason] : null;
  if (!message) return null;
  return (
    <div
      role="alert"
      className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/50 dark:text-red-400"
    >
      {message}
    </div>
  );
}
