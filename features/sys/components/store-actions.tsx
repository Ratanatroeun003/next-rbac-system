import { ToggleStoreStatusButton } from './store-toggle-status';
import { ActionCard } from '@/components/shared/action-card';
import { Edit } from 'lucide-react';
import { StoreDetailData } from '../queries';
export function Actions({ store }: { store: StoreDetailData }) {
  return (
    <section className="space-y-3">
      <ActionCard
        href={`/system/stores/${store.id}/edit`}
        icon={<Edit className="h-5 w-5 text-blue-600" />}
        title={'Edit store'}
        description="edit store information"
      />
      <ToggleStoreStatusButton storeId={store.id} isActive={store.isActive} />
    </section>
  );
}
