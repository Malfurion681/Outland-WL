

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { organizations as initialOrganizations } from '@/lib/mock-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Briefcase, Skull, Users, Landmark, Anchor, ShieldQuestion, Building, Swords, VenetianMask, Beer, ExternalLink, Sailboat, Trophy, Fish, Car, Bot, Gamepad2 } from 'lucide-react';
import { useState } from 'react';
import type { Organization, UserProfile } from '@/lib/types';
import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const orgIcons: Record<string, JSX.Element> = {
  'Entreprise Légal': <Briefcase className="h-5 w-5" />,
  'Organisation Officielle': <Landmark className="h-5 w-5" />,
  'Entreprise Illégal': <Briefcase className="h-5 w-5 text-destructive" />,
  'Gang Afro': <Users className="h-5 w-5" />,
  'Gang Latino': <Users className="h-5 w-5" />,
  'MC': <Anchor className="h-5 w-5" />,
  'Cartel': <ShieldQuestion className="h-5 w-5" />,
  'Organisation Criminelle': <VenetianMask className="h-5 w-5" />,
  'Groupe GM': <ShieldQuestion className="h-5 w-5 text-primary" />,
  'Club': <Beer className="h-5 w-5" />,
  'Jet Ski': <Sailboat className="h-5 w-5" />,
  'Concours de bière': <Trophy className="h-5 w-5" />,
  'Pêche': <Fish className="h-5 w-5" />,
  'Course de voiture': <Car className="h-5 w-5" />,
  'Uno': <Bot className="h-5 w-5" />,
  'Laser Game': <Gamepad2 className="h-5 w-5" />,
};

function RecruitmentBadge({ org, onStatusChange }: { org: Organization; onStatusChange: (id: number, status: boolean) => void; }) {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid, 'profile', user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile } = useDoc<UserProfile>(userDocRef);

  // Note: We'll assume a permission model exists. For now, let's say only admins can change status.
  const canManage = userProfile?.role === 'Super Admin' || userProfile?.role === 'Fondateur';

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault(); 
    e.stopPropagation();
    if (!canManage) {
        toast({
            title: "Action non autorisée",
            description: "Vous n'avez pas la permission de modifier ce statut.",
            variant: "destructive",
        });
        return;
    }
    // Optimistic update
    onStatusChange(org.id, !org.recruiting);

    toast({
        title: "Statut mis à jour",
        description: `Le statut de ${org.name} est maintenant : ${!org.recruiting ? 'Recrute' : 'À reprendre'}.`
    });
    setIsAlertOpen(false); // Close dialog on confirm
  };
  
  const handleBadgeClick = (e: React.MouseEvent) => {
     if (canManage) {
        e.preventDefault();
        e.stopPropagation();
        setIsAlertOpen(true);
     }
  }

  const badgeContent = (
    <div 
        className={cn(
            'flex items-center gap-2 group',
            canManage && 'cursor-pointer'
        )}
        onClick={handleBadgeClick}
    >
        <Badge 
            variant={org.recruiting ? 'default' : 'secondary'} 
            className={cn(
                'bg-green-600/90 text-white', 
                !org.recruiting && 'bg-red-600/90',
                 canManage && 'group-hover:opacity-80'
            )}
        >
            {org.recruiting ? 'Recrute' : 'À reprendre'}
        </Badge>
        {canManage && (
            <Swords className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
        )}
    </div>
  );

  if (!canManage) {
      return badgeContent;
  }

  return (
       <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
            {badgeContent}
            <AlertDialogContent onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
            <AlertDialogHeader>
                <AlertDialogTitle>Confirmer le changement de statut ?</AlertDialogTitle>
                <AlertDialogDescription>
                Voulez-vous vraiment changer le statut de recrutement pour <strong>{org.name}</strong> en <strong>{!org.recruiting ? 'Recrute' : 'À reprendre'}</strong> ?
                </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={(e) => { e.preventDefault(); e.stopPropagation(); setIsAlertOpen(false);}}>Annuler</AlertDialogCancel>
                <AlertDialogAction onClick={handleToggle}>Confirmer</AlertDialogAction>
            </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
  );
}


export default function OrganizationsPage() {
  const [organizationsData, setOrganizationsData] = useState<Organization[]>(initialOrganizations);

  const orgTabs = ['Entreprise', 'Groupes Illégaux', 'Clubs'];

  const handleStatusChange = (orgId: number, newStatus: boolean) => {
    setOrganizationsData(prevOrgs => 
      prevOrgs.map(org => org.id === orgId ? { ...org, recruiting: newStatus } : org)
    );
  };

  const OrgCard = ({ org }: { org: Organization }) => {
    const logo = PlaceHolderImages.find(img => img.id === org.logoId);
    const image = PlaceHolderImages.find(img => img.id === org.imageId);
    return (
        <Card className="flex flex-col shadow-md hover:shadow-primary/20 transition-shadow duration-300 h-full group">
            <Link href={`/organizations/${org.id}`} key={org.id} className="block flex-grow">
                 <CardHeader className="p-0 relative h-24">
                    {image && (
                        <Image src={image.imageUrl} alt={`${org.name} banner`} fill className="object-cover rounded-t-lg" data-ai-hint={image.imageHint} />
                    )}
                </CardHeader>
                <CardContent className="pt-4 flex-grow">
                    <div className="flex items-center gap-4">
                        {logo && (
                        <Image src={logo.imageUrl} alt={`${org.name} logo`} width={64} height={64} className="rounded-md" data-ai-hint={logo.imageHint} />
                        )}
                        <div className="flex-1">
                        <CardTitle>{org.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                            {org.name && (orgIcons[org.name] || orgIcons[org.subType || ''] || orgIcons[org.type] || <Building className="h-5 w-5" />)}
                            <CardDescription>{org.subType || org.type}</CardDescription>
                        </div>
                        </div>
                    </div>
                    <p className="text-muted-foreground text-sm mt-4">{org.description}</p>
                </CardContent>
             </Link>
            <CardFooter className="p-4 pt-2 flex flex-col sm:flex-row items-center justify-between gap-2">
                <RecruitmentBadge org={org} onStatusChange={handleStatusChange} />
                {org.discordUrl && (
                    <Button asChild variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); }}>
                         <a href={org.discordUrl} target="_blank" rel="noopener noreferrer">
                            Discord <ExternalLink className="ml-2 h-3 w-3" />
                         </a>
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
  };

  const OrgSection = ({ title, orgs }: { title: string, orgs: Organization[] }) => {
    if (orgs.length === 0) return null;
    return (
        <div className="mt-12">
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orgs.map(org => <OrgCard key={org.id} org={org} />)}
            </div>
        </div>
    );
  };


  return (
    <div className="flex-1 flex flex-col">
      <div className="relative w-full h-48 md:h-64 overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
             <iframe
                className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2"
                style={{ minWidth: '177.77vh', minHeight: '100vw' }}
                src="https://www.youtube.com/embed/Ob-TuMuKJvQ?autoplay=1&mute=1&loop=1&playlist=Ob-TuMuKJvQ&controls=0&showinfo=0&autohide=1&modestbranding=1"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
            ></iframe>
         </div>
           <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
             <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
               Entreprise / Organisations
             </h1>
           </div>
         </div>
      <div className="container mx-auto py-12 px-4">
        <Tabs defaultValue="Entreprise" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            {orgTabs.map(tab => (
                 <TabsTrigger key={tab} value={tab}>{tab}</TabsTrigger>
            ))}
          </TabsList>
          
          <TabsContent value="Entreprise">
              <OrgSection title="Entreprises Légales & Officielles" orgs={organizationsData.filter(o => o.type === 'Entreprise' && (o.subType === 'Entreprise Légal' || o.subType === 'Organisation Officielle'))} />
              <OrgSection title="Entreprises Illégales (Façades)" orgs={organizationsData.filter(o => o.type === 'Entreprise' && o.subType === 'Entreprise Illégal')} />
          </TabsContent>

          <TabsContent value="Groupes Illégaux">
             <div className="mt-8">
                <OrgSection title="Gangs Afro-Américains" orgs={organizationsData.filter(o => o.subType === 'Gang Afro')} />
                <OrgSection title="Gangs Latinos" orgs={organizationsData.filter(o => o.subType === 'Gang Latino')} />
                <OrgSection title="Bikers (MC)" orgs={organizationsData.filter(o => o.subType === 'MC')} />
                <OrgSection title="Cartels" orgs={organizationsData.filter(o => o.subType === 'Cartel')} />
                <OrgSection title="Organisations Criminelles" orgs={organizationsData.filter(o => o.subType === 'Organisation Criminelle')} />
            </div>
          </TabsContent>

          <TabsContent value="Clubs">
             <OrgSection title="Clubs & Activités" orgs={organizationsData.filter(o => o.type === 'Club')} />
          </TabsContent>

        </Tabs>
      </div>
    </div>
  );
}

    