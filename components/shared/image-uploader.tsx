'use client';
import { useState } from 'react';
import {
  CldUploadWidget,
  CldImage,
  type CloudinaryUploadWidgetResults,
  type CldUploadWidgetProps,
} from 'next-cloudinary';
import { Loader2, UploadCloud, X, ImageOff, ImagePlus } from 'lucide-react';
import { toast } from 'sonner';

interface ImageUploaderProps {
  url: string;
  publicId?: string;
  onChange: (url: string, publicId: string) => void;
  uploadPreset?: string;
  aspectRatio?: number;
  props: CldUploadWidgetProps;
}
export function ImageUploader({ props, url, onChange }: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleRemove = () => {
    onChange('', '');
    setHasError(false);
    setIsImageLoading(true);
  };
  return (
    <div className="w-full space-y-3">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="relative w-full max-w-44 shrink-0">
          <div className="relative aspect-square overflow-hidden rounded-xl border bg-muted/40 shadow-sm">
            {url ? (
              <>
                {isImageLoading && !hasError && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted/60">
                    <Loader2 className="h-7 w-7 animate-spin text-primary" />
                  </div>
                )}

                {hasError ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <ImageOff className="h-9 w-9 opacity-50" />
                    <span className="text-xs font-medium">
                      Failed to load image
                    </span>
                  </div>
                ) : (
                  <CldImage
                    src={url}
                    alt="Image preview"
                    width={528}
                    height={528}
                    sizes="176px"
                    format="auto"
                    quality="auto"
                    className={`h-full w-full object-cover transition-opacity duration-300 ${
                      isImageLoading ? 'opacity-0' : 'opacity-100'
                    }`}
                    onLoad={() => setIsImageLoading(false)}
                    onError={(error) => {
                      console.error('Cloudinary image error:', error);
                      setIsImageLoading(false);
                      setHasError(true);
                    }}
                  />
                )}
                <button
                  type="button"
                  onClick={handleRemove}
                  disabled={isUploading || isImageLoading}
                  aria-label="Remove image"
                  className="absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-destructive shadow-md backdrop-blur transition-all hover:scale-105 hover:bg-destructive hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-2 left-2 rounded-md bg-background/85 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-foreground shadow-sm backdrop-blur">
                  Preview
                </div>
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-2 text-muted-foreground">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                  <ImageOff className="h-6 w-6 opacity-60" />
                </div>
                <span className="text-xs font-medium">No image selected</span>
              </div>
            )}
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <CldUploadWidget
            {...props}
            onOpen={() => setIsUploading(true)}
            onClose={() => setIsUploading(false)}
            onSuccess={(result: CloudinaryUploadWidgetResults) => {
              if (
                result.info &&
                typeof result.info === 'object' &&
                result.info.secure_url
              ) {
                onChange(result.info.secure_url, result.info.public_id);
                setIsImageLoading(true);
                setHasError(false);
              }

              setIsUploading(false);
            }}
            onError={() => {
              toast.error('Upload failed. Please try again.');
              setIsUploading(false);
            }}
          >
            {({ open }) => (
              <button
                type="button"
                onClick={() => open()}
                disabled={isUploading}
                className="group flex min-h-44 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/20 p-5 text-center transition-all hover:border-primary/50 hover:bg-primary/3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-60"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border bg-background shadow-sm transition-transform group-hover:scale-105">
                  {isUploading ? (
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                  ) : (
                    <UploadCloud className="h-6 w-6 text-primary" />
                  )}
                </div>

                <span className="text-sm font-semibold text-foreground">
                  {isUploading ? 'Uploading image...' : 'Click to upload'}
                </span>

                <span className="mt-1 text-xs text-muted-foreground">
                  {isUploading
                    ? 'Please wait while your image uploads'
                    : 'Choose an image from your device'}
                </span>

                {!isUploading && (
                  <span className="mt-3 rounded-md bg-muted px-2.5 py-1 text-[10px] font-medium text-muted-foreground">
                    JPG, PNG, WEBP · Max 5MB
                  </span>
                )}
              </button>
            )}
          </CldUploadWidget>

          <div className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
            <ImagePlus className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <p>
              Minimum image dimensions: 600 x 600px. Your image will be cropped
              before uploading.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
