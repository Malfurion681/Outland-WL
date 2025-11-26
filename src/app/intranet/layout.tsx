'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageSquare, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const navItems = [
    { href: '/intranet', label: 'Fil d\'actualité', icon: Home },
    { href: '/intranet/messages', label: 'Messages', icon: MessageSquare },
    { href: '/profile', label: 'Profil', icon: User },
];

function IntranetNav() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
                const isActive = item.href === '/intranet' ? pathname === item.href : pathname.startsWith(item.href);
                return (
                    <Link href={item.href} key={item.href}>
                        <Button
                            variant={isActive ? 'secondary' : 'ghost'}
                            className="w-full justify-start gap-3 text-base h-12"
                        >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                        </Button>
                    </Link>
                );
            })}
        </nav>
    );
}

export default function IntranetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex-1">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
             <iframe
                className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2"
                style={{ minWidth: '177.77vh', minHeight: '100vw' }} // Maintain 16:9 ratio
                src="https://www.youtube.com/embed/Ob-TuMuKJvQ?autoplay=1&mute=1&loop=1&playlist=Ob-TuMuKJvQ&controls=0&showinfo=0&autohide=1&modestbranding=1"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
            ></iframe>
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        </div>
        <div className="container mx-auto flex-1 py-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
                <aside className="w-full flex-col gap-6 hidden md:flex">
                    <h2 className="text-2xl font-bold text-primary pl-4">Intranet</h2>
                    <IntranetNav />
                </aside>
                <main>
                    {children}
                </main>
            </div>
        </div>
    </div>
  );
}
