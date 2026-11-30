import React, { Suspense } from 'react';
import { getCount } from '@/features/sys/queries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderKanban, Store, User, UtensilsCrossed } from 'lucide-react';
import { PageHeader } from '@/components/shared/page-header';
const Content = async () => {
  const counts = await getCount();
  const state = [
    {
      title: 'Total Stores',
      value: counts.stores,
      desc: 'Active & Inactive Store',
      icon: Store,
    },
    {
      title: 'Total Users',
      value: counts.users,
      desc: 'Admins & SuperAdmin',
      icon: User,
    },
    {
      title: 'Total Categories',
      value: counts.categories,
      desc: 'Food & Drink...',
      icon: FolderKanban,
    },
    {
      title: 'Total Menus',
      value: counts.menuItems,
      desc: 'Published digital menus',
      icon: UtensilsCrossed,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {state.map((s) => (
        <Card key={s.title} className="rounded-md">
          <CardHeader className="flex justify-between">
            <CardTitle className="text-sm text-muted-foreground font-medium">
              {s.title}
            </CardTitle>
            <s.icon />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{s.value || 0}</div>
            <p className="text-muted-foreground text-xs mt-1">{s.desc}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default function Count() {
  return (
    <>
      <PageHeader title="System sumarized" />
      <Suspense fallback={<p>Loading...</p>}>
        <Content />
      </Suspense>
    </>
  );
}
