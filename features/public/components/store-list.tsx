import { type StoreListData } from '@/features/public/queries';
import { EmptyState } from '@/components/shared/empty-state';
import Link from 'next/link';
import { ImageDisplay } from '@/components/shared/image-display';
import { ChevronRight, Store } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const StoreList = ({ stores }: { stores: StoreListData }) => {
  if (stores.length === 0) {
    return (
      <EmptyState
        title="No store."
        description="Do not yet have stores now. Try again later."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {stores.map((store, index) => (
        <Link
          key={store.slug}
          href={`/stores/${store.slug}`}
          aria-label={`View menu for ${store.name}`}
          className="group relative flex overflow-hidden rounded-md border border-border/50 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg sm:flex-col"
        >
          <div className="relative w-32 shrink-0 overflow-hidden bg-muted sm:aspect-square sm:w-full p-1">
            {store.logoUrl ? (
              <ImageDisplay
                src={store.logoUrl}
                alt={store.name}
                width={640}
                height={640}
                preload={index === 0}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-muted to-muted/50">
                <Store className="size-8 text-muted-foreground/40" />
              </div>
            )}
            <div className="absolute right-2 top-2 hidden items-center gap-1 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Open
            </div>
            <div className="absolute inset-0 hidden bg-linear-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block" />
          </div>
          <div className="flex flex-1 flex-col justify-between p-4 sm:space-y-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="line-clamp-1 text-base font-bold tracking-tight transition-colors group-hover:text-primary sm:text-lg">
                {store.name}
              </h3>
              <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary sm:size-5" />
            </div>
            <p className="line-clamp-1 text-xs text-muted-foreground sm:text-sm">
              View menu and order now.
            </p>
            <span
              className={cn(
                buttonVariants({ variant: 'secondary' }),
                'mt-2 w-full rounded-lg text-xs transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground sm:text-sm',
              )}
            >
              View Menu
              <ChevronRight className="ml-1 size-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default StoreList;
