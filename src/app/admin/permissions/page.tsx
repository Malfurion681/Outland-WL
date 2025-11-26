'use client';

import { useMemo } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { UserProfile } from '@/lib/types';
import { collectionGroup, query } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PermissionsForm } from '@/components/admin/permissions-form';
import { Badge } from '@/components/ui/badge';
import { STAFF_ROLES } from '@/lib/types';

export default function PermissionsPage() {
    const firestore = useFirestore();

    const staffQuery = useMemoFirebase(
        () => query(collectionGroup(firestore, 'profile')),
        [firestore]
    );

    const { data: staffMembers, isLoading: profilesLoading } = useCollection<UserProfile>(staffQuery);

    const sortedStaff = useMemo(() => {
        if (!staffMembers) return [];
        // Filter for staff members and sort by role hierarchy
        return staffMembers
            .filter(member => member && member.role && STAFF_ROLES.includes(member.role))
            .sort((a, b) => {
                // Handle cases where role might be undefined, though filter should prevent this.
                const roleA = a.role || '';
                const roleB = b.role || '';
                const roleAIndex = STAFF_ROLES.indexOf(roleA);
                const roleBIndex = STAFF_ROLES.indexOf(roleB);

                // If a role isn't in STAFF_ROLES (e.g., 'user' or null/undefined), push it to the bottom.
                if (roleAIndex === -1) return 1;
                if (roleBIndex === -1) return -1;

                return roleAIndex - roleBIndex;
            });
    }, [staffMembers]);


    if (profilesLoading) {
        return (
            <div className="flex h-64 w-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p className='ml-4'>Chargement du staff...</p>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-0 px-0">
            <Card>
                <CardHeader>
                    <CardTitle>Gestion des Droits</CardTitle>
                    <CardDescription>Définir les permissions spécifiques pour chaque rôle du staff.</CardDescription>
                </CardHeader>
                <CardContent>
                    {sortedStaff && sortedStaff.length > 0 ? (
                        <Accordion type="single" collapsible className="w-full">
                            {sortedStaff.map(staff => (
                                <AccordionItem value={staff.id} key={staff.id}>
                                    <AccordionTrigger>
                                        <div className='flex items-center gap-3'>
                                            <Avatar className="h-9 w-9">
                                                <AvatarImage src={staff.profileImageUrl} alt={staff.username} />
                                                <AvatarFallback>{staff.firstName?.charAt(0)}{staff.lastName?.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <div className='flex items-center gap-2'>
                                                    <p className='font-semibold text-base'>{staff.firstName} {staff.lastName}</p>
                                                    <Badge variant={staff.role !== 'user' ? 'secondary' : 'outline'} className="capitalize">{staff.role}</Badge>
                                                </div>
                                                <p className='text-xs text-muted-foreground text-left'>@{staff.username}</p>
                                            </div>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <PermissionsForm userProfile={staff} />
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed rounded-lg">
                             <h3 className="mt-4 text-lg font-semibold text-muted-foreground">
                                Aucun membre du staff trouvé.
                            </h3>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
