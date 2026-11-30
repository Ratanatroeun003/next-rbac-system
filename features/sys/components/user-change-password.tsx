'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  changePasswordSchema,
  type ChangePasswordInput,
} from '@/features/sys/schemas/user';
import { KeyRound, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { FieldSet, Field, FieldLabel, FieldError } from '@/components/ui/field';
import { changePassword } from '@/features/sys/actions/user';
import { Separator } from '@/components/ui/separator';
export function ChangePassword({ userId }: { userId: string }) {
  const [open, setOpen] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });
  const onSubmit = async (data: ChangePasswordInput) => {
    try {
      const result = await changePassword(userId, data);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success(result.success);
      setOpen(false);
      reset();
    } catch {
      toast.error('Connection error. Please try again.');
    }
  };
  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (next) {
      reset();
    }
  }
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            className="w-full justify-start gap-3 h-auto py-4"
          >
            <KeyRound className="h-5 w-5 text-amber-600" />
            <div className="text-left">
              <p className="font-medium">Change Password</p>
              <p className="text-xs text-muted-foreground">
                Set a new password for this user
              </p>
            </div>
          </Button>
        }
      />
      <DialogContent className={'max-w-xs rounded-md'}>
        <DialogHeader>
          <DialogTitle>Change Password</DialogTitle>
          <DialogDescription>
            Setting a new password will require the user to sign in again.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4">
          <FieldSet disabled={isSubmitting}>
            <Field>
              <FieldLabel>New Password</FieldLabel>
              <Input
                type="password"
                placeholder="••••••••"
                {...register('password')}
              />
              <FieldError>{errors.password?.message}</FieldError>
            </Field>
            <Field>
              <FieldLabel>Confirm Password</FieldLabel>
              <Input
                type="password"
                placeholder="••••••••"
                {...register('confirmPassword')}
              />
              <FieldError>{errors.confirmPassword?.message}</FieldError>
            </Field>
          </FieldSet>
          <Separator className={'my-6'} />
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" /> Saving...
              </>
            ) : (
              'Save Password'
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
