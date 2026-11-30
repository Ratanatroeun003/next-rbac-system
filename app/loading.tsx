import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4">
      <div className="relative flex items-center justify-center">
        <div className="absolute h-12 w-12 animate-ping rounded-full bg-primary/20" />
        <Loader2
          aria-hidden="true"
          className="relative h-8 w-8 animate-spin text-primary"
        />
      </div>
      <p className="text-sm font-medium text-muted-foreground">
        Loading<span className="animate-pulse">...</span>
      </p>
      <span role="status" className="sr-only">
        Loading, please wait
      </span>
    </div>
  );
}
