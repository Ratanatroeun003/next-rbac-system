'use client';

import { useState } from 'react';
import { signOut } from 'next-auth/react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export function SignOutButton() {
  const [isSigningOut, setIsSigningOut] = useState(false);

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await signOut({ redirectTo: '/sign-in' });
    } catch (error) {
      console.error('Sign out failed:', error);
      toast.error('Failed to sign out. Please try again.');
      setIsSigningOut(false);
    }
  };
  return (
    <Button
      type="button"
      variant="outline"
      disabled={isSigningOut}
      onClick={handleSignOut}
      className="cursor-pointer"
    >
      {isSigningOut ? 'Signing out...' : 'Sign Out'}
    </Button>
  );
}
