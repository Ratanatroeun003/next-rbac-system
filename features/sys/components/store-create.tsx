'use client';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ImageUploader } from '@/components/shared/image-uploader';
import {
  Field,
  FieldGroup,
  FieldSet,
  FieldLabel,
  FieldError,
} from '@/components/ui/field';
import {
  createStoreSchema,
  type CreateStoreInput,
} from '@/features/sys/schemas/store';
import { create } from '@/features/sys/actions/store';
export function Create() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateStoreInput>({
    resolver: zodResolver(createStoreSchema),
  });

  const onSubmit = async (data: CreateStoreInput) => {
    try {
      const result = await create(data);
      if (result.error) return toast.error(result.error);
      if (result.success) {
        toast.success(result.success);
        router.push('/system/stores');
        router.refresh();
      }
    } catch {
      toast.error('Network error. Please try again.');
    }
  };
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FieldSet disabled={isSubmitting} className="space-y-4">
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel>Store Name</FieldLabel>
              <Input placeholder="e.g. Delicious Pizza" {...register('name')} />
              <FieldError>{errors.name?.message}</FieldError>
            </Field>
            <Field>
              <FieldLabel>Store Slug (URL)</FieldLabel>
              <Input placeholder="e.g. delicious-pizza" {...register('slug')} />
              <FieldError>{errors.slug?.message}</FieldError>
            </Field>
            <Field className="md:col-span-2">
              <FieldLabel>Store Logo</FieldLabel>
              <Controller
                control={control}
                name="logoUrl"
                render={({ field }) => (
                  <ImageUploader
                    props={{
                      uploadPreset: 'sass_store_logo',
                      options: {
                        tags: ['temp_upload'],
                        resourceType: 'image',
                        multiple: false,
                        clientAllowedFormats: ['image'],
                        cropping: true,
                        croppingAspectRatio: 1,
                        maxImageFileSize: 2 * 1024 * 1024,
                        showSkipCropButton: false,
                        minImageHeight: 300,
                        maxImageHeight: 1024,
                        minImageWidth: 300,
                        maxImageWidth: 1024,
                      },
                    }}
                    url={field.value || ''}
                    onChange={(newUrl, newPublicId) => {
                      field.onChange(newUrl);
                      setValue('logoId', newPublicId);
                    }}
                  />
                )}
              />
              <FieldError>{errors.logoUrl?.message}</FieldError>
            </Field>
          </FieldGroup>
        </FieldSet>
        <div className="flex items-center justify-end border-t pt-6 gap-4">
          <Button variant="ghost" type="button" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin mr-2 h-4 w-4" /> Saving...
              </>
            ) : (
              <>
                <Plus /> Create
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
