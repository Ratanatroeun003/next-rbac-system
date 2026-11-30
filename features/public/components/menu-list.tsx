'use client';

import { useState, useMemo } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MenuListData } from '../queries';
import { ImageDisplay } from '@/components/shared/image-display';

export function List({ data }: { data: MenuListData[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');
  const categories = useMemo(() => {
    const map = new Map<string, string>();
    data.forEach((item) => {
      if (item.category?.id && item.category?.name) {
        map.set(item.category.id, item.category.name);
      }
    });
    return Array.from(map, ([id, name]) => ({ id, name }));
  }, [data]);

  const itemByCategory = useMemo(() => {
    if (selectedCategory === 'ALL') return data;
    return data.filter((i) => i.category.id === selectedCategory);
  }, [data, selectedCategory]);

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return itemByCategory;
    return itemByCategory.filter((item) => {
      const matchName = item.name.toLowerCase().includes(normalizedQuery);
      const matchDescription =
        item.description?.toLowerCase().includes(normalizedQuery) ?? false;
      return matchName || matchDescription;
    });
  }, [itemByCategory, query]);

  const hasFilters = selectedCategory !== 'ALL' || query.trim() !== '';

  const clearFilters = () => {
    setSelectedCategory('ALL');
    setQuery('');
  };

  return (
    <div className="space-y-6">
      <div className="sticky top-16 z-20 -mx-4 border-b border-border/60 bg-background/80 px-4 py-3 backdrop-blur-md supports-backdrop-filter:bg-background/60 sm:mx-0 sm:rounded-2xl sm:border sm:px-4 sm:py-4 sm:shadow-sm">
        <div className="space-y-3 sm:space-y-4">
          <div className="relative max-w-md">
            <Search
              aria-hidden="true"
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search menu items..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
              aria-label="Search menu items"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedCategory === 'ALL' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('ALL')}
            >
              All
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </Button>
            ))}
          </div>

          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="mr-1 h-4 w-4" aria-hidden="true" />
              Clear filters
            </Button>
          )}
        </div>
      </div>
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card py-20 text-center">
          <p className="text-muted-foreground">
            {hasFilters
              ? 'No menu items match your filters.'
              : 'No menu items found.'}
          </p>
          {hasFilters && (
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={clearFilters}
            >
              Clear filters
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {filteredItems.map((item, index) => (
            <article
              key={index}
              className="group relative flex p-1 gap-3 bg-card border rounded-md shadow-sm transition-all hover:shadow-md sm:gap-4"
            >
              <div className="relative w-24 sm:w-32 lg:w-36 aspect-square shrink-0 overflow-hidden bg-muted">
                <ImageDisplay
                  alt={item.name}
                  src={item.imageUrl}
                  width={400}
                  height={400}
                  sizes="(max-width: 640px) 96px, (max-width: 1024px) 128px, 144px"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between flex-1 min-w-0 py-1">
                <div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span className="text-[10px] sm:text-xs font-semibold text-primary uppercase truncate">
                      {item.category.name}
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
                    {item.price}
                  </span>
                  <span className="flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-primary/10 text-primary transition-all group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
