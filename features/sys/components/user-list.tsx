import Link from 'next/link';
import { DateDisplay } from '@/components/shared/date-display';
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
import { getUserList } from '@/features//sys/queries';
import { Suspense } from 'react';
import { EmptyState } from '@/components/shared/empty-state';
import { TableSkeleton } from '@/components/shared/table-skeleton';
async function Content() {
  const users = await getUserList();
  if (users.length === 0) {
    return (
      <EmptyState
        title="Do not have user."
        action={
          <Link
            href="/admin/users/create"
            className="text-xs underline text-primary font-medium"
          >
            Create first
          </Link>
        }
      />
    );
  }
  return (
    <div className="rounded-md border bg-card shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="uppercase">
          <TableRow className="bg-muted/50">
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created At</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium text-blue-500 underline">
                <Link href={`/system/users/${user.id}`}>@{user.username}</Link>
              </TableCell>
              <TableCell>
                <Badge>{user.role}</Badge>
              </TableCell>
              <TableCell>
                <Badge variant={user.disabled ? 'destructive' : 'default'}>
                  {user.disabled ? 'Inactive' : 'Active'}
                </Badge>
              </TableCell>
              <TableCell>
                <DateDisplay value={user.createdAt}></DateDisplay>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
export default function List() {
  return (
    <main className="space-y-6">
      <PageHeader title="User List" />
      <Suspense fallback={<TableSkeleton />}>
        <Content />
      </Suspense>
    </main>
  );
}
