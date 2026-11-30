import type { MenuListData } from '@/features/admin/queries';
import { remove } from '@/features/admin/actions/menu';
import { DeleteConfirmDialog } from '@/components/shared/delete-confirm-dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { EditButton } from '@/components/shared/edit-button';
import { ImageDisplay } from '@/components/shared/image-display';
import { Badge } from '@/components/ui/badge';

const List = ({ menus }: { menus: MenuListData }) => {
  return (
    <div className="border rounded-lg bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="uppercase">
          <TableRow>
            <TableHead>Image</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {menus.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="text-center py-8 text-muted-foreground"
              >
                No menu items found.
              </TableCell>
            </TableRow>
          ) : (
            menus.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <ImageDisplay
                    alt={item.name}
                    src={item.imageUrl}
                    width={64}
                    height={64}
                  />
                </TableCell>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell>
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency: 'USD',
                  }).format(Number(item.price))}
                </TableCell>
                <TableCell>
                  <Badge variant={item.isAvailable ? 'default' : 'destructive'}>
                    {item.isAvailable ? 'Available' : 'Unavailable'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <EditButton href={`/admin/menu/${item.id}/edit`} />
                  <DeleteConfirmDialog
                    id={item.id}
                    title="Delete Menu"
                    onDelete={remove}
                    description={`Are you sure. You want delete ${item.name}`}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default List;
