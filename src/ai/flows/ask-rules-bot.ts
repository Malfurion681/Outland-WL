
'use server';

/**
 * @fileOverview A bot that answers questions about server rules.
 *
 * - askRulesBot - A function that answers questions about server rules.
 * - AskRulesBotInput - The input type for the askRulesBot function.
 * - AskRulesBotOutput - The return type for the askRulesBot function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { serverRules } from '@/lib/mock-data';

const AskRulesBotInputSchema = z.object({
  question: z.string().describe("The user's question about the rules."),
});
export type AskRulesBotInput = z.infer<typeof AskRulesBotInputSchema>;

const AskRulesBotOutputSchema = z.object({
  answer: z.string().describe("The bot's answer to the question."),
});
export type AskRulesBotOutput = z.infer<typeof AskRulesBotOutputSchema>;

export async function askRulesBot(
  input: AskRulesBotInput
): Promise<AskRulesBotOutput> {
  return askRulesBotFlow(input);
}

// Format the structured rules from mock-data into a string for the prompt
const rulesContext = serverRules.map(mainCategory => {
    const subCategoriesString = mainCategory.categories.map(subCategory => {
        const rulesString = subCategory.rules.map(rule => `### ${rule.title}\n${rule.description}`).join('\n\n');
        return `## ${subCategory.title}\n\n${rulesString}`;
    }).join('\n\n');
    return `# ${mainCategory.title}\n\n${subCategoriesString}`;
}).join('\n\n---\n\n');


const fullContext = `
# RÈGLEMENT D'OUTLAND

Ce document contient l'ensemble des règles à respecter sur le serveur Outland. Le non-respect de ces règles peut entraîner des sanctions.

${rulesContext}

Procédure pour la Whitelist
- Prérequis : Avoir 16 ans minimum, un bon micro, et avoir pris connaissance du règlement.
- Processus : Rejoindre le Discord, se rendre sur le salon #passage-wl.
- Questionnaire : Répondre à une série de 30 questions. Un score de 27/30 est requis.
- Passage en groupe : Pour les groupes de 3 personnes ou plus, un entretien oral avec un membre du staff est obligatoire, remplaçant le questionnaire.
`;


const prompt = ai.definePrompt({
  name: 'askRulesBotPrompt',
  input: { schema: AskRulesBotInputSchema },
  output: { schema: AskRulesBotOutputSchema },
  system: `Tu es un assistant IA pour le serveur GTA RP "Outland". Ton unique rôle est de répondre aux questions des joueurs concernant le règlement du serveur. Utilise exclusivement le contexte fourni ci-dessous pour formuler tes réponses. Sois concis et direct. Si la question n'est pas liée au règlement ou que la réponse ne se trouve pas dans le contexte, réponds poliment que tu ne peux répondre qu'aux questions sur le règlement du serveur.

Contexte du règlement :
${fullContext}
`,
  prompt: `Question de l'utilisateur : {{question}}`,
});

const askRulesBotFlow = ai.defineFlow(
  {
    name: 'askRulesBotFlow',
    inputSchema: AskRulesBotInputSchema,
    outputSchema: AskRulesBotOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
