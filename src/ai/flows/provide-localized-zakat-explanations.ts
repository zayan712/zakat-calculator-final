'use server';
/**
 * @fileOverview Provides localized explanations for Zakat calculations and educational content.
 *
 * - provideLocalizedZakatExplanations - A function that handles providing localized Zakat information.
 * - ProvideLocalizedZakatExplanationsInput - The input type for the provideLocalizedZakatExplanations function.
 * - ProvideLocalizedZakatExplanationsOutput - The return type for the provideLocalizedZakatExplanations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideLocalizedZakatExplanationsInputSchema = z.object({
  language: z
    .string()
    .describe('The user\'s preferred language (e.g., "English", "Urdu").'),
  country: z
    .string()
    .describe('The user\'s current country for regional context (e.g., "Pakistan", "United Arab Emirates").'),
  localCurrency: z
    .string()
    .describe('The user\'s local currency for calculations (e.g., "PKR", "AED").'),
  topic: z
    .string()
    .optional()
    .describe('An optional specific topic the user wants to learn about Zakat (e.g., "Zakat on gold", "Nisab calculation").'),
});
export type ProvideLocalizedZakatExplanationsInput = z.infer<
  typeof ProvideLocalizedZakatExplanationsInputSchema
>;

const ProvideLocalizedZakatExplanationsOutputSchema = z.object({
  zakatExplanation: z.string().describe('Localized explanation of Zakat, including Nisab determination and examples in local currency.'),
  educationalContent: z.string().describe('General educational content about Zakat tailored to the user\'s region.'),
});
export type ProvideLocalizedZakatExplanationsOutput = z.infer<
  typeof ProvideLocalizedZakatExplanationsOutputSchema
>;

export async function provideLocalizedZakatExplanations(
  input: ProvideLocalizedZakatExplanationsInput
): Promise<ProvideLocalizedZakatExplanationsOutput> {
  return provideLocalizedZakatExplanationsFlow(input);
}

const localizedZakatExplanationPrompt = ai.definePrompt({
  name: 'localizedZakatExplanationPrompt',
  input: {schema: ProvideLocalizedZakatExplanationsInputSchema},
  output: {schema: ProvideLocalizedZakatExplanationsOutputSchema},
  prompt: `You are an expert on Islamic finance and Zakat, providing educational content.

The user is located in {{{country}}} and prefers explanations in {{{language}}}. Their local currency is {{{localCurrency}}}.

Provide a clear and concise explanation of Zakat, including how Nisab is determined in their local context, using their local currency for examples if possible. If a specific topic is provided ({{{topic}}}), elaborate on that. Also, provide some general educational content about Zakat tailored to their region.

Ensure the language is accessible and easy to understand for someone unfamiliar with complex financial terms.
`,
});

const provideLocalizedZakatExplanationsFlow = ai.defineFlow(
  {
    name: 'provideLocalizedZakatExplanationsFlow',
    inputSchema: ProvideLocalizedZakatExplanationsInputSchema,
    outputSchema: ProvideLocalizedZakatExplanationsOutputSchema,
  },
  async input => {
    const {output} = await localizedZakatExplanationPrompt(input);
    return output!;
  }
);
