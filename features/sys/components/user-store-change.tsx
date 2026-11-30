'use client';
import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Store as StoreIcon } from 'lucide-react';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { changeUserStore } from '@/features/sys/actions/user';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel, FieldSet } from '@/components/ui/field';

const changeStoreSchema = z.object({
  storeId: z.string().min(1, 'Please select a store'),
});

type ChangeStoreInput = z.infer<typeof changeStoreSchema>;

interface StoreSelectorProps {
  userId: string;
  currentStoreId: string;
  stores: { id: string; name: string }[];
}

export function ChangeStore({
  userId,
  currentStoreId,
  stores,
}: StoreSelectorProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ChangeStoreInput>({
    resolver: zodResolver(changeStoreSchema),
    defaultValues: {
      storeId: currentStoreId,
    },
  });

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen) {
      reset();
    }
  }

  function onSubmit(data: ChangeStoreInput) {
    if (!isDirty) {
      setOpen(false);
      return;
    }

    startTransition(async () => {
      try {
        const result = await changeUserStore(userId, data.storeId);
        if (result?.error) {
          toast.error(result.error);
          return;
        }
        toast.success(result?.success ?? 'បានកែប្រែ');
        setOpen(false);
        router.refresh();
      } catch {
        toast.error('មានបញ្ហាក្នុងការតភ្ជាប់។ សូមព្យាយាមម្តងទៀត។');
      }
    });
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="h-auto w-full justify-start gap-3 py-4"
          >
            <StoreIcon className="h-5 w-5 text-amber-600" />
            <div className="text-left">
              <p className="font-medium">Change Store</p>
              <p className="text-xs text-muted-foreground">
                Set a new store for this user
              </p>
            </div>
          </Button>
        }
      />
      <DialogContent className="max-w-xs rounded-md">
        <DialogHeader>
          <DialogTitle>Change Store</DialogTitle>
          <DialogDescription>
            Setting a new store will require the user to sign in again.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
          <FieldSet disabled={isPending}>
            <Field>
              <FieldLabel>Assign to</FieldLabel>
              <Controller
                name="storeId"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a store">
                        {stores.find((s) => s.id === field.value)?.name}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map((store) => (
                        <SelectItem key={store.id} value={store.id}>
                          {store.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError>{errors.storeId?.message}</FieldError>
            </Field>
          </FieldSet>
          <Button
            type="submit"
            disabled={isPending || !isDirty}
            className="w-full"
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Store'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
