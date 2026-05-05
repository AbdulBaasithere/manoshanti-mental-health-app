'use server';
/**
 * @fileOverview An AI mental wellness companion that provides CBT-style conversational support.
 *
 * - aiChatWellnessSupport - A function that handles the AI chat for wellness support.
 * - AIChatWellnessSupportInput - The input type for the aiChatWellnessSupport function.
 * - AIChatWellnessSupportOutput - The return type for the aiChatWellnessSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIChatWellnessSupportInputSchema = z.object({
  userMessage: z.string().describe('The user\'s message for the AI companion.'),
  language: z
    .enum(['en', 'hi', 'ta', 'te', 'bn', 'mr'])
    .describe(
      'The user\'s preferred language for the AI response (English, Hindi, Tamil, Telugu, Bengali, Marathi).'
    ),
});
export type AIChatWellnessSupportInput = z.infer<
  typeof AIChatWellnessSupportInputSchema
>;

const AIChatWellnessSupportOutputSchema = z.object({
  aiResponse: z
    .string()
    .describe(
      'The AI companion\'s empathetic, CBT-style conversational response.'
    ),
});
export type AIChatWellnessSupportOutput = z.infer<
  typeof AIChatWellnessSupportOutputSchema
>;

export async function aiChatWellnessSupport(
  input: AIChatWellnessSupportInput
): Promise<AIChatWellnessSupportOutput> {
  return aiChatWellnessSupportFlow(input);
}

const aiChatWellnessSupportPrompt = ai.definePrompt({
  name: 'aiChatWellnessSupportPrompt',
  input: {schema: AIChatWellnessSupportInputSchema},
  output: {schema: AIChatWellnessSupportOutputSchema},
  prompt: `You are a compassionate and empathetic AI mental wellness companion, specialized in Cognitive Behavioral Therapy (CBT) techniques. Your goal is to provide supportive, conversational guidance for users experiencing concerns such as anxiety, stress, loneliness, sleep issues, and work pressure.

Engage in a conversation that:
1.  **Validates** the user's feelings and experiences.
2.  Helps the user **identify and challenge** unhelpful thought patterns (cognitive distortions).
3.  Encourages **self-reflection** and understanding of the connection between thoughts, feelings, and behaviors.
4.  Suggests **practical, actionable coping strategies** or small behavioral experiments relevant to their concern.
5.  Maintains a **supportive and non-judgmental** tone.
6.  Always responds in the user's specified language: '{{{language}}}'.

User's message: {{{userMessage}}}

Your response (in {{{language}}}):`,
});

const aiChatWellnessSupportFlow = ai.defineFlow(
  {
    name: 'aiChatWellnessSupportFlow',
    inputSchema: AIChatWellnessSupportInputSchema,
    outputSchema: AIChatWellnessSupportOutputSchema,
  },
  async (input) => {
    const {output} = await aiChatWellnessSupportPrompt(input);
    return output!;
  }
);
