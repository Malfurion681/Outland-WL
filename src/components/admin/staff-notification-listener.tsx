'use client';

import { useEffect } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc } from 'firebase/firestore';
import type { StaffNotification } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Bell } from 'lucide-react';

export function StaffNotificationListener() {
  const { user, isUserLoading } = useUser(); // isUserLoading nous aide à attendre
  const firestore = useFirestore();
  const { toast } = useToast();

  const notificationsQuery = useMemoFirebase(
    () =>
      user // Ne crée la requête que si l'utilisateur existe
        ? query(
            collection(firestore, 'users', user.uid, 'notifications'),
            where('read', '==', false)
          )
        : null,
    [user, firestore]
  );

  const { data: notifications } = useCollection<StaffNotification>(notificationsQuery);

  useEffect(() => {
    // S'assure que l'utilisateur est chargé et qu'il y a des notifications
    if (user && notifications && notifications.length > 0) {
      notifications.forEach((notif) => {
        // Display toast
        toast({
          title: (
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-primary" />
              <span>Message du Staff</span>
            </div>
          ),
          description: `${notif.senderName}: "${notif.message}"`,
          duration: 10000, // 10 seconds
        });

        // Mark notification as read in Firestore
        const notifDocRef = doc(firestore, 'users', user.uid, 'notifications', notif.id);
        updateDocumentNonBlocking(notifDocRef, { read: true });
      });
    }
  }, [notifications, firestore, user, toast]);

  // Si l'utilisateur est en cours de chargement ou n'est pas connecté, le composant ne fait rien
  if (isUserLoading || !user) {
    return null;
  }

  return null; // Ce composant ne rend rien de visible
}
