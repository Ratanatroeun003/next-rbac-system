'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Power, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { toggleStoreStatusAction } from '@/features/sys/actions/store';

export function ToggleStoreStatusButton({
  storeId,
  isActive,
}: {
  storeId: string;
  isActive: boolean;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const handleToggle = () => {
    startTransition(async () => {
      try {
        const result = await toggleStoreStatusAction(storeId, !isActive);
        if (result?.error) {
          toast.error(result.error);
          return;
        }
        toast.success(
          isActive
            ? 'Store suspended. Admin sessions revoked.'
            : 'Store activated successfully.',
        );
        setOpen(false);
        router.refresh();
      } catch (error) {
        console.error('Toggle store failed:', error);
        toast.error('Connection error. Please try again.');
      }
    });
  };
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button
            variant={isActive ? 'destructive' : 'default'}
            className="w-full justify-start gap-3 h-auto py-4"
          >
            <Power className="h-5 w-5" />
            <div className="text-left">
              <p className="font-medium">
                {isActive ? 'Suspend Store' : 'Activate Store'}
              </p>
              <p className="text-xs opacity-80">
                {isActive
                  ? 'Block admin access and revoke all sessions'
                  : 'Allow admins to log in and manage the store'}
              </p>
            </div>
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {isActive ? 'Suspend this store?' : 'Activate this store?'}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {isActive
              ? 'All admins assigned to this store will be logged out immediately and blocked from accessing the system.'
              : 'Admins assigned to this store will be able to log in again.'}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              handleToggle();
            }}
            disabled={isPending}
            className={
              isActive
                ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                : undefined
            }
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              'Confirm'
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
