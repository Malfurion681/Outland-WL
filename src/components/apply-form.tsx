"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { submitApplication } from "@/app/apply/actions"
import { Loader2 } from "lucide-react"

const formSchema = z.object({
  inGameName: z.string().min(2, "Le nom en jeu doit comporter au moins 2 caractères."),
  discord: z.string().regex(/^.{3,32}#\d{4}$/, "Veuillez entrer un tag Discord valide (par ex., utilisateur#1234)."),
  age: z.coerce.number().min(18, "Vous devez avoir au moins 18 ans pour postuler."),
  reasonToJoin: z.string().min(100, "Veuillez fournir une raison détaillée (au moins 100 caractères)."),
  rpExperience: z.string().min(100, "Veuillez décrire votre expérience (au moins 100 caractères)."),
  characterStory: z.string().min(200, "Veuillez fournir une histoire détaillée (au moins 200 caractères)."),
})

export function ApplicationForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      inGameName: "",
      discord: "",
      age: 18,
      reasonToJoin: "",
      rpExperience: "",
      characterStory: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const result = await submitApplication(values);
    setIsSubmitting(false);

    if (result.success) {
      toast({
        title: "Candidature Soumise !",
        description: "Merci d'avoir postulé. Nous examinerons votre candidature sous peu.",
      });
      form.reset();
    } else {
      toast({
        title: "La Soumission a Échoué",
        description: result.error || "Une erreur inconnue est survenue.",
        variant: "destructive",
      });
    }
  }

  return (
    <Card className="shadow-lg">
        <CardHeader>
            <CardTitle>Vos Informations</CardTitle>
        </CardHeader>
        <CardContent>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                    control={form.control}
                    name="inGameName"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Nom en jeu</FormLabel>
                        <FormControl>
                        <Input placeholder="John Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="discord"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Tag Discord</FormLabel>
                        <FormControl>
                        <Input placeholder="utilisateur#1234" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Âge</FormLabel>
                        <FormControl>
                        <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
                
                <FormField
                    control={form.control}
                    name="reasonToJoin"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Pourquoi voulez-vous rejoindre Outland ?</FormLabel>
                        <FormControl>
                        <Textarea placeholder="Dites-nous ce qui vous attire sur notre serveur..." {...field} rows={5} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="rpExperience"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Décrivez votre expérience Roleplay</FormLabel>
                        <FormControl>
                        <Textarea placeholder="Parlez-nous de vos expériences passées, de vos personnages et de ce que vous appréciez dans le RP." {...field} rows={5} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="characterStory"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Histoire de votre personnage</FormLabel>
                        <FormControl>
                        <Textarea placeholder="Qui est votre personnage ? D'où vient-il ? Quels sont ses objectifs ?" {...field} rows={8} />
                        </FormControl>
                        <FormDescription>
                        Soyez détaillé. C'est crucial pour votre candidature.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <CardFooter className="px-0">
                    <Button type="submit" disabled={isSubmitting} className="w-full md:w-auto">
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isSubmitting ? "Soumission en cours..." : "Soumettre la Candidature"}
                    </Button>
                </CardFooter>
                </form>
            </Form>
        </CardContent>
    </Card>
  )
}
