'use client';
import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { askRulesBot } from '@/ai/flows/ask-rules-bot';
import { Loader2, Bot, User, Send, MessageCircle, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export function ChatWidget() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  
  const botAvatar = PlaceHolderImages.find((img) => img.id === 'avatar-bot');

  useEffect(() => {
    if (scrollAreaRef.current) {
        const scrollContainer = scrollAreaRef.current.querySelector('div:first-child');
        if (scrollContainer) {
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
        }
    }
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { sender: 'user', text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await askRulesBot({ question: input });
      const botMessage: Message = { sender: 'bot', text: result.answer };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Erreur du bot:', error);
      const errorMessage: Message = {
        sender: 'bot',
        text: "Désolé, je rencontre une difficulté pour répondre. Veuillez réessayer.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Button 
        variant="outline" 
        className={cn(
            "fixed bottom-6 right-6 h-16 w-16 rounded-full p-4 shadow-lg transition-all duration-300 ease-in-out transform",
            "hover:scale-110 hover:shadow-primary/30",
            isOpen ? "opacity-0 scale-90" : "opacity-100 scale-100"
        )}
        onClick={() => setIsOpen(true)}
      >
        <Bot className="h-8 w-8" />
      </Button>

      <div 
        className={cn(
            "fixed bottom-6 right-6 w-96 h-[70vh] z-50 transition-all duration-300 ease-in-out",
            isOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        )}
      >
        <Card className="w-full h-full flex flex-col shadow-2xl rounded-xl border-border/50">
             <CardHeader className='relative'>
                <div className="flex items-center gap-4">
                    <Avatar className='h-12 w-12 border-2 border-primary'>
                        {botAvatar && <AvatarImage src={botAvatar.imageUrl} alt="Outland IA" data-ai-hint={botAvatar.imageHint} />}
                        <AvatarFallback><Bot /></AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-2xl">Outland IA</CardTitle>
                        <CardDescription>Posez une question sur le règlement.</CardDescription>
                    </div>
                </div>
                 <Button variant="ghost" size="icon" className='absolute top-4 right-4 h-7 w-7' onClick={() => setIsOpen(false)}>
                    <X className='h-4 w-4'/>
                 </Button>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden p-4">
                <ScrollArea ref={scrollAreaRef} className="flex-1 space-y-4 pr-2">
                <div className="space-y-4">
                    {messages.length === 0 && (
                        <div className="text-center text-sm text-muted-foreground py-8">
                            <MessageCircle className="mx-auto h-8 w-8 mb-2" />
                            <p className="font-medium">Bonjour, je suis le bot IA d'Outland.</p>
                            <p>Que puis-je faire pour vous ?</p>
                        </div>
                    )}
                    {messages.map((message, index) => (
                    <div key={index} className={`flex items-start gap-3 ${message.sender === 'user' ? 'justify-end' : ''}`}>
                        {message.sender === 'bot' && (
                        <Avatar className='h-8 w-8'>
                             {botAvatar && <AvatarImage src={botAvatar.imageUrl} alt="Outland IA" data-ai-hint={botAvatar.imageHint} />}
                            <AvatarFallback><Bot /></AvatarFallback>
                        </Avatar>
                        )}
                        <div className={`rounded-lg p-3 max-w-sm ${message.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                        </div>
                         {message.sender === 'user' && (
                        <Avatar className='h-8 w-8'>
                            <AvatarFallback><User /></AvatarFallback>
                        </Avatar>
                        )}
                    </div>
                    ))}
                    {isLoading && (
                    <div className="flex items-start gap-3">
                        <Avatar className='h-8 w-8'>
                             {botAvatar && <AvatarImage src={botAvatar.imageUrl} alt="Outland IA" data-ai-hint={botAvatar.imageHint} />}
                            <AvatarFallback><Bot /></AvatarFallback>
                        </Avatar>
                        <div className="rounded-lg p-3 bg-muted flex items-center">
                            <Loader2 className="h-5 w-5 animate-spin" />
                        </div>
                    </div>
                    )}
                </div>
                </ScrollArea>
                <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-2">
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Posez une question..."
                    disabled={isLoading}
                    className="flex-1"
                />
                <Button type="submit" disabled={isLoading || !input.trim()} size="icon">
                    <Send className="h-4 w-4" />
                </Button>
                </form>
            </CardContent>
        </Card>
      </div>
    </>
  );
}
