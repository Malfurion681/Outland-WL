'use client';

import Image from 'next/image';
import { useState } from 'react';
import { musicCategories as initialCategories } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { MusicTrack, MusicCategory, Comment } from '@/lib/types';
import { Heart, MessageSquare, Play, Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { CommentThread } from '@/components/community/comment-thread';
import { useMusicPlayer } from '@/context/MusicPlayerContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

function TrackCard({ track, onPlay }: { track: MusicTrack, onPlay: (track: MusicTrack) => void }) {
  const [likes, setLikes] = useState(track.likes);
  const [comments, setComments] = useState(track.comments);
  const { toast } = useToast();

  const handleLike = () => {
    setLikes(prev => prev + 1);
    toast({ title: 'Vous avez aimé !' });
  };
  
  const handleAddComment = (newComment: Comment) => {
    setComments(prev => [newComment, ...prev]);
  };

  const coverImage = PlaceHolderImages.find(img => img.id === track.coverArtId);

  return (
    <Card className="overflow-hidden shadow-md hover:shadow-primary/20 transition-shadow duration-300 flex flex-col">
      <CardHeader className="p-0 relative">
        <Image
          src={coverImage?.imageUrl || 'https://picsum.photos/seed/music-cover/400/400'}
          alt={`Cover for ${track.title}`}
          width={400}
          height={400}
          className="w-full h-auto object-cover"
          data-ai-hint={coverImage?.imageHint || 'music album cover'}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-4 text-white">
          <CardTitle className="text-lg font-bold">{track.title}</CardTitle>
          <p className="text-sm text-muted-foreground">{track.artist}</p>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col justify-between">
        <div className="flex justify-between items-center">
            <Button size="icon" onClick={() => onPlay(track)}>
                <Play className="h-5 w-5"/>
            </Button>
            <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    <span>{likes}</span>
                </div>
                 <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="flex items-center gap-1">
                             <MessageSquare className="h-4 w-4" />
                            <span>{comments.length}</span>
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-xl">
                         <DialogHeader>
                            <DialogTitle>Commentaires pour {track.title}</DialogTitle>
                         </DialogHeader>
                         <div className='max-h-[60vh] overflow-y-auto pr-4'>
                            <CommentThread comments={comments} onCommentSubmit={handleAddComment} />
                         </div>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function MusicPage() {
  const [categories] = useState<MusicCategory[]>(initialCategories);
  const { playTrack, setPlaylist } = useMusicPlayer();
  const { toast } = useToast();
  
  const handlePlayTrack = (track: MusicTrack) => {
    // Flatten all tracks from all categories into a single playlist
    const fullPlaylist = categories.flatMap(cat => cat.tracks);
    setPlaylist(fullPlaylist);
    playTrack(track.id);
    toast({ title: `Lecture en cours`, description: `${track.title} - ${track.artist}` });
  };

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
               Espace Musical
             </h1>
           </div>
         </div>
      <div className="container mx-auto py-12 px-4">
        {categories.map(category => (
          <section key={category.id} className="mb-12">
            <h2 className="text-3xl font-bold mb-6">{category.title}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {category.tracks.map(track => (
                <TrackCard key={track.id} track={track} onPlay={handlePlayTrack} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
