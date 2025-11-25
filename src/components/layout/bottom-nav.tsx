
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, CalendarDays, BookOpen, Target, User, LogIn, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import { getAuth, signOut } from 'firebase/auth';

const navItems = [
  { href: '/dashboard', label: 'Home', icon: Home, protected: true },
  { href: '/meal-plan', label: 'Plan', icon: CalendarDays, protected: true },
  { href: '/recipes', label: 'Recipes', icon: BookOpen, protected: false },
  { href: '/track',label: 'Track', icon: Target, protected: true },
];

export function BottomNav() {
  const pathname = usePathname();
  const { user } = useUser();
  const auth = getAuth();

  const handleSignOut = () => {
    signOut(auth);
  };

  const visibleNavItems = navItems.filter(item => !item.protected || user);

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border md:hidden z-40">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        {visibleNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex flex-col items-center justify-center text-muted-foreground w-full h-full transition-colors',
                isActive ? 'text-primary' : 'hover:text-foreground'
              )}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </Link>
          );
        })}
        {user ? (
           <Link
              href="/profile"
              className={cn(
                'flex flex-col items-center justify-center text-muted-foreground w-full h-full transition-colors',
                pathname === '/profile' ? 'text-primary' : 'hover:text-foreground'
              )}
            >
              <User className="w-6 h-6" />
              <span className="text-xs mt-1 font-medium">Profile</span>
            </Link>
        ) : (
           <Link
              href="/login"
              className={cn(
                'flex flex-col items-center justify-center text-muted-foreground w-full h-full transition-colors',
                pathname === '/login' ? 'text-primary' : 'hover:text-foreground'
              )}
            >
              <LogIn className="w-6 h-6" />
              <span className="text-xs mt-1 font-medium">Login</span>
            </Link>
        )}
      </div>
    </nav>
  );
}
