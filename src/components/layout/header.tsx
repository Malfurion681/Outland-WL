

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Gamepad2, Menu, X, LogOut, User as UserIcon, Shield, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { useUser, useAuth, useCollection } from '@/firebase';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { MusicPlayer } from '../music/music-player';
import { ADMIN_ROLES, ROLE_DISPLAY_NAMES } from '@/lib/types';
import { useDoc, useMemoFirebase } from '@/firebase';
import { doc, collection, query } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import type { UserProfile, UpdatePost } from '@/lib/types';
import { Badge } from '../ui/badge';
import { Skeleton } from '../ui/skeleton';

const navItems = [
  { href: '/', label: 'Accueil' },
  { href: '/intranet', label: 'Intranet' },
  { href: '/shop', label: 'Boutique' },
  { href: '/organizations', label: 'Entreprise / Organisations' },
  { href: '/music', label: 'Musique' },
  { href: '/rules', label: 'Règles' },
];

const SEEN_UPDATES_KEY = 'seenUpdateIds';

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const [newUpdateCount, setNewUpdateCount] = useState(0);

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid, 'profile', user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);
  
  const userIsAdmin = userProfile?.role && ADMIN_ROLES.includes(userProfile.role);

  const updatesQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'updates')) : null),
    [firestore]
  );
  const { data: allUpdates } = useCollection<UpdatePost>(updatesQuery);

  const checkUpdates = () => {
    if (typeof window !== 'undefined' && allUpdates) {
      const allUpdateIds = allUpdates.map(post => post.id);
      const seenUpdateIds = JSON.parse(localStorage.getItem(SEEN_UPDATES_KEY) || '[]');
      const unseenCount = allUpdateIds.filter(id => !seenUpdateIds.includes(id)).length;
      setNewUpdateCount(unseenCount);
    }
  };

  useEffect(() => {
    checkUpdates();
    const handleStorageChange = () => checkUpdates();
    
    window.addEventListener('updates-seen', handleStorageChange);
    if (allUpdates) {
        handleStorageChange();
    }

    return () => {
      window.removeEventListener('updates-seen', handleStorageChange);
    };
  }, [allUpdates]);

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
    }
  };

  const NavLink = ({ href, label }: { href: string; label: string; }) => {
    const isActive = pathname === href;
    const isHome = href === '/';
    return (
        <Link
        href={href}
        onClick={() => setIsMobileMenuOpen(false)}
        className={cn(
            'font-medium transition-colors hover:text-primary relative',
            isActive ? 'text-primary' : 'text-foreground/80'
        )}
        >
        {label}
        {(isHome || href === '/updates') && newUpdateCount > 0 && (
             <span className="absolute -top-2 -right-3 h-5 w-5 rounded-full bg-red-600 text-white text-xs flex items-center justify-center border-2 border-background">
                {newUpdateCount}
            </span>
        )}
        </Link>
    );
  };
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Gamepad2 className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Outland WL</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm">
          {navItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end gap-2">
          <MusicPlayer />
          {isUserLoading ? (
            <Skeleton className="h-8 w-20 rounded-md" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.photoURL || undefined} alt={user.displayName || 'Utilisateur'} />
                    <AvatarFallback>{user.displayName?.charAt(0) || user.email?.charAt(0)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <div className='flex items-center justify-between'>
                      <p className="text-sm font-medium leading-none">{user.displayName}</p>
                      {isProfileLoading ? (
                        <Skeleton className="h-5 w-12 rounded-full" />
                      ) : (
                        userProfile?.role && (
                           <Badge variant={userProfile.role === 'user' ? 'outline' : 'secondary'} className='capitalize text-xs'>{ROLE_DISPLAY_NAMES[userProfile.role] || userProfile.role}</Badge>
                        )
                      )}
                    </div>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>Profil</span>
                  </Link>
                </DropdownMenuItem>
                {userIsAdmin && (
                    <DropdownMenuItem asChild>
                        <Link href="/admin/staff">
                            <Shield className="mr-2 h-4 w-4" />
                            <span>Admin</span>
                        </Link>
                    </DropdownMenuItem>
                )}
                 <DropdownMenuItem asChild>
                  <Link href="/updates">
                    <Bell className="mr-2 h-4 w-4" />
                    <span>Mises à jour</span>
                     {newUpdateCount > 0 && (
                        <span className="ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                            {newUpdateCount}
                        </span>
                    )}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Se déconnecter</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild variant="outline" size="sm">
              <Link href="/login">Se connecter</Link>
            </Button>
          )}

          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu />
                <span className="sr-only">Ouvrir le menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <Link
                    href="/"
                    className="flex items-center space-x-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Gamepad2 className="h-6 w-6 text-primary" />
                    <span className="font-bold">Outland WL</span>
                  </Link>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon">
                      <X />
                      <span className="sr-only">Fermer le menu</span>
                    </Button>
                  </SheetClose>
                </div>
                <nav className="flex flex-col items-start mt-6 p-4 space-y-4">
                  {navItems.map((item) => (
                    <NavLink key={item.href} {...item} />
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
