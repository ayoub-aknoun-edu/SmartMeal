'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home, CalendarDays, BookOpen, Target, User, UtensilsCrossed } from 'lucide-react';
import { BottomNav } from './bottom-nav';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/meal-plan', label: 'Meal Plan', icon: CalendarDays },
  { href: '/recipes', label: 'Recipes', icon: BookOpen },
  { href: '/track', label: 'Track', icon: Target },
  { href: '/profile', label: 'Profile', icon: User },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/" className="flex items-center gap-2">
            <UtensilsCrossed className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline">SmartPlate</h1>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild data-active={pathname === item.href}>
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b md:border-0 md:hidden sticky top-0 bg-background/80 backdrop-blur-sm z-30">
          <Link href="/" className="flex items-center gap-2">
            <UtensilsCrossed className="w-6 h-6 text-primary" />
            <h1 className="text-xl font-bold font-headline">SmartPlate</h1>
          </Link>
          <SidebarTrigger />
        </header>
        <div className="flex-grow p-4 sm:p-6 pb-20 md:pb-6">{children}</div>
      </SidebarInset>
      <BottomNav />
    </SidebarProvider>
  );
}
