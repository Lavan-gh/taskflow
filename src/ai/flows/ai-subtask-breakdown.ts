'use server';
/**
 * @fileOverview This file implements a Genkit flow for breaking down a main task into subtasks with estimated timeframes.
 *
 * - aiSubtaskBreakdown - A function that generates a checklist of subtasks with time estimates.
 * - AISubtaskBreakdownInput - The input type for the aiSubtaskBreakdown function.
 * - AISubtaskBreakdownOutput - The return type for the aiSubtaskBreakdown function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AISubtaskBreakdownInputSchema = z.object({
  taskTitle: z.string().describe('The main task title for which subtasks need to be generated.'),
});
export type AISubtaskBreakdownInput = z.infer<typeof AISubtaskBreakdownInputSchema>;

const SubtaskSchema = z.object({
  title: z.string().describe('The title of the subtask.'),
  estimatedTimeMinutes: z.number().describe('The estimated time in minutes to complete this subtask.'),
});

const AISubtaskBreakdownOutputSchema = z.object({
  subtasks: z.array(SubtaskSchema).describe('A list of subtasks for the given task title, each with an estimated time in minutes.'),
});
export type AISubtaskBreakdownOutput = z.infer<typeof AISubtaskBreakdownOutputSchema>;

export async function aiSubtaskBreakdown(input: AISubtaskBreakdownInput): Promise<AISubtaskBreakdownOutput> {
  return aiSubtaskBreakdownFlow(input);
}

const aiSubtaskBreakdownPrompt = ai.definePrompt({
  name: 'aiSubtaskBreakdownPrompt',
  input: { schema: AISubtaskBreakdownInputSchema },
  output: { schema: AISubtaskBreakdownOutputSchema },
  prompt: `You are an expert project manager and task breakdown specialist. Your goal is to analyze a given task title and generate a detailed, logical checklist of subtasks, each with an estimated completion time in minutes.

The subtasks should be actionable, clear, and collectively cover the completion of the main task. Ensure the time estimates are realistic for a moderately skilled individual.

Main Task: "{{{taskTitle}}}"

Generate the subtasks and their estimated times in the following JSON format:
{{{output.schema}}}`,
});

const aiSubtaskBreakdownFlow = ai.defineFlow(
  {
    name: 'aiSubtaskBreakdownFlow',
    inputSchema: AISubtaskBreakdownInputSchema,
    outputSchema: AISubtaskBreakdownOutputSchema,
  },
  async (input) => {
    const { output } = await aiSubtaskBreakdownPrompt(input);
    return output!;
  }
);
