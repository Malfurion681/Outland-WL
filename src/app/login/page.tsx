'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signInWithEmailAndPassword, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc, serverTimestamp } from 'firebase/firestore';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { UserProfile } from '@/lib/types';
import { setDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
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
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const loginSchema = z.object({
  email: z.string().email({ message: 'Veuillez entrer une adresse e-mail valide.' }),
  password: z.string().min(1, { message: 'Le mot de passe est requis.' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetEmailSent, setResetEmailSent] = useState(false);
  const router = useRouter();
  const auth = useAuth();
  const { user: authUser, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });
  
  // Redirect if user is already logged in
  useEffect(() => {
    if (!isUserLoading && authUser) {
      router.push('/profile');
    }
  }, [authUser, isUserLoading, router]);


  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      const userDocRef = doc(firestore, 'users', user.uid, 'profile', user.uid);
      const userDocSnap = await getDoc(userDocRef);
      
      // Update last login time
      updateDocumentNonBlocking(userDocRef, { lastLogin: serverTimestamp() });

      if (userDocSnap.exists()) {
        const userProfile = userDocSnap.data() as UserProfile;
        if (userProfile.banned) {
          await auth.signOut();
          toast({
            title: 'Compte Banni',
            description: 'Votre compte a été banni. Veuillez contacter un administrateur.',
            variant: 'destructive',
          });
          setIsLoading(false);
          return;
        }

        // Special check for founder promotion, only if the role is not already 'Fondateur'.
        // This prevents repeated writes and permission errors on subsequent logins.
        if (user.email?.toLowerCase() === 'hana.y2on@gmail.com' && userProfile.role !== 'Fondateur') {
             setDocumentNonBlocking(userDocRef, { role: 'Fondateur' }, { merge: true });
        }
      } else {
        // If the profile document doesn't exist for some reason, the signup logic will handle creation.
        // We can add a one-time promotion here as well for robustness.
        if (user.email?.toLowerCase() === 'hana.y2on@gmail.com') {
             setDocumentNonBlocking(userDocRef, { role: 'Fondateur' }, { merge: true });
        }
      }

      toast({
        title: 'Connexion réussie',
        description: 'Vous êtes maintenant connecté.',
      });
      router.push('/profile');
    } catch (error: any) {
      console.error('Login error:', error);
      let description = 'Une erreur est survenue.';
      if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        description = 'Email ou mot de passe incorrect.';
      }
      toast({
        title: 'Erreur de connexion',
        description: description,
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!resetEmail) {
      toast({
        title: 'Email requis',
        description: 'Veuillez entrer votre adresse e-mail.',
        variant: 'destructive',
      });
      return;
    }
    setIsResetting(true);
    setResetEmailSent(false);
    try {
      await sendPasswordResetEmail(auth, resetEmail);
      setResetEmailSent(true);
    } catch (error: any) {
      console.error('Password reset error:', error);
      let description = 'Une erreur est survenue. Veuillez réessayer.';
      if (error.code === 'auth/user-not-found') {
        // For security, don't reveal if user exists. We'll show a generic success message.
        setResetEmailSent(true);
      } else {
         toast({
          title: 'Erreur',
          description: description,
          variant: 'destructive',
        });
      }
    } finally {
      setIsResetting(false);
    }
  };
  
  if (isUserLoading || authUser) {
      return (
        <div className="flex h-screen w-full items-center justify-center">
            <Loader2 className="h-8 w-8 animate-spin" />
        </div>
    );
  }

  return (
    <div className="container flex min-h-screen flex-col items-center justify-center py-12">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Se connecter</CardTitle>
          <CardDescription>
            Accédez à votre compte pour gérer votre profil et vos candidatures.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="nom@exemple.com"
                {...register('email')}
                disabled={isLoading}
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
            </div>
            <div className="space-y-2">
               <div className="flex items-center justify-between">
                <Label htmlFor="password">Mot de passe</Label>
                <Dialog>
                    <DialogTrigger asChild>
                         <Button variant="link" className="p-0 h-auto text-xs">
                            Mot de passe oublié ?
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Réinitialiser le mot de passe</DialogTitle>
                            <DialogDescription>
                                Entrez votre adresse e-mail pour recevoir un lien de réinitialisation.
                            </DialogDescription>
                        </DialogHeader>
                        {resetEmailSent ? (
                            <Alert variant="default" className="border-green-500 text-green-700">
                                <AlertTitle className="font-bold">Vérifiez votre boîte mail !</AlertTitle>
                                <AlertDescription>
                                Si un compte existe pour <strong>{resetEmail}</strong>, vous recevrez un e-mail avec les instructions pour réinitialiser votre mot de passe.
                                </AlertDescription>
                            </Alert>
                        ) : (
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="reset-email">Adresse e-mail</Label>
                                    <Input 
                                        id="reset-email"
                                        type="email"
                                        value={resetEmail}
                                        onChange={(e) => setResetEmail(e.target.value)}
                                        placeholder="nom@exemple.com"
                                        disabled={isResetting}
                                    />
                                </div>
                                 <Button onClick={handlePasswordReset} disabled={isResetting} className="w-full">
                                    {isResetting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    Envoyer le lien
                                </Button>
                            </div>
                        )}
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button variant="outline">Fermer</Button>
                            </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
              </div>
              <Input
                id="password"
                type="password"
                {...register('password')}
                disabled={isLoading}
              />
              {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Se connecter
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Vous n'avez pas de compte ?{' '}
            <Link href="/signup" className="underline">
              S'inscrire
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}