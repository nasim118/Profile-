'use server';

/**
 * @fileOverview This file defines a Genkit flow for improving a biography text based on specified criteria.
 *
 * It includes:
 * - improveBiography - A function that takes a biography and criteria, and returns an improved biography.
 * - ImproveBiographyInput - The input type for the improveBiography function.
 * - ImproveBiographyOutput - The return type for the improveBiography function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ImproveBiographyInputSchema = z.object({
  biography: z
    .string()
    .describe('The biography text to be improved.'),
  criteria: z
    .string()
    .describe(
      'The criteria for improving the biography, such as tone and length.'
    ),
});
export type ImproveBiographyInput = z.infer<typeof ImproveBiographyInputSchema>;

const ImproveBiographyOutputSchema = z.object({
  improvedBiography: z
    .string()
    .describe('The improved biography text.'),
});
export type ImproveBiographyOutput = z.infer<typeof ImproveBiographyOutputSchema>;

export async function improveBiography(
  input: ImproveBiographyInput
): Promise<ImproveBiographyOutput> {
  return improveBiographyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'improveBiographyPrompt',
  input: {schema: ImproveBiographyInputSchema},
  output: {schema: ImproveBiographyOutputSchema},
  prompt: `You are an AI-powered biography improvement tool.

  A user will provide you with their biography and some improvement criteria. You should return an improved version of the biography that meets the specified criteria.

  Biography: {{{biography}}}
  Criteria: {{{criteria}}}

  Improved Biography:`,
});

const improveBiographyFlow = ai.defineFlow(
  {
    name: 'improveBiographyFlow',
    inputSchema: ImproveBiographyInputSchema,
    outputSchema: ImproveBiographyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
