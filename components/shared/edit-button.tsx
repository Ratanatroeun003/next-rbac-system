import Link from 'next/link';
import { Edit } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EditButtonProps {
  href: string;
  title?: string;
}

export function EditButton({ href, title = 'Edit' }: EditButtonProps) {
  return (
    <Button
      nativeButton={false}
      variant="ghost"
      size="icon"
      title={title}
      render={
        <Link href={href}>
          <Edit className="h-4 w-4 text-muted-foreground" />
        </Link>
      }
    />
  );
}
