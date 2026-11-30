import { Store as StoreIcon, Calendar } from 'lucide-react';
import { DateDisplay } from '@/components/shared/date-display';
import type { UserDetailData } from '@/features/sys/queries';
import { Badge } from '@/components/ui/badge';

export function Info({ user }: { user: UserDetailData }) {
  return (
    <section className="rounded-xl border bg-card shadow-sm">
      <div className="border-b p-4">
        <h2 className="font-semibold">ព័ត៌មានគណនី</h2>
      </div>
      <div className="divide-y">
        <InfoRow
          label="ឈ្មោះគណនី"
          value={<span className="font-medium">@{user.username}</span>}
        />
        <InfoRow label="តួនាទី" value={<Badge>{user.role}</Badge>} />
        <InfoRow
          label="ស្ថានភាព"
          value={
            <Badge variant={user.disabled ? 'destructive' : 'default'}>
              {user.disabled ? 'Inactive' : 'Active'}
            </Badge>
          }
        />
        <InfoRow
          label="ហាង"
          value={
            user.store ? (
              <span className="inline-flex items-center gap-1.5">
                <StoreIcon className="h-4 w-4 text-muted-foreground" />
                {user.store.name}
              </span>
            ) : (
              <span className="text-muted-foreground">គ្មានហាង</span>
            )
          }
        />
        <InfoRow
          label="ថ្ងៃបង្កើត"
          value={
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <DateDisplay value={user.createdAt} />
            </span>
          }
        />
      </div>
    </section>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm text-right">{value}</span>
    </div>
  );
}
