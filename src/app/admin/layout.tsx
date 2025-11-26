'use client';

import { useUser, useFirestore, useDoc, useMemoFirebase } from '@/firebase';
import { STAFF_ROLES } from '@/lib/types';
import type { UserProfile } from '@/lib/types';
import { doc } from 'firebase/firestore';
import { Loader2, Users, LayoutDashboard, FileText, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

function AdminNav() {
    const pathname = usePathname();
    const navItems = [
        // { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
        { href: '/admin/staff', label: 'Utilisateurs', icon: Users },
        { href: '/admin/permissions', label: 'Droits', icon: ShieldCheck },
        // { href: '/admin/applications', label: 'Candidatures', icon: FileText },
    ];

    return (
        <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
                <Link href={item.href} key={item.href}>
                    <Button
                        variant={pathname.startsWith(item.href) ? 'secondary' : 'ghost'}
                        className="w-full justify-start gap-2"
                    >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                    </Button>
                </Link>
            ))}
        </nav>
    );
}


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const [isAuthorized, setIsAuthorized] = useState(false);

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid, 'profile', user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);

  const isLoading = isUserLoading || (user && isProfileLoading);

  useEffect(() => {
    // Don't run the effect until the initial user loading is complete
    if (isUserLoading) {
      return;
    }

    // If loading is finished and there's no user, redirect to home
    if (!user) {
      router.replace('/');
      return;
    }

    // If we have a user, but their profile is still loading, just wait.
    if (!userProfile) {
        return;
    }

    // Now we have user and userProfile. We can make a decision.
    const userIsStaff = userProfile.role && STAFF_ROLES.includes(userProfile.role);
    
    if (userIsStaff) {
      setIsAuthorized(true);
    } else {
      // If user is not staff, redirect
      router.replace('/');
    }

  }, [user, isUserLoading, userProfile, router]);


  // Show loading screen while we are verifying or if authorization has not been granted yet.
  if (isLoading || !isAuthorized) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className='ml-4'>Vérification des autorisations...</p>
      </div>
    );
  }

  // If loading is complete and user is authorized, render the admin panel.
  return (
    <div className="flex min-h-screen w-full">
        <aside className="w-64 border-r bg-background p-4 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-primary">Panel Admin</h2>
            <AdminNav />
        </aside>
        <main className="flex-1 p-8 bg-muted/30">
            {children}
        </main>
    </div>
  );
}
