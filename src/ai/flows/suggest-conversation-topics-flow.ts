'use server';
/**
 * @fileOverview An AI agent that suggests personalized conversation topics for family members.
 *
 * - suggestConversationTopics - A function that handles the generation of conversation topics.
 * - SuggestConversationTopicsInput - The input type for the suggestConversationTopics function.
 * - SuggestConversationTopicsOutput - The return type for the suggestConversationTopics function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestConversationTopicsInputSchema = z.object({
  familyMembers: z
    .array(z.string())
    .describe('A list of names of family members.'),
  familyHistorySummary: z
    .string()
    .describe(
      "A brief summary of the family's history, interests, or significant events."
    ),
  recentMemories: z
    .array(z.string())
    .describe('A list of recent memories or events that the family has shared.'),
});
export type SuggestConversationTopicsInput = z.infer<
  typeof SuggestConversationTopicsInputSchema
>;

const SuggestConversationTopicsOutputSchema = z.object({
  topics: z
    .array(z.string())
    .describe('A list of suggested conversation topics or themes.'),
});
export type SuggestConversationTopicsOutput = z.infer<
  typeof SuggestConversationTopicsOutputSchema
>;

export async function suggestConversationTopics(
  input: SuggestConversationTopicsInput
): Promise<SuggestConversationTopicsOutput> {
  return suggestConversationTopicsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestConversationTopicsPrompt',
  input: {schema: SuggestConversationTopicsInputSchema},
  output: {schema: SuggestConversationTopicsOutputSchema},
  prompt: `You are an AI assistant designed to help families initiate engaging conversations and share memories.

Based on the provided family information, suggest 5-7 unique and personalized conversation topics that encourage sharing anecdotes and memories. Focus on fostering connection and nostalgia.

Family Members: {{#each familyMembers}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Family History Summary: {{{familyHistorySummary}}}
Recent Memories: {{#each recentMemories}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Generate the topics as a JSON array of strings.
`,
});

const suggestConversationTopicsFlow = ai.defineFlow(
  {
    name: 'suggestConversationTopicsFlow',
    inputSchema: SuggestConversationTopicsInputSchema,
    outputSchema: SuggestConversationTopicsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
