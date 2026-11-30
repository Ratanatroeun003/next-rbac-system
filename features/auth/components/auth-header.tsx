import type { LucideIcon } from 'lucide-react';

type AuthHeaderProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function AuthHeader({
  icon: Icon,
  title,
  description,
}: AuthHeaderProps) {
  return (
    <div className="mb-8 flex flex-col items-center text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
        <Icon className="h-6 w-6 text-primary" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
