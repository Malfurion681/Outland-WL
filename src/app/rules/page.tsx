
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { serverRules } from "@/lib/mock-data";
import { Gavel } from "lucide-react";

export default function RulesPage() {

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
               Règles du Serveur
             </h1>
           </div>
         </div>
      <div className="container mx-auto max-w-4xl py-12 px-4">
        <p className="text-center text-lg text-muted-foreground mb-12">
            Le respect de ces règles est essentiel pour une expérience juste et agréable pour tous. Le non-respect peut entraîner des mesures disciplinaires.
        </p>

        <Tabs defaultValue={serverRules[0]?.id || 'base-rp'} className="w-full">
          <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 mb-8">
            {serverRules.map((mainCategory) => (
              <TabsTrigger key={mainCategory.id} value={mainCategory.id}>{mainCategory.title}</TabsTrigger>
            ))}
          </TabsList>
          
          {serverRules.map((mainCategory) => (
            <TabsContent key={mainCategory.id} value={mainCategory.id}>
                 {mainCategory.categories.length > 0 ? (
                    <Accordion type="single" collapsible className="w-full space-y-4">
                        {mainCategory.categories.map((category) => (
                            <AccordionItem value={category.id} key={category.id} className="border-b-0 rounded-lg shadow-md bg-card">
                                <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline text-left">
                                    <div className="flex items-center gap-3">
                                        <Gavel className="h-5 w-5 text-primary flex-shrink-0" />
                                        <span>{category.title}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="px-6 pb-6">
                                   <ul className="space-y-4">
                                     {category.rules.map((rule) => (
                                        <li key={rule.title} className="pl-4 border-l-2 border-primary">
                                            <h4 className="font-semibold text-base">{rule.title}</h4>
                                            <p className="text-muted-foreground whitespace-pre-wrap">{rule.description}</p>
                                        </li>
                                     ))}
                                   </ul>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                 ) : (
                    <div className="text-center text-muted-foreground mt-16 py-16 border-2 border-dashed rounded-lg">
                        <h3 className="text-xl font-semibold">Bientôt disponible</h3>
                        <p>Les règles pour cette catégorie sont en cours de rédaction.</p>
                    </div>
                 )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
