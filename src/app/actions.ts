'use server';

import {z} from 'zod';
import { getVideoById, addVideo as dbAddVideo, updateVideo as dbUpdateVideo, deleteVideo as dbDeleteVideo, getVideos } from '@/lib/videos';
import { revalidatePath } from 'next/cache';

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

  const newVideoData = { ...validatedFields.data, posterId: 'poster1' }; // Default poster
  await dbAddVideo(newVideoData);

  revalidatePath('/admin/videos');
  revalidatePath('/');
  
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

  const videos = await getVideos();
  const video = videos.find(v => v.id === id);
  if (!video) {
    return { message: '未找到视频。' };
  }

  const updatedVideo = {
    ...video,
    ...validatedFields.data,
  };

  await dbUpdateVideo(id, updatedVideo);

  revalidatePath('/admin/videos');
  revalidatePath(`/admin/videos/${id}/edit`);
  revalidatePath('/');

  return { message: '视频更新成功！' };
}

export async function deleteVideoAction(id: string): Promise<FormState> {
    try {
        await dbDeleteVideo(id);
        revalidatePath('/admin/videos');
        revalidatePath('/');
        return { message: '视频删除成功！' };
    } catch (error) {
        return { message: '删除视频失败。' };
    }
}
