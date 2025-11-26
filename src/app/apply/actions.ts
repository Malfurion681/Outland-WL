'use server';

import * as z from 'zod';

const formSchema = z.object({
  inGameName: z.string().min(2),
  discord: z.string().regex(/^.{3,32}#\d{4}$/),
  age: z.coerce.number().min(18),
  reasonToJoin: z.string().min(100),
  rpExperience: z.string().min(100),
  characterStory: z.string().min(200),
});

export async function submitApplication(values: z.infer<typeof formSchema>) {
  const validation = formSchema.safeParse(values);

  if (!validation.success) {
    return { success: false, error: 'Données fournies invalides.' };
  }

  // Dans un scénario réel, vous enregistreriez la candidature dans une base de données ici.
  // Pour cet exemple, nous allons simplement simuler une soumission réussie.
  console.log('Nouvelle candidature à la whitelist :', validation.data);
  
  await new Promise(resolve => setTimeout(resolve, 1000));

  return { success: true };
}
