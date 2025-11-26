
'use client';

import { useState } from 'react';
import { useUser } from '@/firebase';
import type { Comment } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, MessageSquare, CornerUpLeft } from 'lucide-react';
import { Badge } from '../ui/badge';

interface CommentItemProps {
  comment: Comment;
  onReply: (reply: Comment) => void;
}

function CommentItem({ comment, onReply }: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false);
  const authorAvatar = PlaceHolderImages.find((img) => img.id === comment.avatarId);
  
  return (
    <div className="flex gap-3">
      <Avatar className="h-8 w-8">
        {authorAvatar && <AvatarImage src={authorAvatar.imageUrl} alt={comment.author} data-ai-hint={authorAvatar.imageHint} />}
        <AvatarFallback>{comment.author.charAt(0)}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <div className="bg-muted p-3 rounded-lg">
          <div className="flex items-baseline gap-2">
            <p className="font-semibold text-sm">{comment.author}</p>
            {comment.role && (
                <Badge variant={comment.role === 'user' ? 'outline' : 'secondary'} className='capitalize text-xs'>{comment.role}</Badge>
            )}
            <p className="text-xs text-muted-foreground">{comment.timestamp}</p>
          </div>
          <p className="text-sm text-foreground/90 whitespace-pre-wrap">{comment.content}</p>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <Button variant="ghost" size="xs" onClick={() => setShowReplyForm(!showReplyForm)}>
            <CornerUpLeft className="h-3 w-3 mr-1" /> Répondre
          </Button>
        </div>
        {showReplyForm && (
            <div className="mt-2">
                <CommentForm
                    onSubmit={(newReply) => {
                        onReply(newReply);
                        setShowReplyForm(false);
                    }}
                    placeholder="Écrivez votre réponse..."
                    buttonText="Répondre"
                />
            </div>
        )}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-3 space-y-3 pl-4 border-l-2">
            {comment.replies.map(reply => (
              <CommentItem key={reply.id} comment={reply} onReply={(newReply) => onReply(newReply)} /> // Recursive call, but should be fine for now
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


interface CommentFormProps {
    onSubmit: (newComment: Comment) => void;
    placeholder?: string;
    buttonText?: string;
}

function CommentForm({ onSubmit, placeholder, buttonText }: CommentFormProps) {
  const [commentContent, setCommentContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useUser();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({ title: "Erreur", description: "Vous devez être connecté pour commenter.", variant: "destructive" });
      return;
    }
    if (!commentContent.trim()) {
      return;
    }
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call

    const newComment: Comment = {
      id: Date.now(),
      author: user.displayName || 'Anonyme',
      avatarId: 'avatar-1', // Should come from user profile
      timestamp: 'À l\'instant',
      content: commentContent,
      replies: [],
      role: 'user', // Default role for new comments
    };
    
    onSubmit(newComment);
    setCommentContent('');
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-end gap-2">
      <Textarea
        placeholder={placeholder || "Ajoutez un commentaire..."}
        value={commentContent}
        onChange={(e) => setCommentContent(e.target.value)}
        rows={2}
        className="w-full"
      />
      <Button type="submit" size="sm" disabled={isSubmitting || !commentContent.trim()}>
        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        {buttonText || "Commenter"}
      </Button>
    </form>
  );
}


interface CommentThreadProps {
  comments: Comment[];
  onCommentSubmit: (newComment: Comment) => void;
}

export function CommentThread({ comments, onCommentSubmit }: CommentThreadProps) {
  const [allComments, setAllComments] = useState(comments);

  const handleAddComment = (newComment: Comment) => {
    setAllComments([newComment, ...allComments]);
    onCommentSubmit(newComment);
  };

  const handleAddReply = (commentId: number, reply: Comment) => {
    const addReplyToComment = (comments: Comment[]): Comment[] => {
        return comments.map(c => {
            if (c.id === commentId) {
                return { ...c, replies: [ ...(c.replies || []), reply ] };
            }
            if (c.replies) {
                return { ...c, replies: addReplyToComment(c.replies) };
            }
            return c;
        });
    };
    setAllComments(addReplyToComment(allComments));
  };


  return (
    <div className="w-full space-y-4 pt-2">
       <CommentForm onSubmit={handleAddComment} />
       <div className="space-y-4">
        {allComments.map(comment => (
            <CommentItem 
              key={comment.id} 
              comment={comment}
              onReply={(reply) => handleAddReply(comment.id, reply)}
            />
        ))}
       </div>
    </div>
  );
}
