import { cn } from '@/lib/utils';
type FormSkeletonProps = {
  fields?: number;
  showButton?: boolean;
  className?: string;
};

export function FormSkeleton({
  fields = 2,
  showButton = true,
  className,
}: FormSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading form"
      className={cn(
        'space-y-5 rounded-md border bg-card p-6 sm:p-8',
        className,
      )}
    >
      {Array.from({ length: fields }).map((_, index) => (
        <div key={index} className="space-y-2">
          {/* Field label */}
          <div className="h-4 w-24 animate-pulse rounded bg-muted" />
          {/* Input box */}
          <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
        </div>
      ))}

      {showButton && (
        <div className="pt-2">
          <div className="h-10 w-full animate-pulse rounded-md bg-muted" />
        </div>
      )}
      <span className="sr-only">Loading...</span>
    </div>
  );
}
