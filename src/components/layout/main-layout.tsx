
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import { Home, CalendarDays, BookOpen, Target, User, UtensilsCrossed, LogIn, LogOut } from 'lucide-react';
import { BottomNav } from './bottom-nav';
import { useUser } from '@/firebase';
import { getAuth, signOut } from 'firebase/auth';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: Home, protected: true },
  { href: '/meal-plan', label: 'Meal Plan', icon: CalendarDays, protected: true },
  { href: '/recipes', label: 'Recipes', icon: BookOpen, protected: false },
  { href: '/track', label: 'Track', icon: Target, protected: true },
];

export function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user } = useUser();
  const auth = getAuth();
  const router = useRouter();


  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/');
  };

  const visibleNavItems = navItems.filter(item => !item.protected || user);

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <UtensilsCrossed className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline">SmartPlate</h1>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {visibleNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton asChild data-active={pathname === item.href}>
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
             {user && (
              <SidebarMenuItem>
                <SidebarMenuButton asChild data-active={pathname === '/profile'}>
                  <Link href="/profile">
                    <User />
                    <span>Profile</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
          </SidebarMenu>
        </SidebarContent>
        <SidebarContent className="!flex-grow-0">
           <SidebarMenu>
            {user ? (
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleSignOut}>
                  <LogOut />
                  <span>Sign Out</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ) : (
              <SidebarMenuItem>
                <SidebarMenuButton asChild data-active={pathname === '/login'}>
                  <Link href="/login">
                    <LogIn />
                    <span>Sign In</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex items-center justify-between p-4 border-b md:border-0 md:hidden sticky top-0 bg-background/80 backdrop-blur-sm z-30">
          <Link href="/dashboard" className="flex items-center gap-2">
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
