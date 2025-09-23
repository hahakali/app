'use server';
/**
 * @fileOverview An AI agent that automatically categorizes uploaded videos as either free or paid based on video content.
 *
 * - categorizeVideo - A function that handles the video categorization process.
 * - CategorizeVideoInput - The input type for the categorizeVideo function.
 * - CategorizeVideoOutput - The return type for the categorizeVideo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeVideoInputSchema = z.object({
  title: z.string().describe('The title of the video.'),
  description: z.string().describe('The description of the video content.'),
});
export type CategorizeVideoInput = z.infer<typeof CategorizeVideoInputSchema>;

const CategorizeVideoOutputSchema = z.object({
  category: z.enum(['free', 'paid']).describe('The suggested category for the video (free or paid).'),
  reason: z.string().describe('The reasoning behind the category suggestion.'),
});
export type CategorizeVideoOutput = z.infer<typeof CategorizeVideoOutputSchema>;

export async function categorizeVideo(input: CategorizeVideoInput): Promise<CategorizeVideoOutput> {
  return categorizeVideoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeVideoPrompt',
  input: {schema: CategorizeVideoInputSchema},
  output: {schema: CategorizeVideoOutputSchema},
  prompt: `You are an expert in video content analysis and monetization strategies.

  Based on the title and description of the video, determine whether the video should be categorized as "free" or "paid".
  Consider factors such as educational value, entertainment quality, exclusivity, and potential audience interest.
  If the video offers significant value, exclusive content, or targets a niche audience willing to pay, it should be categorized as "paid".
  Otherwise, it should be categorized as "free".

  Title: {{{title}}}
  Description: {{{description}}}

  Respond with the category and a brief explanation of your reasoning.
  `,
});

const categorizeVideoFlow = ai.defineFlow(
  {
    name: 'categorizeVideoFlow',
    inputSchema: CategorizeVideoInputSchema,
    outputSchema: CategorizeVideoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
