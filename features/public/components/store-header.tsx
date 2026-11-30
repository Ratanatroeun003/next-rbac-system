'use client';
import Link from 'next/link';
import { Store as StoreIcon, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ImageDisplay } from '@/components/shared/image-display';

interface StoreHeaderProps {
  name: string;
  logoUrl: string | null;
}
export function Header({ name, logoUrl }: StoreHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 shadow-sm">
      <div className="container mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative h-14 aspect-square rounded-md overflow-hidden border-2 border-border bg-background flex items-center justify-center shadow-sm">
            {logoUrl ? (
              <ImageDisplay
                src={logoUrl}
                alt={name}
                width={200}
                height={200}
                className="object-cover w-full h-full"
              />
            ) : (
              <StoreIcon className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
          <span className="font-bold text-lg tracking-tight text-foreground">
            {name}
          </span>
        </div>
        <Button
          variant="ghost"
          nativeButton={false}
          size="sm"
          className="text-muted-foreground hover:text-foreground rounded-full flex items-center gap-1"
          render={<Link href="/" />}
        >
          <ChevronLeft className="h-4 w-4" />
          Back to Stores
        </Button>
      </div>
    </header>
  );
}
