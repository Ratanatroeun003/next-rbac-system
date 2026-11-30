'use client';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { ImageUploader } from '@/components/shared/image-uploader';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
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
import {
  updateSchema,
  type UpdateMenuInput,
} from '@/features/admin/schemas/menu';
import { update } from '@/features/admin/actions/menu';
import type { MenuByIdData, CateSelectData } from '@/features/admin/queries';
interface EditMenuFormProps {
  menu: MenuByIdData;
  categories: CateSelectData;
}
export default function Edit({ menu, categories }: EditMenuFormProps) {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<UpdateMenuInput>({
    resolver: zodResolver(updateSchema),
    defaultValues: {
      name: menu.name,
      price: Number(menu.price),
      imageUrl: menu.imageUrl,
      imagePublicId: menu.imagePublicId || '',
      description: menu.description || '',
      isAvailable: menu.isAvailable,
      categoryId: menu.categoryId,
    },
  });
  const onSubmit = async (data: UpdateMenuInput) => {
    if (!isDirty) {
      toast.info('No change.');
      return;
    }
    try {
      const { error, success } = await update(menu.id, data);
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
    <div className="max-w-xl rounded-xl mx-auto w-full border border-border bg-card p-6 shadow-sm sm:p-8">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FieldSet disabled={isSubmitting} className="space-y-4">
          <FieldGroup className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field>
              <FieldLabel>Menu Name</FieldLabel>
              <Input placeholder="e.g. Fried Rice" {...register('name')} />
              <FieldError>{errors.name?.message}</FieldError>
            </Field>
            <Field>
              <FieldLabel>Price ($)</FieldLabel>
              <Input
                type="number"
                step="0.01"
                {...register('price', { valueAsNumber: true })}
              />
              <FieldError>{errors.price?.message}</FieldError>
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
            <Field>
              <FieldLabel>Category</FieldLabel>
              <Controller
                control={control}
                name="categoryId"
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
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
              <FieldError>{errors.categoryId?.message}</FieldError>
            </Field>
            <Field className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FieldLabel>Available for order</FieldLabel>
              </div>
              <Controller
                control={control}
                name="isAvailable"
                render={({ field }) => (
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            </Field>
          </FieldGroup>
          <div className="flex items-center justify-end gap-1.5 border-t pt-6">
            <Button type="button" variant="ghost" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button type="submit" disabled={!isDirty}>
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin mr-2 h-4 w-4" />
                  Saving...
                </>
              ) : (
                <>
                  <Save />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </FieldSet>
      </form>
    </div>
  );
}
