
'use client';

import Image from "next/image";
import { useEffect, useState, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { collection, query, orderBy, serverTimestamp, addDoc } from 'firebase/firestore';
import { useUser, useFirestore, useCollection, useMemoFirebase, useDoc, addDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import type { UpdatePost, UserProfile, UpdateCategory, UserRole } from '@/lib/types';
import { ADMIN_ROLES } from '@/lib/types';


import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Bell, FileText, Loader2, PlusCircle, Send, Trash2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { doc } from 'firebase/firestore';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const SEEN_UPDATES_KEY = 'seenUpdateIds';

const updateSchema = z.object({
  title: z.string().min(5, { message: "Le titre doit contenir au moins 5 caractères." }),
  content: z.string().min(20, { message: "Le contenu doit contenir au moins 20 caractères." }),
  category: z.enum(["server-updates", "rules-updates"], {
    required_error: "Vous devez sélectionner une catégorie.",
  }),
});

type UpdateFormValues = z.infer<typeof updateSchema>;


function CreateUpdateForm() {
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const userDocRef = useMemoFirebase(
      () => (user ? doc(firestore, 'users', user.uid, 'profile', user.uid) : null),
      [user, firestore]
    );
    const { data: userProfile } = useDoc<UserProfile>(userDocRef);

    const form = useForm<UpdateFormValues>({
        resolver: zodResolver(updateSchema),
        defaultValues: { title: '', content: '' },
    });
    
    const canPost = userProfile?.permissions?.canPostAnnouncements || (userProfile?.role && ADMIN_ROLES.includes(userProfile.role));

    if (!canPost) {
        return null;
    }

    const onSubmit = async (data: UpdateFormValues) => {
        if (!user || !userProfile) {
            toast({ title: 'Erreur', description: 'Vous devez être connecté et autorisé pour publier.', variant: 'destructive' });
            return;
        }

        const updatesCollectionRef = collection(firestore, 'updates');
        addDocumentNonBlocking(updatesCollectionRef, {
            ...data,
            authorId: user.uid,
            authorName: userProfile.username || 'Staff',
            createdAt: serverTimestamp(),
        });

        toast({ title: 'Mise à jour publiée !' });
        form.reset();
        setIsDialogOpen(false);
    };
    

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Button className="mb-8">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Nouvelle Annonce
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Créer une nouvelle mise à jour</DialogTitle>
                    <DialogDescription>
                        Cette annonce sera visible par tous les utilisateurs.
                    </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="title"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Titre</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Titre de la mise à jour" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Catégorie</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Sélectionnez une catégorie" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                    <SelectItem value="server-updates">Mise à jour du serveur</SelectItem>
                                    <SelectItem value="rules-updates">Mise à jour du règlement</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="content"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contenu</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Détails de la mise à jour..." rows={10} {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <DialogFooter>
                            <Button type="button" variant="secondary" onClick={() => setIsDialogOpen(false)}>Annuler</Button>
                            <Button type="submit" disabled={form.formState.isSubmitting}>
                                {form.formState.isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4"/>}
                                Publier
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}

function UpdatePostCard({ post, canDelete }: { post: UpdatePost, canDelete: boolean }) {
    const firestore = useFirestore();
    const { toast } = useToast();

    const handleDelete = () => {
        const postRef = doc(firestore, 'updates', post.id);
        deleteDocumentNonBlocking(postRef);
        toast({
            title: "Annonce supprimée",
            description: `L'annonce "${post.title}" a été supprimée.`
        });
    };

    return (
        <Card className="shadow-md">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle>{post.title}</CardTitle>
                        <CardDescription>
                            Publié par {post.authorName} le {post.createdAt?.toDate().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </CardDescription>
                    </div>
                    {canDelete && (
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive">
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Êtes-vous sûr de vouloir supprimer cette annonce ?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        Cette action est irréversible. L'annonce "{post.title}" sera définitivement supprimée.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                                    <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">Supprimer</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    )}
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-foreground/90 whitespace-pre-wrap">{post.content}</p>
            </CardContent>
        </Card>
    );
}

export default function UpdatesPage() {
  const { user } = useUser();
  const firestore = useFirestore();

  const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid, 'profile', user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile } = useDoc<UserProfile>(userDocRef);

  const updatesQuery = useMemoFirebase(
    () => query(collection(firestore, 'updates'), orderBy('createdAt', 'desc')),
    [firestore]
  );
  const { data: updates, isLoading } = useCollection<UpdatePost>(updatesQuery);

  const canManagePosts = userProfile?.permissions?.canPostAnnouncements || (userProfile?.role && ADMIN_ROLES.includes(userProfile.role));


  const categorizedUpdates = useMemo(() => {
    if (!updates) return [];
    
    const categories: UpdateCategory[] = [
      { id: 'server-updates', title: 'Mises à jour du serveur', posts: [] },
      { id: 'rules-updates', title: 'Mises à jour du règlement', posts: [] }
    ];

    updates.forEach(post => {
      const category = categories.find(c => c.id === post.category);
      if (category) {
        category.posts.push(post);
      }
    });

    return categories.filter(c => c.posts.length > 0);
  }, [updates]);


  // Mark all updates as seen when the user visits this page
  useEffect(() => {
    if (updates) {
        const allUpdateIds = updates.map(post => post.id);
        localStorage.setItem(SEEN_UPDATES_KEY, JSON.stringify(allUpdateIds));
        // Dispatch custom event to notify other components (like header)
        window.dispatchEvent(new Event('updates-seen'));
    }
  }, [updates]);

  return (
    <div className="flex-1 flex flex-col">
        <div className="relative w-full h-48 md:h-64 overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
             <iframe
                className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2"
                style={{ minWidth: '177.77vh', minHeight: '100vw' }} // Maintain 16:9 ratio
                src="https://www.youtube.com/embed/Ob-TuMuKJvQ?autoplay=1&mute=1&loop=1&playlist=Ob-TuMuKJvQ&controls=0&showinfo=0&autohide=1&modestbranding=1"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
            ></iframe>
         </div>
           <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
             <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
               Mises à jour
             </h1>
           </div>
         </div>
      <div className="container mx-auto max-w-4xl py-12 px-4">
        <p className="text-center text-lg text-muted-foreground mb-8">
            Retrouvez ici les dernières annonces et modifications concernant le serveur et son règlement.
        </p>

        <CreateUpdateForm />

        {isLoading && (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-12 w-12 animate-spin text-primary"/>
            </div>
        )}

        {!isLoading && categorizedUpdates.length === 0 && (
             <div className="text-center py-16 border-2 border-dashed rounded-lg">
                <h3 className="text-xl font-semibold">Aucune mise à jour pour le moment.</h3>
                <p className="text-muted-foreground mt-2">Revenez plus tard pour les dernières nouvelles.</p>
            </div>
        )}
        
        <div className="space-y-8">
            {categorizedUpdates.map((category) => (
                <div key={category.id}>
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
                        {category.id === 'server-updates' ? <Bell className="h-6 w-6 text-primary" /> : <FileText className="h-6 w-6 text-primary" />}
                        {category.title}
                    </h2>
                    <div className="space-y-4">
                        {category.posts.map((post) => (
                            <UpdatePostCard key={post.id} post={post} canDelete={!!canManagePosts} />
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
