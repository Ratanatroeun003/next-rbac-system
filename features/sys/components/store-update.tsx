'use client';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Save, Image as ImageIcon } from 'lucide-react';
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
  FieldDescription,
} from '@/components/ui/field';
import {
  updateStoreSchema,
  type UpdateStoreInput,
} from '@/features/sys/schemas/store';
import { update } from '@/features/sys/actions/store';
import { type storeByIdData } from '@/features/sys/queries';
export function Update({ id, store }: { id: string; store: storeByIdData }) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<UpdateStoreInput>({
    resolver: zodResolver(updateStoreSchema),
    defaultValues: {
      name: store.name,
      logoUrl: store.logoUrl || '',
      logoId: store.logoId || '',
    },
  });

  const onSubmit = async (data: UpdateStoreInput) => {
    try {
      const result = await update(id, data);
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
    <div className="mx-auto w-full max-w-2xl">
      <div className="rounded-2xl border border-border/60 bg-card p-6 shadow-lg shadow-black/5 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <FieldSet disabled={isSubmitting} className="space-y-6">
            <FieldGroup className="space-y-6">
              <Field>
                <FieldLabel className="text-base">Store Name</FieldLabel>
                <Input
                  className="h-12"
                  placeholder="e.g. Delicious Pizza"
                  {...register('name')}
                />
                <FieldError>{errors.name?.message}</FieldError>
              </Field>
              <Field>
                <div className="flex items-center gap-2 mb-2">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  <FieldLabel className="text-base m-0">Store Logo</FieldLabel>
                </div>
                <Controller
                  control={control}
                  name="logoUrl"
                  render={({ field }) => (
                    <div className="rounded-xl border-2 border-dashed border-border/60 bg-muted/20 p-6 transition-colors hover:bg-muted/40">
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
                    </div>
                  )}
                />
                <FieldDescription>
                  Upload a clear logo. Recommended size: 512x512px.
                </FieldDescription>
                <FieldError>{errors.logoUrl?.message}</FieldError>
              </Field>
            </FieldGroup>
          </FieldSet>
          <div className="flex items-center justify-end gap-4 border-t pt-6">
            <Button
              type="button"
              variant="ghost"
              onClick={() => router.back()}
              disabled={isSubmitting}
              className="text-muted-foreground"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="min-w-30 shadow-sm"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-4 w-4" /> Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" /> Save Changes
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
