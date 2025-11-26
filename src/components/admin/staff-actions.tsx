'use client';

import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useFirestore, useUser } from '@/firebase';
import { doc } from 'firebase/firestore';
import { updateDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { ALL_ROLES, UserProfile, UserRole, ROLE_DISPLAY_NAMES } from '@/lib/types';
import { MoreHorizontal, MessageSquare, Ban, CheckCircle, Shield, UserX } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
    DialogClose,
} from '@/components/ui/dialog';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { collection } from 'firebase/firestore';


interface StaffActionsProps {
  userProfile: UserProfile;
}

export function StaffActions({ userProfile }: StaffActionsProps) {
  const { user: currentUser } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isMessageDialogOpen, setIsMessageDialogOpen] = useState(false);
  const [message, setMessage] = useState('');

  const isSelf = currentUser?.uid === userProfile.id;
  const isFounder = userProfile.role === 'Fondateur';
  const cannotPerformActions = isSelf || isFounder;


  const handleRoleChange = (newRole: UserRole) => {
    if (cannotPerformActions || !userProfile.id) return;
    const userDocRef = doc(firestore, 'users', userProfile.id, 'profile', userProfile.id);
    updateDocumentNonBlocking(userDocRef, { role: newRole });
    toast({
      title: 'Rôle mis à jour',
      description: `${userProfile.username} est maintenant ${ROLE_DISPLAY_NAMES[newRole]}.`,
    });
  };

  const handleBanToggle = () => {
    if (cannotPerformActions || !userProfile.id) return;
    const newBanStatus = !userProfile.banned;
    const userDocRef = doc(firestore, 'users', userProfile.id, 'profile', userProfile.id);
    updateDocumentNonBlocking(userDocRef, { banned: newBanStatus });
    toast({
      title: newBanStatus ? 'Utilisateur banni' : 'Utilisateur débanni',
      description: `${userProfile.username} a été ${newBanStatus ? 'banni' : 'débanni'}.`,
    });
  };

  const handleSendMessage = () => {
    if (!userProfile.id || !currentUser || !message.trim()) return;
    
    const notificationRef = collection(firestore, 'users', userProfile.id, 'notifications');
    addDocumentNonBlocking(notificationRef, {
        senderId: currentUser.uid,
        senderName: currentUser.displayName || 'Un membre du staff',
        message: message,
        timestamp: new Date().toISOString(),
        read: false,
    });

    toast({
        title: 'Message envoyé',
        description: `Un message a été envoyé à ${userProfile.username}.`
    });
    setMessage('');
    setIsMessageDialogOpen(false);
  }

  if (cannotPerformActions) {
      return (
        <div className='flex items-center text-muted-foreground text-sm gap-2'>
            <UserX className="h-4 w-4" />
            <span>Non modifiable</span>
        </div>
      );
  }

  return (
    <>
    <Dialog open={isMessageDialogOpen} onOpenChange={setIsMessageDialogOpen}>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0" disabled={cannotPerformActions}>
                <span className="sr-only">Ouvrir le menu</span>
                <MoreHorizontal className="h-4 w-4" />
            </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                    <Shield className="mr-2 h-4 w-4" />
                    <span>Changer le rôle</span>
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                        {ALL_ROLES.map((role) => (
                            <DropdownMenuItem key={role} onClick={() => handleRoleChange(role)} disabled={role === 'Fondateur'}>
                                {ROLE_DISPLAY_NAMES[role]}
                            </DropdownMenuItem>
                        ))}
                    </DropdownMenuSubContent>
                </DropdownMenuPortal>
            </DropdownMenuSub>
            <DropdownMenuItem onClick={() => setIsMessageDialogOpen(true)}>
                <MessageSquare className="mr-2 h-4 w-4" />
                Envoyer un message
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleBanToggle} className={userProfile.banned ? 'text-green-500 focus:text-green-600' : 'text-destructive focus:text-destructive'}>
                {userProfile.banned ? (
                    <CheckCircle className="mr-2 h-4 w-4" />
                ) : (
                    <Ban className="mr-2 h-4 w-4" />
                )}
                <span>{userProfile.banned ? 'Débannir' : 'Bannir'}</span>
            </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Envoyer un message à {userProfile.username}</DialogTitle>
                <DialogDescription>
                    Ce message apparaîtra comme une notification pour l'utilisateur.
                </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="message" className="text-right">Message</Label>
                    <Textarea 
                        id="message" 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="col-span-3"
                        rows={4}
                    />
                </div>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant='outline'>Annuler</Button>
                </DialogClose>
                <Button onClick={handleSendMessage} disabled={!message.trim()}>Envoyer</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
    </>
  );
}
