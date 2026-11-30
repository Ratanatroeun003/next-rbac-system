'use client';

import { useState } from 'react';
import { CldImage } from 'next-cloudinary';
import { ArrowUpRight, Utensils, Loader2, ImageOff } from 'lucide-react';
import { type MenuData } from '@/features/store/queries';
const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
interface MenuItemCardProps {
  item: MenuData & {
    category: string;
  };
  priority?: boolean;
}
export function PublicCard({ item, priority = false }: MenuItemCardProps) {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  return (
    <article className="group relative flex gap-3 p-3 bg-card border rounded-2xl shadow-sm transition-all hover:shadow-md sm:gap-4 sm:rounded-3xl">
      <div className="relative w-24 sm:w-32 lg:w-36 aspect-square shrink-0 self-center rounded-xl overflow-hidden bg-muted">
        {item.imageUrl && !hasError ? (
          <>
            {isImageLoading && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-muted">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
              </div>
            )}
            <CldImage
              src={item.imageUrl}
              alt={item.name}
              sizes="(max-width: 639px) 200px, (max-width: 1023px) 300px, 400px"
              fill
              crop="fill"
              gravity="auto"
              quality="auto"
              format="auto"
              preload={priority}
              className={`object-cover transition-opacity duration-300 ${isImageLoading ? 'opacity-0' : 'opacity-100'}`}
              onLoad={() => setIsImageLoading(false)}
              onError={() => {
                setIsImageLoading(false);
                setHasError(true);
              }}
            />
          </>
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-muted text-muted-foreground">
            {hasError ? (
              <ImageOff className="w-6 h-6" />
            ) : (
              <Utensils className="w-7 h-7" />
            )}
          </div>
        )}
      </div>
      <div className="flex flex-col justify-between flex-1 min-w-0 py-1">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            <span className="text-[10px] sm:text-xs font-semibold text-primary uppercase truncate">
              {item.category}
            </span>
          </div>
          <h3 className="text-sm sm:text-base font-bold text-foreground line-clamp-2">
            {item.name}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mt-1">
            {item.description || 'No description available.'}
          </p>
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-border/50 pt-2 mt-2">
          <span className="text-sm sm:text-lg font-bold text-foreground">
            {priceFormatter.format(Number(item.price))}
          </span>
          <span className="flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </article>
  );
}
