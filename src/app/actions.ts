'use server';

import {z} from 'zod';

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
};

const videoSchema = z.object({
  title: z.string().min(3, '标题必须至少包含 3 个字符。'),
  description: z.string().min(10, '描述必须至少包含 10 个字符。'),
  type: z.enum(['free', 'paid']),
});

export async function addVideo(prevState: FormState, formData: FormData): Promise<FormState> {
  // This is a mock implementation. In a real app, you'd handle file upload
  // and save the data to a database.
  const validatedFields = videoSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    type: formData.get('type'),
  });

  if (!validatedFields.success) {
    return {
      message: '验证失败。',
      issues: validatedFields.error.flatten().fieldErrors.title,
    };
  }
  
  console.log('Adding video:', validatedFields.data);
  // Here you would typically save to a database.
  
  return { message: '视频添加成功！' };
}

export async function editVideo(id: string, prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = videoSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    type: formData.get('type'),
  });

  if (!validatedFields.success) {
    return {
      message: '验证失败。',
      issues: validatedFields.error.flatten().fieldErrors.title,
    };
  }

  console.log(`Editing video ${id}:`, validatedFields.data);
  // Here you would update the database.

  return { message: '视频更新成功！' };
}

export async function deleteVideo(id: string): Promise<FormState> {
    console.log(`Deleting video ${id}`);
    // Here you would delete from the database.
    return { message: '视频删除成功！' };
}
