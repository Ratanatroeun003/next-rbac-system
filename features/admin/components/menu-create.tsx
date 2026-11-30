'use client';

import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { ImageUploader } from '@/components/shared/image-uploader';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Field,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import { menuSchema, type MenuInput } from '@/features/admin/schemas/menu';
import { create } from '@/features/admin/actions/menu';
import type { CateSelectData } from '@/features/admin/queries';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
export default function Create({ categories }: { categories: CateSelectData }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<MenuInput>({
    resolver: zodResolver(menuSchema),
    defaultValues: {
      name: '',
      categoryId: '',
      imageUrl: '',
      imagePublicId: '',
      description: '',
    },
  });
  const onSubmit = async (data: MenuInput) => {
    try {
      const { error, success } = await create(data);
      if (error) return toast.error(error);
      if (success) {
        toast.success(success);
        router.push('/admin/menu');
      }
    } catch {
      toast.error('Network error. Please try again.');
    }
  };
  return (
    <div className="rounded-md w-full border border-border bg-card p-6 shadow-sm sm:p-8">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FieldSet disabled={isSubmitting} className="space-y-4">
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field>
              <FieldLabel>Menu Name</FieldLabel>
              <Input placeholder="e.g. Fried Rice" {...register('name')} />
              <FieldError>{errors.name?.message}</FieldError>
            </Field>
            <Field>
              <FieldLabel>Price ($)</FieldLabel>
              <Input
                type="number"
                min={0}
                placeholder="0.00"
                step="0.01"
                inputMode="decimal"
                {...register('price', { valueAsNumber: true })}
              />
              <FieldError>{errors.price?.message}</FieldError>
            </Field>
            <Field>
              <FieldLabel>Category</FieldLabel>
              {categories.length === 0 ? (
                <div className="flex items-center justify-between rounded-md text-sm text-muted-foreground border border-dashed border-destructive px-3 py-1.5">
                  No category yet.
                  <Link
                    className="font-medium text-primary underline-offset-4 hover:underline"
                    href={'/admin/category/create'}
                  >
                    Create first category
                  </Link>
                </div>
              ) : (
                <Controller
                  control={control}
                  name="categoryId"
                  render={({ field }) => (
                    <Select
                      onValueChange={field.onChange}
                      value={field.value ?? ''}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category">
                          {categories.find((c) => c.id === field.value)?.name}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              )}
              <FieldError>{errors.categoryId?.message}</FieldError>
            </Field>
            <Field className="md:col-span-2">
              <FieldLabel>Food Image</FieldLabel>
              <Controller
                control={control}
                name="imageUrl"
                render={({ field }) => (
                  <ImageUploader
                    props={{
                      uploadPreset: 'sass_menu',
                      options: {
                        tags: ['temp_upload'],
                        resourceType: 'image',
                        multiple: false,
                        clientAllowedFormats: ['image'],
                        cropping: true,
                        croppingAspectRatio: 1,
                        maxImageFileSize: 4 * 1024 * 1024,
                        showSkipCropButton: false,
                        minImageHeight: 300,
                        maxImageHeight: 1280,
                        minImageWidth: 300,
                        maxImageWidth: 1280,
                      },
                    }}
                    url={field.value || ''}
                    onChange={(newUrl, newPublicId) => {
                      field.onChange(newUrl);
                      setValue('imagePublicId', newPublicId);
                    }}
                  />
                )}
              />

              <FieldError>{errors.imageUrl?.message}</FieldError>
            </Field>
            <Field className="md:col-span-2">
              <FieldLabel>Description (Optional)</FieldLabel>
              <Textarea
                placeholder="Delicious..."
                {...register('description')}
              />
              <FieldError>{errors.description?.message}</FieldError>
            </Field>
          </FieldGroup>
          <Separator />
          <div className="flex items-center justify-end gap-1.5">
            <Button type="button" variant="ghost" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                <>
                  <Plus />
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
