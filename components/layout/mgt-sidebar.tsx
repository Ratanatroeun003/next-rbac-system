'use client';
import Link from 'next/link';
import { User, Store } from 'lucide-react';
import {
  MdOutlineMenuBook,
  MdDashboard,
  MdCategory,
  MdHome,
  MdLogout,
} from 'react-icons/md';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarRail,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { signOut } from 'next-auth/react';
type Role = 'ADMIN' | 'SUPER_ADMIN';

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}
interface SidebarProps {
  user: {
    name: string;
    role: Role | string;
  };
}
export function ManagementSidebar({ user }: SidebarProps) {
  const isSuperAdmin = user.role === 'SUPER_ADMIN';
  const isAdmin = user.role === 'ADMIN';

  const managementItems: NavItem[] = isSuperAdmin
    ? [
        {
          title: 'System Overview',
          href: '/system',
          icon: MdDashboard,
        },
      ]
    : [
        {
          title: 'Dashboard',
          href: '/admin',
          icon: MdDashboard,
        },
      ];

  const storeItems: NavItem[] = [
    {
      title: 'Menus',
      href: '/admin/menu',
      icon: MdOutlineMenuBook,
    },
    {
      title: 'Categories',
      href: '/admin/category',
      icon: MdCategory,
    },
  ];

  const systemItems: NavItem[] = [
    {
      title: 'Stores',
      href: '/system/stores',
      icon: Store,
    },
    {
      title: 'Users',
      href: '/system/users',
      icon: User,
    },
  ];

  const generalItems: NavItem[] = [
    {
      title: 'Home',
      href: '/',
      icon: MdHome,
    },
  ];

  const renderNavItems = (items: NavItem[]) =>
    items.map((item) => {
      const Icon = item.icon;

      return (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            tooltip={item.title}
            render={
              <Link href={item.href}>
                <Icon className="h-4 w-4" />
                <span>{item.title}</span>
              </Link>
            }
          />
        </SidebarMenuItem>
      );
    });
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={`@${user.name}`}>
              <User className="h-4 w-4" />
              <span>@{user.name}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(managementItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {isAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>Store</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>{renderNavItems(storeItems)}</SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
        {isSuperAdmin && (
          <SidebarGroup>
            <SidebarGroupLabel>System Admin</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>{renderNavItems(systemItems)}</SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
        <SidebarGroup>
          <SidebarGroupLabel>General</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderNavItems(generalItems)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            {/* <SignOutButton /> */}
            <SidebarMenuButton
              onClick={() => signOut({ redirectTo: '/sign-in' })}
              tooltip="Sign Out"
              size="sm"
              className="w-full cursor-pointer text-destructive hover:bg-destructive/10 hover:text-destructive"
            >
              <MdLogout className="h-4 w-4" />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
