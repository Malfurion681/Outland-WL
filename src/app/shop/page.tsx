

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { shopData } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ShopPage() {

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
            Boutique du Serveur
          </h1>
        </div>
      </div>
      <div className="container mx-auto py-12 px-4">
          <p className="text-center text-lg text-muted-foreground mb-12 max-w-3xl mx-auto">
              Soutenez le serveur et obtenez des avantages exclusifs en jeu. Parcourez nos catégories pour découvrir ce que nous proposons.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {shopData.map(category => {
              const categoryImage = PlaceHolderImages.find(img => img.id === category.imageId);
              return (
                <Link href={`/shop/${category.id}`} key={category.id} className="group">
                    <Card className="overflow-hidden h-full flex flex-col shadow-lg hover:shadow-primary/30 transition-all duration-300 transform hover:-translate-y-1">
                        <div className="relative w-full aspect-video">
                             <Image
                                src={categoryImage?.imageUrl || 'https://picsum.photos/seed/shop-category/400/225'}
                                alt={category.title}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={categoryImage?.imageHint}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                        </div>
                        <CardHeader className="flex-grow">
                            <CardTitle className="text-2xl">{category.title}</CardTitle>
                            <CardDescription className="text-base">{category.description}</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <Button variant="ghost" className="w-full justify-center text-primary">
                                Explorer <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>
                    </Card>
                </Link>
              );
            })}
          </div>
      </div>
    </div>
  );
}
