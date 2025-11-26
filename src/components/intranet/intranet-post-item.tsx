
'use client';

import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, MessageSquare } from 'lucide-react';
import type { IntranetPost } from '@/lib/types';
import { useUser, useFirestore } from '@/firebase';
import { doc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { ROLE_DISPLAY_NAMES } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Separator } from '../ui/separator';

interface IntranetPostItemProps {
  post: IntranetPost;
}

export function IntranetPostItem({ post }: IntranetPostItemProps) {
    const { user } = useUser();
    const firestore = useFirestore();

    const hasLiked = user ? post.likes.includes(user.uid) : false;

    const handleLike = async () => {
        if (!user) return;
        const postRef = doc(firestore, 'intranet-posts', post.id);
        if (hasLiked) {
            await updateDoc(postRef, {
                likes: arrayRemove(user.uid)
            });
        } else {
            await updateDoc(postRef, {
                likes: arrayUnion(user.uid)
            });
        }
    };
    
    const formattedDate = post.createdAt?.toDate ? formatDistanceToNow(post.createdAt.toDate(), { addSuffix: true, locale: fr }) : 'à l\'instant';

    return (
        <Card>
            <CardHeader className="flex-row items-start gap-4 p-4">
                 <Avatar className="h-10 w-10">
                    <AvatarImage src={post.authorAvatarUrl} alt={post.authorName} />
                    <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <p className="font-bold">{post.authorName}</p>
                         {post.authorRole && (
                            <Badge variant={post.authorRole === 'user' ? 'outline' : 'secondary'} className="capitalize text-xs">
                                {ROLE_DISPLAY_NAMES[post.authorRole] || post.authorRole}
                            </Badge>
                        )}
                    </div>
                    <p className="text-xs text-muted-foreground">{formattedDate}</p>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                {post.content && <p className="text-sm whitespace-pre-wrap mb-4">{post.content}</p>}
                
                {post.imageUrl && (
                    <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image 
                            src={post.imageUrl} 
                            alt={`Publication de ${post.authorName}`}
                            fill
                            className="object-cover"
                        />
                    </div>
                )}
                {post.videoUrl && (
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-black">
                        <video 
                            src={post.videoUrl} 
                            controls
                            className="w-full h-full object-contain"
                        />
                    </div>
                )}
            </CardContent>
            <Separator />
            <CardFooter className="p-2">
                <div className="flex w-full">
                    <Button variant="ghost" className="flex-1" onClick={handleLike} disabled={!user}>
                        <Heart className={cn("mr-2 h-5 w-5", hasLiked && "fill-red-500 text-red-500")} />
                        J'aime ({post.likes.length})
                    </Button>
                     <Button variant="ghost" className="flex-1">
                        <MessageSquare className="mr-2 h-5 w-5" />
                        Commenter ({post.commentCount})
                    </Button>
                </div>
            </CardFooter>
        </Card>
    );
}
