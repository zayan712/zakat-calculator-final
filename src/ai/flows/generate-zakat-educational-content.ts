'use server';
/**
 * @fileOverview A Genkit flow for generating educational content about Zakat.
 *
 * - generateZakatEducationalContent - A function that handles the generation of Zakat educational content.
 * - GenerateZakatEducationalContentInput - The input type for the generateZakatEducationalContent function.
 * - GenerateZakatEducationalContentOutput - The return type for the generateZakatEducationalContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateZakatEducationalContentInputSchema = z.object({
  knowledgeLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe(
      'The assumed knowledge level of the user to tailor the educational content. Can be beginner, intermediate, or advanced.'
    ),
  language: z
    .string()
    .optional()
    .describe(
      'The preferred language for the content (e.g., "en" for English, "ar" for Arabic). If not provided, defaults to English.'
    ),
});
export type GenerateZakatEducationalContentInput = z.infer<
  typeof GenerateZakatEducationalContentInputSchema
>;

const GenerateZakatEducationalContentOutputSchema = z.object({
  principles: z.string().describe('Detailed explanation of Zakat principles.'),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .describe('A list of common questions and their answers regarding Zakat.'),
  manualCalculationGuide: z
    .string()
    .describe('A step-by-step guide for manually calculating Zakat.'),
});
export type GenerateZakatEducationalContentOutput = z.infer<
  typeof GenerateZakatEducationalContentOutputSchema
>;

export async function generateZakatEducationalContent(
  input: GenerateZakatEducationalContentInput
): Promise<GenerateZakatEducationalContentOutput> {
  return generateZakatEducationalContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateZakatEducationalContentPrompt',
  input: {schema: GenerateZakatEducationalContentInputSchema},
  output: {schema: GenerateZakatEducationalContentOutputSchema},
  prompt: `You are an expert on Islamic finance and Zakat. Your task is to provide comprehensive and contextually relevant educational content about Zakat.

Tailor the content to a user with a '{{{knowledgeLevel}}}' knowledge level.

Provide the following sections:

1.  **Principles of Zakat**: Explain the core principles, importance, and spiritual significance of Zakat.
2.  **Common FAQs**: List common questions about Zakat and provide concise, clear answers.
3.  **Manual Calculation Guide**: Provide a step-by-step guide for calculating Zakat on different asset types (e.g., gold, silver, cash, trade goods, livestock).

Respond in the {{{language}}} language. If no language is specified, default to English.
`,
});

const generateZakatEducationalContentFlow = ai.defineFlow(
  {
    name: 'generateZakatEducationalContentFlow',
    inputSchema: GenerateZakatEducationalContentInputSchema,
    outputSchema: GenerateZakatEducationalContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
