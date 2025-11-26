
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useMemo } from 'react';
import { useParams, notFound } from 'next/navigation';
import { shopData } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { ShopItem, ShopSubCategory } from '@/lib/types';
import { ArrowLeft, Info, Search } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ShopItemCard } from '@/components/shop/shop-item-card';

export default function ShopCategoryPage() {
  const params = useParams<{ category: string }>();
  const [searchTerm, setSearchTerm] = useState('');
  const category = shopData.find(cat => cat.id === params.category);

  if (!category) {
    notFound();
  }
  
  const filteredItems = (items: ShopItem[]) => {
    if (!searchTerm) {
      return items;
    }
    return items.filter(item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };


  const categoryImage = PlaceHolderImages.find(img => img.id === category.imageId);
  const showVideoBackground = ['vehicules', 'immobilier', 'vips', 'avantages'].includes(category.id);

  const defaultTab = category.subCategories[0]?.id || '';

  return (
    <div className="flex-1 flex flex-col">
       <div className="relative w-full h-48 md:h-64 overflow-hidden">
        {showVideoBackground ? (
             <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <iframe
                    className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2"
                    style={{ minWidth: '177.77vh', minHeight: '100vw' }}
                    src="https://www.youtube.com/embed/Ob-TuMuKJvQ?autoplay=1&mute=1&loop=1&playlist=Ob-TuMuKJvQ&controls=0&showinfo=0&autohide=1&modestbranding=1"
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                ></iframe>
            </div>
        ) : categoryImage && (
             <Image
                src={categoryImage.imageUrl}
                alt={category.title}
                fill
                className="object-cover"
                data-ai-hint={categoryImage.imageHint}
            />
        )}
         <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            {category.title}
          </h1>
        </div>
      </div>
      <div className="container mx-auto py-12 px-4">
        <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Button asChild variant="outline">
                <Link href="/shop">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Retour à la boutique
                </Link>
            </Button>
            <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Rechercher un article..."
                    className="pl-10 h-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        {category.id === 'vehicules' && (
            <Alert className="mb-12 border-blue-500/50 bg-blue-950/80 text-white">
              <Info className="h-5 w-5 !text-blue-400" />
              <AlertTitle className="font-semibold text-lg text-white">Informations importantes sur les véhicules</AlertTitle>
              <AlertDescription className="text-blue-100/90 mt-2 space-y-2">
                <ul className="list-disc pl-5">
                    <li>Tous les véhicules du serveur (importés ou non) sont bloqués à une vitesse maximale de <strong>210 km/h</strong>.</li>
                    <li>Vous disposez d'un délai de <strong>14 jours</strong> après l'achat pour demander un remboursement pour un véhicule.</li>
                </ul>
              </AlertDescription>
            </Alert>
        )}

        <Tabs defaultValue={defaultTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 mb-8">
                 {category.subCategories.map(sub => (
                    <TabsTrigger key={sub.id} value={sub.id}>{sub.title}</TabsTrigger>
                 ))}
            </TabsList>
            {category.subCategories.map(sub => {
                const itemsToShow = filteredItems(sub.items);
                return (
                     <TabsContent key={sub.id} value={sub.id}>
                        {itemsToShow.length > 0 ? (
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {itemsToShow.map(item => (
                                    <ShopItemCard key={item.id} item={item} />
                                ))}
                            </div>
                        ) : (
                             <div className="text-center text-muted-foreground mt-16 py-16 border-2 border-dashed rounded-lg">
                                <h3 className="text-xl font-semibold">Aucun résultat trouvé</h3>
                                <p>Aucun article ne correspond à votre recherche "{searchTerm}" dans cette catégorie.</p>
                            </div>
                        )}
                    </TabsContent>
                )
            })}
        </Tabs>

      </div>
    </div>
  );
}
