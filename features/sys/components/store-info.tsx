import {
  Store as StoreIcon,
  Calendar,
  Utensils,
  Tags,
  User,
} from 'lucide-react';
import { ImageDisplay } from '@/components/shared/image-display';
import { DateDisplay } from '@/components/shared/date-display';
import type { StoreDetailData } from '@/features/sys/queries';
export function Info({ store }: { store: StoreDetailData }) {
  return (
    <section className="rounded-xl border bg-card shadow-sm">
      <div className="border-b p-4">
        <h2 className="font-semibold">Store Information</h2>
      </div>
      <div className="flex items-center gap-4 border-b p-4 bg-muted/10">
        {store?.logoUrl ? (
          <ImageDisplay
            src={store.logoUrl}
            alt={store.name}
            width={64}
            height={64}
            className="h-16 w-16 rounded-lg"
          />
        ) : (
          <StoreIcon size={64} />
        )}
        <div>
          <h3 className="text-lg font-bold">{store.name}</h3>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            <StoreIcon className="h-3.5 w-3.5" />/{store.slug}
          </p>
        </div>
      </div>
      <div className="divide-y">
        <InfoRow
          label="Total Admins"
          value={
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-muted-foreground" />
              {store._count?.users || 0}
            </span>
          }
        />
        <InfoRow
          label="Total Menus"
          value={
            <span className="inline-flex items-center gap-1.5">
              <Utensils className="h-4 w-4 text-muted-foreground" />
              {store._count?.menuItems || 0}
            </span>
          }
        />
        <InfoRow
          label="Total categories"
          value={
            <span className="inline-flex items-center gap-1.5">
              <Tags className="h-4 w-4 text-muted-foreground" />
              {store._count?.categories || 0}
            </span>
          }
        />
        <InfoRow
          label="Store ID"
          value={<span className="font-mono text-xs">{store.id}</span>}
        />
        <InfoRow
          label="Created At"
          value={
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <DateDisplay value={store.createdAt} />
            </span>
          }
        />
        <InfoRow
          label="Last Updated"
          value={<DateDisplay value={store.updatedAt} />}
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
