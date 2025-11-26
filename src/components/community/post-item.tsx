'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { CommunityPost } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Badge } from '../ui/badge';

interface PostItemProps {
  post: CommunityPost;
}

export function PostItem({ post }: PostItemProps) {
  const [votes, setVotes] = useState(post.votes);
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);

  const authorAvatar = PlaceHolderImages.find((img) => img.id === post.avatarId);

  const handleVote = (type: 'up' | 'down') => {
    if (voted === type) {
      // un-vote
      setVoted(null);
      setVotes(post.votes);
    } else {
      setVoted(type);
      setVotes(type === 'up' ? post.votes + 1 : post.votes -1);
    }
  }

  return (
    <Card className="shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <Avatar>
            {authorAvatar && <AvatarImage src={authorAvatar.imageUrl} alt={post.author} data-ai-hint={authorAvatar.imageHint} />}
            <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className='flex-1'>
            <CardTitle className="text-xl">{post.title}</CardTitle>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Publié par {post.author}</span>
              {post.role && (
                 <Badge variant={post.role === 'user' ? 'outline' : 'secondary'} className='capitalize text-xs'>{post.role}</Badge>
              )}
              <span>&bull; {post.timestamp}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-foreground/90 whitespace-pre-wrap">{post.content}</p>
      </CardContent>
      <CardFooter className="flex items-center gap-2">
        <Button variant={voted === 'up' ? 'default' : 'ghost'} size="sm" onClick={() => handleVote('up')}>
          <ArrowUp className="h-4 w-4" />
        </Button>
        <span className="font-bold w-6 text-center">{votes}</span>
        <Button variant={voted === 'down' ? 'destructive' : 'ghost'} size="sm" onClick={() => handleVote('down')}>
          <ArrowDown className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}
