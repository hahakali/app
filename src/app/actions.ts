'use server';

import { categorizeVideo } from '@/ai/flows/auto-video-categorization';
import { z } from 'zod';
import type { CategorizeVideoOutput } from '@/ai/flows/auto-video-categorization';

const formSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: CategorizeVideoOutput;
};

export async function handleCategorizeVideo(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawData = {
    title: formData.get('title'),
    description: formData.get('description'),
  };

  const validatedFields = formSchema.safeParse(rawData);

  if (!validatedFields.success) {
    const { errors } = validatedFields.error;
    return {
      message: 'Validation failed. Please check your input.',
      issues: errors.map(e => e.message),
    };
  }
  
  try {
    const result = await categorizeVideo(validatedFields.data);
    return {
      message: 'Video categorized successfully!',
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'An error occurred while categorizing the video. Please try again.',
    };
  }
}
