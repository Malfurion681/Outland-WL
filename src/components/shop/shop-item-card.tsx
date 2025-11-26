
'use client';

import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import type { ShopItem } from '@/lib/types';
import { ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';

export function ShopItemCard({ item }: { item: ShopItem }) {
  const { toast } = useToast();
  const itemImage = PlaceHolderImages.find(img => img.id === item.imageId);

  const handlePurchase = () => {
    toast({
      title: 'Achat en cours...',
      description: `Veuillez vous rendre sur notre Discord pour finaliser l'achat de : ${item.name}`,
    });
  };

  return (
     <Dialog>
      <DialogTrigger asChild>
        <Card className="cursor-pointer overflow-hidden shadow-md hover:shadow-primary/20 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group">
          <CardHeader className="p-0">
            <div className="relative aspect-video">
                <Image
                    src={itemImage?.imageUrl || 'https://picsum.photos/seed/shop-item/400/200'}
                    alt={`Image pour ${item.name}`}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={itemImage?.imageHint || 'shop item'}
                />
            </div>
          </CardHeader>
          <CardContent className="p-4 flex-grow">
            <CardTitle className="text-lg">{item.name}</CardTitle>
            <CardDescription className="text-sm mt-1 h-10 overflow-hidden">{item.description}</CardDescription>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex justify-between items-baseline">
             <span className="text-xl font-bold text-primary">{item.price}</span>
            {item.priceEur && <Badge className="bg-orange-500 text-white hover:bg-orange-600">{item.priceEur}</Badge>}
          </CardFooter>
        </Card>
      </DialogTrigger>
      <DialogContent className="max-w-4xl p-0">
        <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative aspect-video md:aspect-auto">
                 <Image
                    src={itemImage?.imageUrl || 'https://picsum.photos/seed/shop-item-large/800/600'}
                    alt={`Image pour ${item.name}`}
                    fill
                    className="object-cover md:rounded-l-lg md:rounded-t-none rounded-t-lg"
                    data-ai-hint={itemImage?.imageHint || 'shop item'}
                />
            </div>
            <div className="p-8 flex flex-col">
                <DialogHeader>
                    <DialogTitle className="text-3xl">{item.name}</DialogTitle>
                    <DialogDescription className="text-base pt-2">
                        {item.description}
                    </DialogDescription>
                </DialogHeader>
                <div className="mt-6 flex-grow flex items-center justify-start gap-4">
                    <span className="text-4xl font-extrabold text-primary">{item.price}</span>
                    {item.priceEur && <Badge className="text-lg bg-orange-500 text-white hover:bg-orange-600">{item.priceEur}</Badge>}
                </div>
                <div className="mt-8">
                     <Button size="lg" className="w-full" onClick={handlePurchase}>
                        <ShoppingCart className="mr-2 h-5 w-5" />
                        Procéder à l'achat sur Discord
                    </Button>
                    <p className="text-xs text-muted-foreground mt-3 text-center">
                        Tous les achats sont finalisés via notre Discord pour garantir la sécurité et le suivi de vos transactions.
                    </p>
                </div>
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
