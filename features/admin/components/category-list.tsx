import { CateListData } from '@/features/admin/queries';
import { DeleteConfirmDialog } from '@/components/shared/delete-confirm-dialog';
import { remove } from '@/features/admin/actions/category';
import { EditButton } from '@/components/shared/edit-button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { DateDisplay } from '@/components/shared/date-display';
const List = ({ categories }: { categories: CateListData }) => {
  return (
    <div className="border rounded-lg bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="uppercase">
          <TableRow>
            <TableHead>No.</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="text-center py-8 text-muted-foreground"
              >
                No categories found. Add your first category!
              </TableCell>
            </TableRow>
          ) : (
            categories.map((category, index) => (
              <TableRow key={category.id}>
                <TableCell className="text-muted-foreground">
                  {index + 1}
                </TableCell>
                <TableCell className="font-medium">{category.name}</TableCell>
                <TableCell className="text-muted-foreground">
                  <DateDisplay value={category.createdAt} />
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <EditButton href={`/admin/category/${category.id}/edit`} />
                  <DeleteConfirmDialog
                    id={category.id}
                    title="Delete Category?"
                    description={`Are you sure you want to delete "${category.name}" this action can not be undone?`}
                    onDelete={remove}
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
