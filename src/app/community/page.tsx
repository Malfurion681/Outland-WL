'use client';

import { useState } from 'react';
import { communityPosts as initialPosts } from "@/lib/mock-data";
import { PostItem } from "@/components/community/post-item";
import { CreatePostForm } from "@/components/community/create-post-form";
import type { CommunityPost } from "@/lib/types";

export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>(initialPosts);

  const handlePostCreated = (newPost: CommunityPost) => {
    setPosts(prevPosts => [newPost, ...prevPosts]);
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
               Avis sur le Serveur
             </h1>
           </div>
         </div>
      <div className="container mx-auto max-w-4xl py-12 px-4">
        <p className="text-center text-lg text-muted-foreground mb-8">
            Votre avis nous est précieux. Partagez votre expérience, vos suggestions et vos impressions pour nous aider à améliorer Outland.
        </p>
        <div className="flex justify-end mb-8">
            <CreatePostForm onPostCreated={handlePostCreated} />
        </div>
        <div className="space-y-6">
            {posts.map((post) => (
                <PostItem key={post.id} post={post} />
            ))}
        </div>
      </div>
    </div>
  );
}
