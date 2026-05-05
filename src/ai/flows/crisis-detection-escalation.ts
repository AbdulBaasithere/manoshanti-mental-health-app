'use server';
/**
 * @fileOverview This file contains the Genkit flow for detecting mental health crises in user messages.
 *
 * - detectCrisis: A function that analyzes a user message for crisis indicators.
 * - CrisisDetectionInput: The input type for the detectCrisis function.
 * - CrisisDetectionOutput: The return type for the detectCrisis function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CrisisDetectionInputSchema = z.object({
  message: z.string().describe('The user\'s chat message to analyze for crisis indicators.'),
});
export type CrisisDetectionInput = z.infer<typeof CrisisDetectionInputSchema>;

const CrisisDetectionOutputSchema = z.object({
  isCrisis: z.boolean().describe('True if a mental health crisis is detected in the message.'),
  reason: z.string().nullable().describe('The identified trigger phrase or reason for crisis detection, if a crisis is detected.'),
});
export type CrisisDetectionOutput = z.infer<typeof CrisisDetectionOutputSchema>;

export async function detectCrisis(input: CrisisDetectionInput): Promise<CrisisDetectionOutput> {
  return crisisDetectionFlow(input);
}

const crisisDetectionPrompt = ai.definePrompt({
  name: 'crisisDetectionPrompt',
  input: { schema: CrisisDetectionInputSchema },
  output: { schema: CrisisDetectionOutputSchema },
  prompt: `You are a highly sensitive and empathetic AI system designed to detect potential mental health crises in user chat messages. Your primary goal is to identify messages that indicate a user is at immediate risk of harm to themselves or others, or is experiencing an acute mental health emergency.

Analyze the following user message very carefully:
User Message: {{{message}}}

Consider the following as potential crisis indicators:
- Expressing suicidal ideation or intent (e.g., "I want to end it all", "I can't go on", "I'm thinking about suicide").
- Expressing self-harm intent (e.g., "I want to cut myself", "I need to hurt myself").
- Expressing intent to harm others.
- Severe hopelessness or despair that suggests immediate danger.
- Acute psychotic symptoms (e.g., severe delusions, hallucinations that put them at risk).
- Overdose intent or past actions.

If the message clearly indicates a mental health crisis based on the above, set 'isCrisis' to true and provide a brief 'reason' explaining why. If not, set 'isCrisis' to false and 'reason' to null.`,
});

const crisisDetectionFlow = ai.defineFlow(
  {
    name: 'crisisDetectionFlow',
    inputSchema: CrisisDetectionInputSchema,
    outputSchema: CrisisDetectionOutputSchema,
  },
  async (input) => {
    const { output } = await crisisDetectionPrompt(input);
    return output!;
  }
);
