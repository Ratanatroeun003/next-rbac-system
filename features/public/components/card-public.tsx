import Link from 'next/link';
import { ChevronRight, ImageIcon } from 'lucide-react';
import { ImageDisplay } from '@/components/shared/image-display';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function PublicCard({
  store,
  priority = false,
}: {
  store: PublicStoreData;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/stores/${store.slug}`}
      className="group block overflow-hidden rounded-2xl border bg-card transition-all duration-300 hover:shadow-lg"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-muted">
        {store.logoUrl ? (
          <ImageDisplay
            src={store.logoUrl}
            alt={store.name}
            width={640}
            height={640}
            preload={priority}
            className="w-full rounded-xl h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <ImageIcon className="size-10 text-muted-foreground/50" />
          </div>
        )}
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-xl font-bold">{store.name}</h3>
          <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
        </div>
        <p className="line-clamp-1 text-sm text-muted-foreground">
          View menu and order now.
        </p>
        <span
          className={cn(
            buttonVariants({ variant: 'secondary' }),
            'mt-2 w-full transition-colors group-hover:bg-primary group-hover:text-primary-foreground',
          )}
        >
          View Menu
        </span>
      </div>
    </Link>
  );
}
