'use server';

import { categorizeVideo } from '@/ai/flows/auto-video-categorization';
import { z } from 'zod';
import type { CategorizeVideoOutput } from '@/ai/flows/auto-video-categorization';

const formSchema = z.object({
  title: z.string().min(3, '标题必须至少包含 3 个字符。'),
  description: z.string().min(10, '描述必须至少包含 10 个字符。'),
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
      message: '验证失败。请检查您的输入。',
      issues: errors.map(e => e.message),
    };
  }
  
  try {
    const result = await categorizeVideo(validatedFields.data);
    return {
      message: '视频分类成功！',
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: '分类视频时发生错误。请再试一次。',
    };
  }
}
