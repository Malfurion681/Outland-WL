'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
import { useUser, useFirestore, useAuth, useDoc, useMemoFirebase } from '@/firebase';
import { doc, DocumentData } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { getStorage, ref, uploadString, getDownloadURL } from "firebase/storage";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, Camera } from 'lucide-react';
import { updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import type { UserProfile } from '@/lib/types';
import { Badge } from '@/components/ui/badge';


const profileSchema = z.object({
  firstName: z.string().min(2, { message: 'Le prénom doit contenir au moins 2 caractères.' }),
  lastName: z.string().min(2, { message: 'Le nom de famille doit contenir au moins 2 caractères.' }),
  username: z.string().min(3, { message: 'Le pseudo doit contenir au moins 3 caractères.' }),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const firestore = useFirestore();
  const auth = useAuth();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid, 'profile', user.uid) : null),
    [user, firestore]
  );
  
  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userDocRef);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
        firstName: '',
        lastName: '',
        username: ''
    }
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);
  
  useEffect(() => {
    if (userProfile) {
      reset({
        firstName: userProfile.firstName,
        lastName: userProfile.lastName,
        username: userProfile.username,
      });
      if (userProfile.profileImageUrl) {
        setProfileImage(userProfile.profileImageUrl);
      }
    }
  }, [userProfile, reset]);
  
   useEffect(() => {
    if (user?.photoURL) {
      setProfileImage(user.photoURL);
    }
  }, [user]);


  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setProfileImage(result);
        handleImageUpload(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUpload = async (dataUrl: string) => {
    if (!user) return;
    setIsUploading(true);
    const storage = getStorage();
    const storageRef = ref(storage, `profileImages/${user.uid}`);
    try {
      await uploadString(storageRef, dataUrl, 'data_url');
      const downloadURL = await getDownloadURL(storageRef);
      await updateProfile(user, { photoURL: downloadURL });
      
      if(userDocRef){
        updateDocumentNonBlocking(userDocRef, { profileImageUrl: downloadURL });
      }

      setProfileImage(downloadURL);
      toast({ title: 'Photo de profil mise à jour !' });
    } catch (error) {
      toast({ title: 'Erreur de téléversement', description: 'Impossible de mettre à jour la photo de profil.', variant: 'destructive' });
    } finally {
      setIsUploading(false);
    }
  };

  const onSubmit = async (data: ProfileFormValues) => {
    if (!user || !userDocRef) return;
    setIsLoading(true);
    try {
      // Update Auth display name
      await updateProfile(user, { displayName: `${data.firstName} ${data.lastName}` });

      // Update Firestore
      const updatedData: Partial<UserProfile> = {
          firstName: data.firstName,
          lastName: data.lastName,
          username: data.username,
      };

      updateDocumentNonBlocking(userDocRef, updatedData);

      toast({ title: 'Profil mis à jour avec succès !' });
      reset(data); // Resets dirty state
    } catch (error: any) {
      toast({
        title: 'Erreur',
        description: 'Impossible de mettre à jour le profil.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isUserLoading || isProfileLoading) {
    return (
      <div className="container flex min-h-screen flex-col items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }
  
  if (!user) return null;


  return (
    <div className="container mx-auto max-w-4xl py-12 px-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Votre Profil</CardTitle>
          <CardDescription>
            Gérez les informations de votre compte et votre personnage.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={profileImage || undefined} alt="Photo de profil" />
                  <AvatarFallback className="text-3xl">
                    {userProfile?.firstName?.charAt(0)}
                    {userProfile?.lastName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <label htmlFor="profile-image-upload" className="absolute -bottom-2 -right-2 cursor-pointer rounded-full bg-primary p-2 text-primary-foreground hover:bg-primary/90">
                  {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
                  <input id="profile-image-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageChange} disabled={isUploading} />
                </label>
              </div>
              <div className='space-y-1'>
                  <div className="flex items-center gap-3">
                    <h2 className='text-3xl font-bold'>{userProfile?.firstName} {userProfile?.lastName}</h2>
                    {userProfile?.role && (
                        <Badge variant={userProfile.role !== 'user' ? 'secondary' : 'outline'} className="text-base capitalize">{userProfile.role}</Badge>
                    )}
                  </div>
                  <p className='text-muted-foreground'>@{userProfile?.username}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="firstName">Prénom</Label>
                <Input id="firstName" {...register('firstName')} />
                {errors.firstName && <p className="text-sm text-destructive">{errors.firstName.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Nom</Label>
                <Input id="lastName" {...register('lastName')} />
                {errors.lastName && <p className="text-sm text-destructive">{errors.lastName.message}</p>}
              </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="username">Pseudo</Label>
                <Input id="username" {...register('username')} />
                {errors.username && <p className="text-sm text-destructive">{errors.username.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={user.email || ''} disabled />
            </div>

            <Button type="submit" disabled={isLoading || isUploading || !isDirty}>
              {(isLoading || isUploading) && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Sauvegarde...' : isUploading ? 'Téléversement...' : 'Sauvegarder les modifications'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
