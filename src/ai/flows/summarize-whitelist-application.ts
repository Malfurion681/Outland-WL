'use server';

/**
 * @fileOverview Summarizes whitelist applications for server admins.
 *
 * - summarizeWhitelistApplication - A function that summarizes whitelist applications.
 * - SummarizeWhitelistApplicationInput - The input type for the summarizeWhitelistApplication function.
 * - SummarizeWhitelistApplicationOutput - The return type for the summarizeWhitelistApplication function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeWhitelistApplicationInputSchema = z.object({
  applicationText: z.string().describe('The full text of the whitelist application.'),
});

export type SummarizeWhitelistApplicationInput = z.infer<
  typeof SummarizeWhitelistApplicationInputSchema
>;

const SummarizeWhitelistApplicationOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the key details and highlights from the whitelist application.'
    ),
});

export type SummarizeWhitelistApplicationOutput = z.infer<
  typeof SummarizeWhitelistApplicationOutputSchema
>;

export async function summarizeWhitelistApplication(
  input: SummarizeWhitelistApplicationInput
): Promise<SummarizeWhitelistApplicationOutput> {
  return summarizeWhitelistApplicationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeWhitelistApplicationPrompt',
  input: {schema: SummarizeWhitelistApplicationInputSchema},
  output: {schema: SummarizeWhitelistApplicationOutputSchema},
  prompt: `Vous êtes un assistant IA aidant un administrateur de serveur à examiner les candidatures à la liste blanche pour un serveur de jeu de rôle GTA.

  Veuillez fournir un résumé concis de la candidature suivante, en soulignant les détails clés et les éventuels points d'alerte :

  Texte de la candidature :
  {{applicationText}}
  `,
});

const summarizeWhitelistApplicationFlow = ai.defineFlow(
  {
    name: 'summarizeWhitelistApplicationFlow',
    inputSchema: SummarizeWhitelistApplicationInputSchema,
    outputSchema: SummarizeWhitelistApplicationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
