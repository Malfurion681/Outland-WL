'use client';

import { useState, useEffect } from 'react';
import type { UserProfile, Permissions, Permission } from '@/lib/types';
import { ALL_PERMISSIONS, ADMIN_ROLES } from '@/lib/types';
import { useFirestore } from '@/firebase';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';

interface PermissionsFormProps {
    userProfile: UserProfile;
}

export function PermissionsForm({ userProfile }: PermissionsFormProps) {
    const [permissions, setPermissions] = useState<Permissions>(userProfile.permissions || {});
    const [isLoading, setIsLoading] = useState(false);
    const firestore = useFirestore();
    const { toast } = useToast();

    // Reset state if userProfile changes
    useEffect(() => {
        setPermissions(userProfile.permissions || {});
    }, [userProfile]);

    const handlePermissionChange = (permissionId: Permission, checked: boolean) => {
        setPermissions(prev => ({ ...prev, [permissionId]: checked }));
    };

    const handleSave = () => {
        setIsLoading(true);
        const userDocRef = doc(firestore, 'users', userProfile.id, 'profile', userProfile.id);
        
        updateDocumentNonBlocking(userDocRef, { permissions });

        setTimeout(() => {
             toast({
                title: "Permissions mises à jour",
                description: `Les droits de ${userProfile.username} ont été sauvegardés.`,
            });
            setIsLoading(false);
        }, 500) // Small delay to allow optimistic update to feel real
       
    };
    
    // Admins have all rights by default and they are not editable.
    const isRoleAdmin = userProfile.role && ADMIN_ROLES.includes(userProfile.role);

    return (
        <Card className="bg-muted/50 border-dashed">
            <CardContent className="p-6">
                <div className="grid gap-6">
                    {ALL_PERMISSIONS.map(perm => (
                        <div key={perm.id} className="flex items-start space-x-3">
                            <Checkbox
                                id={`${userProfile.id}-${perm.id}`}
                                checked={isRoleAdmin || !!permissions[perm.id]}
                                onCheckedChange={(checked) => handlePermissionChange(perm.id, !!checked)}
                                disabled={isLoading || isRoleAdmin}
                                className="mt-1"
                            />
                            <div className="grid gap-1.5 leading-none">
                                <Label htmlFor={`${userProfile.id}-${perm.id}`} className="font-semibold text-base">
                                    {perm.label}
                                </Label>
                                <p className="text-sm text-muted-foreground">
                                    {perm.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
                {!isRoleAdmin && (
                    <div className="mt-8 flex justify-end">
                        <Button onClick={handleSave} disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Sauvegarder les droits
                        </Button>
                    </div>
                )}
                 {isRoleAdmin && (
                    <div className="mt-6 text-sm text-center text-muted-foreground p-3 bg-background/50 rounded-md">
                        Les permissions pour les rôles <strong>{userProfile.role}</strong> sont toutes activées par défaut et ne peuvent pas être modifiées.
                    </div>
                 )}
            </CardContent>
        </Card>
    );
}
