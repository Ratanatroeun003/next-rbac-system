import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FolderKanban, User, Utensils } from 'lucide-react';
import React from 'react';
interface PageProp {
  data:
    | {
        users: number;
        categories: number;
        menuItems: number;
      }
    | undefined;
}
const Count = ({ data }: PageProp) => {
  const state = [
    {
      title: 'Total Users',
      value: data?.users || 0,
      desc: 'Store admins & staff',
      icon: User,
    },
    {
      title: 'Total Categories',
      value: data?.categories || 0,
      desc: 'Menu sections & groups',
      icon: FolderKanban,
    },
    {
      title: 'Total Menus',
      value: data?.menuItems || 0,
      desc: 'Active & hidden menu items',
      icon: Utensils,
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

export default Count;
