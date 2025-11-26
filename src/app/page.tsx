
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Info, Bell } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';
import { useState, useEffect } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query } from 'firebase/firestore';
import type { UpdatePost } from '@/lib/types';


const SEEN_UPDATES_KEY = 'seenUpdateIds';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'gta-hero');
  const [newUpdateCount, setNewUpdateCount] = useState(0);
  const firestore = useFirestore();

  const updatesQuery = useMemoFirebase(
    () => (firestore ? query(collection(firestore, 'updates')) : null),
    [firestore]
  );
  const { data: allUpdates } = useCollection<UpdatePost>(updatesQuery);

  useEffect(() => {
    if (typeof window !== 'undefined' && allUpdates) {
      const allUpdateIds = allUpdates.map(post => post.id);
      const seenUpdateIds = JSON.parse(localStorage.getItem(SEEN_UPDATES_KEY) || '[]');
      const unseenCount = allUpdateIds.filter(id => !seenUpdateIds.includes(id)).length;
      setNewUpdateCount(unseenCount);

      const handleStorageChange = () => {
          const seenUpdateIds = JSON.parse(localStorage.getItem(SEEN_UPDATES_KEY) || '[]');
          const unseenCount = allUpdateIds.filter(id => !seenUpdateIds.includes(id)).length;
          setNewUpdateCount(unseenCount);
        };
        
        window.addEventListener('updates-seen', handleStorageChange);

        return () => {
          window.removeEventListener('updates-seen', handleStorageChange);
        };
    }
  }, [allUpdates]);

  return (
    <div className="flex-1 flex flex-col">
      <section className="relative w-full h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <iframe
                className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2"
                style={{ minWidth: '177.77vh', minHeight: '100vw' }} // Maintain 16:9 ratio
                src="https://www.youtube.com/embed/Ob-TuMuKJvQ?autoplay=1&mute=1&loop=1&playlist=Ob-TuMuKJvQ&controls=0&showinfo=0&autohide=1&modestbranding=1"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
            ></iframe>
        </div>
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex flex-col items-center gap-6 px-4">
          <div className="flex flex-col items-center animate-fade-in-down">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400">
                OUTLAND WL
              </span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-gray-200">
              Votre nouvelle maison pour un roleplay GTA immersif. Rejoignez une communauté dynamique et écrivez votre propre histoire.
            </p>
          </div>
          <div className="flex flex-col gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="flex flex-col sm:flex-row gap-4">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                      Information pour passer la WL <Info className="ml-2" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Comment passer la Whitelist</DialogTitle>
                      <DialogDescription>
                        Suivez ces étapes pour rejoindre notre serveur.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 text-sm text-foreground/80">
                        <ul className="list-disc list-inside space-y-2">
                            <li>Avoir pris connaissance du <Link href="/rules" className='underline text-primary'>règlement</Link></li>
                            <li>Respect du staff, des joueurs et du serveur</li>
                            <li>Avoir 16 ans minimum</li>
                            <li>Posséder un bon micro</li>
                        </ul>
                        <p>
                            Une fois que vous avez rejoint le Discord, rendez-vous dans le salon{' '}
                            <Link href="https://discord.com/channels/1260629859915268149/1421484837025611816" target="_blank" rel="noopener noreferrer" className="underline text-primary">
                                #passage-wl
                            </Link>
                            {' '}pour commencer le processus.
                        </p>
                        <p>
                            Vous devrez répondre à une série de 30 questions. Un score de <strong>27/30</strong> est requis.
                        </p>
                        <p className="font-semibold">Passage en groupe :</p>
                        <p>
                            Si vous êtes un groupe de 3 personnes ou plus, vous pouvez demander un passage groupé qui consiste en un entretien oral obligatoire avec un membre du staff, sans le questionnaire de 30 questions.
                        </p>
                    </div>
                  </DialogContent>
                </Dialog>
                <Button asChild size="lg" variant="secondary" >
                  <Link href="https://discord.gg/ztvJVZU5FK" target="_blank" rel="noopener noreferrer">Rejoindre le Discord</Link>
                </Button>
                 <Button asChild size="lg" variant="outline" >
                    <Link href="https://top-serveurs.net/gta/outland-white-list" target="_blank" rel="noopener noreferrer">Top Serveurs</Link>
                </Button>
            </div>
             <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white font-semibold relative" size="sm">
                <Link href="/updates">
                    Voir les mises à jour
                    <Bell className="ml-2" />
                    {newUpdateCount > 0 && (
                        <span className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-red-600 text-white text-xs flex items-center justify-center border-2 border-orange-500 animate-pulse">
                            {newUpdateCount}
                        </span>
                    )}
                </Link>
            </Button>
          </div>
        </div>
      </section>
      
      <section className="bg-background py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
             <div className="mb-12">
                 <Button asChild size="lg" className="bg-gradient-to-r from-purple-500 to-orange-500 text-white hover:opacity-90 transition-opacity">
                    <Link href="/community">Explorer les Avis de la Communauté</Link>
                </Button>
             </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à Commencer Votre Histoire ?</h2>
            <p className="max-w-3xl mx-auto text-muted-foreground mb-8">
                Notre serveur est construit sur une base de roleplay détaillé, une économie juste et équilibrée, et une équipe de développement active qui apporte de nouvelles fonctionnalités à la ville chaque semaine. Que vous vouliez être un citoyen respectueux des lois, un criminel rusé, ou un serviteur public, votre voyage commence ici.
            </p>
            <div className="flex justify-center gap-4">
                <Button asChild variant="outline">
                    <Link href="/rules">Lire les Règles</Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
