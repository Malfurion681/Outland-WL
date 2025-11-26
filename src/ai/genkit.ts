import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [googleAI({apiVersion: 'v1beta'})],
  // The model property is not a valid top-level option in Genkit v1.x
  // Models are specified directly in the ai.generate() or prompt() calls.
  // We are removing it to fix the chatbot functionality.
});
