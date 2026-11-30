// components/shared/delete-confirm-dialog.tsx
'use client';

import { useState, useTransition } from 'react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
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
import { Button } from '@/components/ui/button';
import { Trash2, Loader2, TriangleAlert } from 'lucide-react';

interface DeleteConfirmDialogProps {
  id: string;
  title: string;
  description: string;
  onDelete: (id: string) => Promise<{ error?: string; success?: string }>;
}

export function DeleteConfirmDialog({
  id,
  title,
  description,
  onDelete,
}: DeleteConfirmDialogProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    startTransition(async () => {
      try {
        const { success, error } = await onDelete(id);
        if (error) {
          toast.error(error);
        } else if (success) {
          toast.success(success);
          setOpen(false);
          router.refresh();
        }
      } catch (error) {
        console.error('Delete failed:', error);
        toast.error('មានបញ្ហាក្នុងការតភ្ជាប់។ សូមព្យាយាមម្តងទៀត។');
      }
    });
  };

  return (
    <AlertDialog
      open={open}
      // មិនឲ្យបិទ dialog ពេលកំពុងលុប
      onOpenChange={(next) => !isPending && setOpen(next)}
    >
      <AlertDialogTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Delete"
            className="size-8 rounded-lg text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="size-4" />
          </Button>
        }
      />

      <AlertDialogContent className="gap-0 overflow-hidden rounded-2xl p-0 sm:max-w-md">
        <div className="flex gap-4 p-6">
          {/* Icon ព្រមាន */}
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-destructive/10 ring-8 ring-destructive/5">
            <TriangleAlert className="size-5 text-destructive" />
          </div>

          <AlertDialogHeader className="flex-1 space-y-1.5 text-left">
            <AlertDialogTitle className="text-base font-semibold leading-snug">
              {title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-sm leading-relaxed text-muted-foreground">
              {description}
            </AlertDialogDescription>
          </AlertDialogHeader>
        </div>

        <AlertDialogFooter className="flex-col-reverse gap-2 border-t bg-muted/40 px-6 py-4 sm:flex-row sm:justify-end">
          <AlertDialogCancel disabled={isPending} className="rounded-lg">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={isPending}
            onClick={(e) => {
              e.preventDefault();
              handleDelete();
            }}
            className="min-w-24 rounded-lg shadow-sm"
          >
            {isPending ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Deleting
              </>
            ) : (
              'Delete'
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
