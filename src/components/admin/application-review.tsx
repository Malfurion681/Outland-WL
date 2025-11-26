'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { summarizeWhitelistApplication } from '@/ai/flows/summarize-whitelist-application';
import type { WhitelistApplication } from '@/lib/types';
import { Loader2, Sparkles } from 'lucide-react';

interface ApplicationReviewProps {
  application: WhitelistApplication;
}

export function ApplicationReview({ application }: ApplicationReviewProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState<string | null>(null);
  const { toast } = useToast();

  const getFullApplicationText = () => {
    return `
Candidat: ${application.applicant}
Discord: ${application.discord}
Âge: ${application.age}

Raison de la candidature:
${application.reason}

Expérience de Roleplay:
${application.experience}

Histoire du personnage:
${application.characterStory}
    `.trim();
  };

  const handleSummarize = async () => {
    setIsSummarizing(true);
    setSummary(null);
    try {
      const result = await summarizeWhitelistApplication({
        applicationText: getFullApplicationText(),
      });
      setSummary(result.summary);
    } catch (error) {
      console.error('Échec de la synthèse de la candidature:', error);
      toast({
        title: 'Erreur',
        description: "Échec de la génération du résumé par l'IA. Veuillez réessayer.",
        variant: 'destructive',
      });
    } finally {
      setIsSummarizing(false);
    }
  };

  const DetailItem = ({ label, value }: { label: string; value: string | number }) => (
    <div>
      <h4 className="font-semibold text-sm text-muted-foreground">{label}</h4>
      <p className="text-base text-foreground/90 whitespace-pre-wrap">{value}</p>
    </div>
  );

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">Voir</Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Examiner la candidature : {application.applicant}</DialogTitle>
          <DialogDescription>
            ID de la candidature : {application.id}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh] pr-6">
            <div className="space-y-4 my-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <DetailItem label="Candidat" value={application.applicant} />
                    <DetailItem label="Discord" value={application.discord} />
                    <DetailItem label="Âge" value={application.age} />
                </div>
                <Separator />
                <DetailItem label="Raison de la candidature" value={application.reason} />
                <Separator />
                <DetailItem label="Expérience RP" value={application.experience} />
                <Separator />
                <DetailItem label="Histoire du personnage" value={application.characterStory} />
                <Separator />

                {isSummarizing && (
                    <div className="flex items-center justify-center p-8 text-muted-foreground gap-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Génération du résumé par l'IA...</span>
                    </div>
                )}
                {summary && (
                     <div>
                        <h4 className="font-semibold text-sm text-muted-foreground flex items-center gap-2 mb-2"><Sparkles className="h-4 w-4 text-primary" /> Résumé IA</h4>
                        <div className="p-4 bg-secondary/50 rounded-md border border-primary/20">
                            <p className="text-base text-secondary-foreground whitespace-pre-wrap">{summary}</p>
                        </div>
                    </div>
                )}
            </div>
        </ScrollArea>
        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Fermer</Button>
          <Button onClick={handleSummarize} disabled={isSummarizing}>
            {isSummarizing ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Résumer avec l'IA
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
