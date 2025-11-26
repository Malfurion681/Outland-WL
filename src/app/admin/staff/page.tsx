
'use client';

import { useMemo, useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import type { UserProfile } from '@/lib/types';
import { collection, query, collectionGroup } from 'firebase/firestore';
import { Loader2, Search } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { StaffActions } from '@/components/admin/staff-actions';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Input } from '@/components/ui/input';

export default function StaffPage() {
  const firestore = useFirestore();
  const [searchTerm, setSearchTerm] = useState('');
  
  // Use a collectionGroup query to get all 'profile' documents from all users.
  // This is the correct and efficient way to fetch all user profiles for the admin panel.
  // The corresponding security rule `match /{path=**}/profile/{docId} { allow list: ... }` must be in place.
  const profilesQuery = useMemoFirebase(
    () => query(collectionGroup(firestore, 'profile')),
    [firestore]
  );

  const { data: profiles, isLoading: profilesLoading } = useCollection<UserProfile>(profilesQuery);

  const filteredProfiles = useMemo(() => {
    if (!profiles) {
      return [];
    }
    if (!searchTerm) {
      return profiles;
    }
    return profiles.filter(p => {
        const fullName = `${p.firstName} ${p.lastName}`.toLowerCase();
        const username = p.username.toLowerCase();
        const term = searchTerm.toLowerCase();
        return fullName.includes(term) || username.includes(term);
    });
  }, [profiles, searchTerm]);


  if (profilesLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="container mx-auto py-0 px-0">
      <Card>
        <CardHeader>
          <CardTitle>Gestion des Utilisateurs</CardTitle>
          <CardDescription>Liste de tous les utilisateurs enregistrés sur le serveur.</CardDescription>
           <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                  type="search"
                  placeholder="Rechercher par nom ou pseudo..."
                  className="pl-10 h-10 w-full md:w-1/3"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
              />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">Utilisateur</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Rôle</TableHead>
                <TableHead>Dernière Connexion</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProfiles && filteredProfiles.length > 0 ? filteredProfiles.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">
                      <div className='flex items-center gap-3'>
                          <Avatar>
                              <AvatarImage src={p.profileImageUrl} alt={p.username} />
                              <AvatarFallback>{p.firstName?.charAt(0)}{p.lastName?.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                              <p>{p.firstName} {p.lastName}</p>
                              <p className='text-xs text-muted-foreground'>@{p.username}</p>
                          </div>
                      </div>
                  </TableCell>
                  <TableCell>{p.email}</TableCell>
                  <TableCell>
                      <Badge variant={p.role !== 'user' ? 'secondary' : 'outline'} className="capitalize">{p.role}</Badge>
                  </TableCell>
                   <TableCell>
                    {p.lastLogin ? (
                      <span title={p.lastLogin.toDate().toLocaleString('fr-FR')}>
                        {formatDistanceToNow(p.lastLogin.toDate(), { addSuffix: true, locale: fr })}
                      </span>
                    ) : (
                      'Jamais'
                    )}
                  </TableCell>
                  <TableCell>
                      {p.banned && <Badge variant='destructive'>Banni</Badge>}
                  </TableCell>
                  <TableCell className="text-right">
                    <StaffActions userProfile={p} />
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center">
                         {searchTerm ? `Aucun utilisateur trouvé pour "${searchTerm}"` : "Aucun utilisateur trouvé."}
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
