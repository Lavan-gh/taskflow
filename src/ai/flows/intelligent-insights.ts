'use server';
/**
 * @fileOverview Provides AI-generated productivity suggestions and subtask management tips.
 *
 * - intelligentInsights - A function that generates productivity insights.
 * - IntelligentInsightsInput - The input type for the intelligentInsights function.
 * - IntelligentInsightsOutput - The return type for the intelligentInsights function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IntelligentInsightsInputSchema = z.object({
  workflowContext: z
    .string()
    .describe(
      'A description of the user\'s current workflow, including tasks, deadlines, completion rates, or any specific challenges they are facing.'
    ),
});
export type IntelligentInsightsInput = z.infer<
  typeof IntelligentInsightsInputSchema
>;

const IntelligentInsightsOutputSchema = z.object({
  productivitySuggestions: z
    .array(z.string())
    .describe('A list of general productivity suggestions and tips.'),
  subtaskManagementTips: z
    .array(z.string())
    .describe('A list of tips specifically for breaking down and managing subtasks.'),
});
export type IntelligentInsightsOutput = z.infer<
  typeof IntelligentInsightsOutputSchema
>;

export async function intelligentInsights(
  input: IntelligentInsightsInput
): Promise<IntelligentInsightsOutput> {
  return intelligentInsightsFlow(input);
}

const intelligentInsightsPrompt = ai.definePrompt({
  name: 'intelligentInsightsPrompt',
  input: { schema: IntelligentInsightsInputSchema },
  output: { schema: IntelligentInsightsOutputSchema },
  prompt: `You are an AI assistant designed to provide productivity suggestions and subtask management tips.

Based on the following workflow context provided by the user, generate relevant and actionable advice.

Workflow Context: {{{workflowContext}}}

Provide 3-5 distinct productivity suggestions and 3-5 distinct subtask management tips. Format your response as a JSON object with two arrays: 'productivitySuggestions' and 'subtaskManagementTips'.`,
});

const intelligentInsightsFlow = ai.defineFlow(
  {
    name: 'intelligentInsightsFlow',
    inputSchema: IntelligentInsightsInputSchema,
    outputSchema: IntelligentInsightsOutputSchema,
  },
  async (input) => {
    const { output } = await intelligentInsightsPrompt(input);
    return output!;
  }
);
