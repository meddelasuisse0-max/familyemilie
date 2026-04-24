'use server';

import {
  suggestConversationTopics as suggestConversationTopicsFlow,
  type SuggestConversationTopicsInput,
} from '@/ai/flows/suggest-conversation-topics-flow';
import { z } from 'zod';

const FormSchema = z.object({
  familyMembers: z
    .string()
    .min(1, 'Veuillez nommer au moins un membre de la famille.'),
  familyHistorySummary: z.string().min(20, 'Veuillez fournir un bref résumé.'),
  recentMemories: z
    .string()
    .min(20, 'Veuillez décrire au moins un souvenir récent.'),
});

export type FormState = {
  message: string | null;
  topics?: string[];
  errors?: {
    familyMembers?: string[];
    familyHistorySummary?: string[];
    recentMemories?: string[];
  };
};

export async function suggestConversationTopics(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    familyMembers: formData.get('familyMembers'),
    familyHistorySummary: formData.get('familyHistorySummary'),
    recentMemories: formData.get('recentMemories'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Veuillez corriger les erreurs ci-dessous.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const { familyMembers, familyHistorySummary, recentMemories } =
      validatedFields.data;

    const aiInput: SuggestConversationTopicsInput = {
      familyMembers: familyMembers.split(',').map((name) => name.trim()),
      familyHistorySummary,
      recentMemories: [recentMemories],
    };

    const result = await suggestConversationTopicsFlow(aiInput);

    if (!result || !result.topics || result.topics.length === 0) {
      return { message: "L'IA n'a pas pu générer de sujets. Réessayez." };
    }

    return {
      message: 'success',
      topics: result.topics,
    };
  } catch (error) {
    console.error(error);
    return {
      message:
        'Une erreur est survenue lors de la génération des sujets. Veuillez réessayer.',
    };
  }
}
