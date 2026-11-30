// src/components/shared/table-skeleton.tsx
import { cn } from '@/lib/utils';

type TableSkeletonProps = {
  rows?: number;
  columns?: number;
  showToolbar?: boolean;
  className?: string;
};

export function TableSkeleton({
  rows = 5,
  columns = 4,
  showToolbar = true,
  className,
}: TableSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading table"
      className={cn('space-y-4', className)}
    >
      {/* Optional search / filter / create action toolbar */}
      {showToolbar && (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="h-9 w-full animate-pulse rounded-md bg-muted sm:w-64" />
          <div className="flex items-center gap-2">
            <div className="h-9 w-24 animate-pulse rounded-md bg-muted" />
            <div className="h-9 w-28 animate-pulse rounded-md bg-muted" />
          </div>
        </div>
      )}

      {/* Table container */}
      <div className="overflow-hidden rounded-md border bg-card">
        {/* Header row */}
        <div className="border-b bg-muted/40 px-4 py-3">
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: columns }).map((_, colIndex) => (
              <div
                key={colIndex}
                className="h-4 w-24 animate-pulse rounded bg-muted"
              />
            ))}
          </div>
        </div>

        {/* Data rows */}
        <div className="divide-y">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="px-4 py-3.5">
              <div
                className="grid items-center gap-4"
                style={{
                  gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: columns }).map((_, colIndex) => (
                  <div
                    key={colIndex}
                    className={cn(
                      'h-4 animate-pulse rounded bg-muted',
                      colIndex === 0 ? 'w-36' : 'w-20',
                      colIndex === columns - 1 && 'ml-auto w-16',
                    )}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <span className="sr-only">Loading...</span>
    </div>
  );
}
