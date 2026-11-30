import { DateDisplay } from '@/components/shared/date-display';
import { getRecent } from '@/features/sys/queries';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { PageHeader } from '@/components/shared/page-header';
import { Suspense } from 'react';
const Content = async () => {
  const stores = await getRecent(5);
  return (
    <div className="rounded-md border border-border">
      <Table>
        <TableHeader className="uppercase">
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Admin</TableHead>
            <TableHead>Created_at</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stores.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4}>No recent.</TableCell>
            </TableRow>
          ) : (
            stores.map((s, index) => (
              <TableRow key={index}>
                <TableCell>{s.name}</TableCell>
                <TableCell>
                  <Badge variant={s.isActive ? 'default' : 'destructive'}>
                    {s.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
                <TableCell>
                  {s.users.length > 0
                    ? s.users.map((u) => u.username).join(', ')
                    : '-'}
                </TableCell>
                <TableCell>
                  <DateDisplay value={s.createdAt} />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};
export default function RecentStore() {
  return (
    <>
      <PageHeader title="Recent Store" />
      <Suspense fallback={<p>Table loading...s</p>}>
        <Content />
      </Suspense>
    </>
  );
}
