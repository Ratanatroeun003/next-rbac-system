// src/components/shared/dashboard-skeleton.tsx
import { cn } from '@/lib/utils';

type DashboardSkeletonProps = {
  statsCount?: number;
  tableRows?: number;
  showTable?: boolean;
  className?: string;
};

export function DashboardSkeleton({
  statsCount = 4,
  tableRows = 5,
  showTable = true,
  className,
}: DashboardSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading dashboard"
      className={cn('space-y-6', className)}
    >
      {/* Top KPI / Stat Cards */}
      {statsCount > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: statsCount }).map((_, index) => (
            <div
              key={index}
              className="space-y-3 rounded-md border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <div className="h-4 w-24 animate-pulse rounded bg-muted" />
                <div className="h-5 w-5 animate-pulse rounded bg-muted" />
              </div>
              <div className="h-7 w-20 animate-pulse rounded bg-muted" />
              <div className="h-3 w-32 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      )}

      {/* Main Content / Recent Table Block */}
      {showTable && (
        <div className="rounded-md border bg-card">
          {/* Card / Table Header */}
          <div className="flex items-center justify-between border-b p-5">
            <div className="space-y-1.5">
              <div className="h-5 w-36 animate-pulse rounded bg-muted" />
              <div className="h-3.5 w-52 animate-pulse rounded bg-muted" />
            </div>
            <div className="h-9 w-28 animate-pulse rounded-md bg-muted" />
          </div>

          {/* Table Rows */}
          <div className="divide-y">
            {Array.from({ length: tableRows }).map((_, index) => (
              <div
                key={index}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 animate-pulse rounded-md bg-muted" />
                  <div className="space-y-1.5">
                    <div className="h-4 w-36 animate-pulse rounded bg-muted" />
                    <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                  </div>
                </div>
                <div className="hidden h-4 w-24 animate-pulse rounded bg-muted sm:block" />
                <div className="h-6 w-16 animate-pulse rounded-full bg-muted" />
              </div>
            ))}
          </div>
        </div>
      )}

      <span className="sr-only">Loading...</span>
    </div>
  );
}
