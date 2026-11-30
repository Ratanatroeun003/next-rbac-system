'use client';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Tag, Check } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Field,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import {
  categorySchema,
  type CategoryInput,
} from '@/features/admin/schemas/category';
import { create } from '@/features/admin/actions/category';
export default function Create() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CategoryInput>({
    resolver: zodResolver(categorySchema),
  });
  const onSubmit = async (data: CategoryInput) => {
    try {
      const { error, success } = await create(data);
      if (error) return toast.error(error);
      if (success) {
        toast.success(success);
        reset();
        router.push('/admin/category');
      }
    } catch {
      toast.error('Error while connecting. Please check your internet.');
    }
  };
  return (
    <div className="max-w-md mx-auto rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <FieldSet disabled={isSubmitting} className="space-y-4">
          <FieldGroup>
            <Field className="space-y-2">
              <FieldLabel htmlFor="name" className="text-sm font-medium">
                Category Name
              </FieldLabel>
              <div className="relative">
                <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="name"
                  autoFocus
                  autoComplete="off"
                  placeholder="e.g. Drinks, Desserts..."
                  aria-invalid={!!errors.name}
                  {...register('name')}
                  className={`h-11 rounded-xl pl-10 pr-3 transition-shadow focus-visible:ring-4 focus-visible:ring-primary/10 ${
                    errors.name
                      ? 'border-destructive focus-visible:ring-destructive/10'
                      : ''
                  }`}
                />
              </div>
              {errors.name && (
                <FieldError className="animate-in fade-in slide-in-from-top-1 duration-200">
                  {errors.name.message}
                </FieldError>
              )}
            </Field>
          </FieldGroup>
          <div className="flex items-center justify-end gap-1.5 border-t pt-6">
            <Button
              type="button"
              disabled={isSubmitting}
              variant="ghost"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Create
                </>
              )}
            </Button>
          </div>
        </FieldSet>
      </form>
    </div>
  );
}
