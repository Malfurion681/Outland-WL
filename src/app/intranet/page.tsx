

'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useUser, useFirestore, useMemoFirebase, useDoc, useCollection } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, Image as ImageIcon, Video, Send, X, Plus, AlertCircle, UploadCloud } from 'lucide-react';
import type { UserProfile, IntranetPost } from '@/lib/types';
import { collection, query, orderBy, serverTimestamp, doc, addDoc } from 'firebase/firestore';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { IntranetPostItem } from '@/components/intranet/intranet-post-item';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { mockIntranetPosts } from '@/lib/mock-data';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Progress } from '@/components/ui/progress';

const MAX_IMAGE_SIZE_MB = 5;
const MAX_VIDEO_SIZE_MB = 20;
const MIN_IMAGE_WIDTH = 400;
const MIN_IMAGE_HEIGHT = 200;


function CreatePostForm() {
    const [content, setContent] = useState('');
    const [media, setMedia] = useState<{ type: 'image' | 'video', file: File, url: string } | null>(null);
    const [mediaError, setMediaError] = useState<string | null>(null);
    const [isPosting, setIsPosting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState<number | null>(null);
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const userDocRef = useMemoFirebase(
        () => (user ? doc(firestore, 'users', user.uid, 'profile', user.uid) : null),
        [user, firestore]
    );
    const { data: userProfile } = useDoc<UserProfile>(userDocRef);

    const handleMediaSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setMedia(null);
            setMediaError(null);

            const isImage = file.type.startsWith('image/');
            const isVideo = file.type.startsWith('video/');

            if (!isImage && !isVideo) {
                setMediaError("Type de fichier non supporté. Veuillez choisir une image ou une vidéo.");
                return;
            }

            if (isImage && file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
                 setMediaError(`L'image est trop volumineuse (max ${MAX_IMAGE_SIZE_MB} Mo).`);
                return;
            }

            if (isVideo && file.size > MAX_VIDEO_SIZE_MB * 1024 * 1024) {
                 setMediaError(`La vidéo est trop volumineuse (max ${MAX_VIDEO_SIZE_MB} Mo).`);
                return;
            }
            
            const mediaUrl = URL.createObjectURL(file);

            if (isImage) {
                const img = new window.Image();
                img.onload = () => {
                    if (img.width < MIN_IMAGE_WIDTH || img.height < MIN_IMAGE_HEIGHT) {
                        setMediaError(`L'image est trop petite. Les dimensions minimales sont ${MIN_IMAGE_WIDTH}x${MIN_IMAGE_HEIGHT}px.`);
                         URL.revokeObjectURL(mediaUrl); // Clean up memory
                    } else {
                        setMedia({ type: 'image', file, url: mediaUrl });
                    }
                };
                img.src = mediaUrl;
            } else {
                 setMedia({ type: 'video', file, url: mediaUrl });
            }
        }
    };
    
    const resetForm = () => {
        setContent('');
        if (media?.url) URL.revokeObjectURL(media.url);
        setMedia(null);
        setMediaError(null);
        setUploadProgress(null);
        setIsDialogOpen(false);
    };

    const handleCreatePost = async () => {
        if (!user || !userProfile) {
            toast({ title: "Erreur", description: "Vous devez être connecté pour publier.", variant: "destructive" });
            return;
        }
        if (!content.trim() && !media) {
            toast({ title: "Erreur", description: "La publication doit contenir du texte, une image ou une vidéo.", variant: "destructive" });
            return;
        }
        if(mediaError) {
             toast({ title: "Fichier invalide", description: "Veuillez corriger l'erreur avant de publier.", variant: "destructive" });
            return;
        }
        setIsPosting(true);
        setUploadProgress(media ? 0 : null);

        try {
             const newPostData: Omit<IntranetPost, 'id' | 'createdAt'> & { createdAt: any } = {
                authorId: user.uid,
                authorName: userProfile.username || user.displayName || 'Anonyme',
                authorAvatarUrl: userProfile.profileImageUrl || '',
                authorRole: userProfile.role,
                content: content,
                createdAt: serverTimestamp(),
                likes: [],
                commentCount: 0,
            };

            if (media) {
                const storage = getStorage();
                const mediaRef = ref(storage, `intranet-posts/${user.uid}-${Date.now()}-${media.file.name}`);
                const uploadTask = uploadBytesResumable(mediaRef, media.file);

                const downloadURL = await new Promise<string>((resolve, reject) => {
                     uploadTask.on('state_changed',
                        (snapshot) => {
                            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                            setUploadProgress(progress);
                        },
                        (error) => {
                            console.error("Upload error: ", error);
                            reject(error);
                        },
                        async () => {
                            const url = await getDownloadURL(uploadTask.snapshot.ref);
                            resolve(url);
                        }
                    );
                });

                if (media.type === 'image') {
                    newPostData.imageUrl = downloadURL;
                } else {
                    newPostData.videoUrl = downloadURL;
                }
            }

            const postsCollectionRef = collection(firestore, 'intranet-posts');
            await addDoc(postsCollectionRef, newPostData);
            
            toast({ title: "Publication ajoutée !", description: "Votre publication est en ligne." });
            resetForm();

        } catch (error) {
            console.error("Error creating post: ", error);
            toast({ title: "Erreur", description: "Impossible de créer la publication. Vérifiez votre connexion et réessayez.", variant: "destructive" });
        } finally {
            setIsPosting(false);
            setUploadProgress(null);
        }
    };

    if (!user) return null;

    return (
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
                <Card className="mb-6 cursor-pointer hover:bg-muted/50 transition-colors">
                    <div className="flex-row items-center gap-4 p-4 flex">
                        <Avatar>
                            <AvatarImage src={userProfile?.profileImageUrl} />
                            <AvatarFallback>{userProfile?.firstName?.charAt(0)}{userProfile?.lastName?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 text-muted-foreground">
                            Quoi de neuf, {userProfile?.username || ''} ?
                        </div>
                        <Button>
                           <Plus className="mr-2 h-4 w-4" /> Publier
                        </Button>
                    </div>
                </Card>
            </DialogTrigger>
            <DialogContent>
                 <DialogHeader>
                    <DialogTitle>Créer une publication</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col gap-4">
                     <div className="flex items-start gap-4">
                        <Avatar>
                            <AvatarImage src={userProfile?.profileImageUrl} />
                            <AvatarFallback>{userProfile?.firstName?.charAt(0)}{userProfile?.lastName?.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <Textarea
                            placeholder={`Quoi de neuf, ${userProfile?.username || ''} ?`}
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            rows={4}
                            className="flex-1 resize-none border-none focus-visible:ring-0 shadow-none"
                            disabled={isPosting}
                        />
                     </div>
                      {media && (
                        <div className="relative">
                            {media.type === 'image' ? (
                                 <Image src={media.url} alt="Aperçu de l'image" width={400} height={200} className="rounded-lg w-full h-auto object-cover" />
                            ) : (
                                <video src={media.url} controls className="rounded-lg w-full h-auto" />
                            )}
                           
                            {!isPosting && (
                                <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => { setMedia(null); setMediaError(null); }}>
                                    <X className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                    )}
                    {mediaError && (
                         <Alert variant="destructive">
                            <AlertCircle className="h-4 w-4" />
                            <AlertDescription>
                                {mediaError}
                            </AlertDescription>
                        </Alert>
                    )}

                    {isPosting && uploadProgress !== null && (
                        <div className="space-y-2">
                             <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <UploadCloud className="h-4 w-4 animate-pulse" />
                                <p>Téléversement en cours... {Math.round(uploadProgress)}%</p>
                            </div>
                            <Progress value={uploadProgress} />
                        </div>
                    )}
                </div>
                 <DialogFooter className="flex-col-reverse sm:flex-row sm:justify-between items-center mt-4">
                    <div className="flex gap-2">
                         <label htmlFor="media-upload" className={isPosting ? 'cursor-not-allowed' : 'cursor-pointer'}>
                            <Button variant="ghost" asChild disabled={isPosting}>
                                <div>
                                    <ImageIcon className="mr-2 h-5 w-5" />
                                    <span>Photo/Vidéo</span>
                                    <Input id="media-upload" type="file" className="sr-only" accept="image/*,video/*" onChange={handleMediaSelect} disabled={isPosting} />
                                </div>
                            </Button>
                        </label>
                    </div>
                    <Button onClick={handleCreatePost} disabled={isPosting || !!mediaError || (!content.trim() && !media)}>
                        {isPosting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                        {isPosting ? (uploadProgress !== null ? 'Téléversement...' : 'Publication...') : 'Publier'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}


export default function IntranetPage() {
    const firestore = useFirestore();

    const postsQuery = useMemoFirebase(
        () => query(collection(firestore, 'intranet-posts'), orderBy('createdAt', 'desc')),
        [firestore]
    );

    const { data: posts, isLoading } = useCollection<IntranetPost>(postsQuery);

    return (
        <div className="max-w-2xl mx-auto w-full space-y-6">
            <CreatePostForm />

            {isLoading && (
                <Card>
                    <CardContent className="p-12">
                        <div className="flex flex-col items-center justify-center pt-12">
                            <Loader2 className="h-12 w-12 animate-spin text-primary" />
                            <h3 className="mt-4 text-lg font-semibold text-muted-foreground">
                                Chargement du fil d'actualité...
                            </h3>
                        </div>
                    </CardContent>
                </Card>
            )}
            
            {!isLoading && posts && posts.length > 0 && posts.map(post => (
                <IntranetPostItem key={post.id} post={post} />
            ))}

             {!isLoading && (!posts || posts.length === 0) && (
                <>
                    <Card>
                        <CardContent className="p-8">
                            <div className="text-center">
                                <h3 className="text-2xl font-bold">Bienvenue sur l'Intranet</h3>
                                <p className="mt-2 text-lg text-muted-foreground">
                                    Soyez le premier à publier ! En attendant, voici quelques exemples :
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                    {mockIntranetPosts.map(post => (
                        <IntranetPostItem key={post.id} post={post} />
                    ))}
                </>
            )}
        </div>
    );
}
