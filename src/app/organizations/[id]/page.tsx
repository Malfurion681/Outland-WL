

'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { organizations, organizationPosts as initialPosts } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import type { Organization, OrganizationPost, Comment, UserProfile } from '@/lib/types';
import { Heart, Image as ImageIcon, Loader2, MessageSquare, Send, X, ExternalLink } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { CommentThread } from '@/components/community/comment-thread';
import { Badge } from '@/components/ui/badge';
import { doc } from 'firebase/firestore';


export default function OrganizationDetailPage() {
  const params = useParams<{ id: string }>();
  const [org, setOrg] = useState<Organization | null>(null);
  const [posts, setPosts] = useState<OrganizationPost[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

   const userDocRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid, 'profile', user.uid) : null),
    [user, firestore]
  );
  const { data: userProfile } = useDoc<UserProfile>(userDocRef);

  useEffect(() => {
    if (params.id) {
      const orgId = parseInt(params.id, 10);
      const foundOrg = organizations.find((o) => o.id === orgId);
      if (foundOrg) {
        setOrg(foundOrg);
        const orgPosts = initialPosts.filter((p) => p.orgId === orgId).sort((a,b) => b.id - a.id);
        setPosts(orgPosts);
      } else {
        notFound();
      }
    }
  }, [params.id]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setNewPostImage(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleCreatePost = async () => {
    if (!user || !userProfile) {
        toast({ title: "Erreur", description: "Vous devez être connecté.", variant: "destructive" });
        return;
    }
    if (!newPostContent.trim()) {
        toast({ title: "Erreur", description: "Le contenu ne peut pas être vide.", variant: "destructive" });
        return;
    }
    setIsPosting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newPost: OrganizationPost = {
        id: Date.now(),
        orgId: org!.id,
        author: user.displayName || 'Anonyme',
        avatarId: 'avatar-1', // Should come from user profile
        timestamp: 'À l\'instant',
        content: newPostContent,
        imageUrl: newPostImage || undefined,
        imageHint: newPostImage ? 'user uploaded' : undefined,
        likes: 0,
        comments: [],
        role: userProfile.role || 'user',
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setNewPostImage(null);
    setIsPosting(false);
    toast({ title: "Publication ajoutée !", description: "Votre actualité a été publiée." });
  };
  
  const handleLike = (postId: number) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, likes: p.likes + 1 } : p));
  };

  const handleAddComment = (postId: number, newComment: Comment) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, comments: [newComment, ...p.comments] } : p));
  }


  if (!org) {
    return (
        <div className="container flex-1 flex items-center justify-center">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }
  
  const logo = PlaceHolderImages.find(img => img.id === org.logoId);

  return (
    <div className="flex-1 flex flex-col">
        <div className="relative w-full h-48 md:h-64">
            <Image
                src={logo?.imageUrl || "https://picsum.photos/seed/org-detail-banner/1200/400"}
                alt={`${org.name} Banner`}
                fill
                className="object-cover"
                data-ai-hint={logo?.imageHint || 'organization banner'}
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute inset-0 container mx-auto flex flex-col md:flex-row justify-between items-end p-8 text-white">
                <div className="flex items-center gap-6">
                    {logo && (
                        <Image src={logo.imageUrl} alt={`${org.name} logo`} width={128} height={128} className="rounded-lg border-4 border-background hidden md:block" data-ai-hint={logo.imageHint} />
                    )}
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{org.name}</h1>
                        <p className="text-lg text-muted-foreground mt-2">{org.description}</p>
                    </div>
                </div>
                 {org.discordUrl && (
                    <Button asChild size="lg" className="mt-4 md:mt-0">
                        <Link href={org.discordUrl} target="_blank" rel="noopener noreferrer">
                            Rejoindre le Discord <ExternalLink className="ml-2" />
                        </Link>
                    </Button>
                )}
            </div>
        </div>

        <div className="container mx-auto max-w-3xl py-12 px-4">
            <div className="space-y-8">
                {/* Create Post Form */}
                {user && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Créer une publication</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Textarea 
                                placeholder={`Quoi de neuf, ${org.name} ?`}
                                value={newPostContent}
                                onChange={(e) => setNewPostContent(e.target.value)}
                                rows={4}
                            />
                            {newPostImage && (
                                <div className="relative">
                                    <Image src={newPostImage} alt="Aperçu de l'image" width={800} height={400} className="rounded-lg w-full h-auto object-cover" />
                                    <Button variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={() => setNewPostImage(null)}>
                                        <X className="h-4 w-4" />
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                        <CardFooter className="flex justify-between">
                             <label htmlFor="image-upload" className="cursor-pointer">
                                <Button variant="ghost" asChild>
                                    <div>
                                        <ImageIcon className="mr-2 h-5 w-5" />
                                        <span>Photo</span>
                                        <Input id="image-upload" type="file" className="sr-only" accept="image/*" onChange={handleImageSelect}/>
                                    </div>
                                </Button>
                            </label>
                            <Button onClick={handleCreatePost} disabled={isPosting}>
                                {isPosting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Publier
                            </Button>
                        </CardFooter>
                    </Card>
                )}

                {/* Posts Feed */}
                {posts.map(post => {
                    const postAuthorAvatar = PlaceHolderImages.find(img => img.id === post.avatarId);
                    return (
                        <Card key={post.id} className="overflow-hidden">
                            <CardHeader className="flex-row items-start gap-4 p-4">
                                <Avatar>
                                    {postAuthorAvatar && <AvatarImage src={postAuthorAvatar.imageUrl} alt={post.author} data-ai-hint={postAuthorAvatar.imageHint} />}
                                    <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <div className="flex items-center flex-wrap gap-2">
                                        <p className="font-semibold">{post.author}</p>
                                        {post.role && (
                                            <Badge variant={post.role === 'user' ? 'outline' : 'secondary'} className="capitalize text-xs">{post.role}</Badge>
                                        )}
                                        <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                                    </div>
                                    <p className="text-sm text-foreground/90 whitespace-pre-wrap mt-1">{post.content}</p>
                                </div>
                            </CardHeader>
                            {post.imageUrl && (
                                <CardContent className="p-0">
                                    <Image src={post.imageUrl} alt="Image de la publication" width={800} height={400} className="w-full h-auto object-cover" data-ai-hint={post.imageHint || ''} />
                                </CardContent>
                            )}
                            <CardFooter className="p-2 border-t flex-col items-start">
                                <div className='flex'>
                                    <Button variant="ghost" size="sm" className="flex items-center gap-2" onClick={() => handleLike(post.id)}>
                                        <Heart className="h-4 w-4" />
                                        <span>{post.likes}</span>
                                    </Button>
                                    <Button variant="ghost" size="sm" className="flex items-center gap-2">
                                        <MessageSquare className="h-4 w-4" />
                                        <span>{post.comments.length}</span>
                                    </Button>
                                </div>
                                <Separator className='my-2'/>
                                <CommentThread 
                                    comments={post.comments}
                                    onCommentSubmit={(newComment) => handleAddComment(post.id, newComment)}
                                />
                            </CardFooter>
                        </Card>
                    );
                })}
            </div>
        </div>
    </div>
  );
}
