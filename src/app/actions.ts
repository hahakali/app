'use server';

import {z} from 'zod';
import { addVideo as dbAddVideo, updateVideo as dbUpdateVideo, deleteVideo as dbDeleteVideo } from '@/lib/videos';
import { revalidatePath } from 'next/cache';

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
};

const MAX_FILE_SIZE = 500 * 1024 * 1024; // 500 MB
const ACCEPTED_VIDEO_TYPES = ["video/mp4", "video/webm", "video/ogg"];

const addVideoSchema = z.object({
  title: z.string().min(3, '标题必须至少包含 3 个字符。'),
  description: z.string().min(10, '描述必须至少包含 10 个字符。'),
  type: z.enum(['free', 'paid']),
  videoFile: z
    .instanceof(File)
    .refine((file) => file.size > 0, '请选择一个视频文件。')
    .refine((file) => file.size <= MAX_FILE_SIZE, `文件大小不能超过 500MB。`)
    .refine(
      (file) => ACCEPTED_VIDEO_TYPES.includes(file.type),
      "只支持 .mp4, .webm, 和 .ogg 格式。"
    ),
});

const editVideoSchema = z.object({
  title: z.string().min(3, '标题必须至少包含 3 个字符。'),
  description: z.string().min(10, '描述必须至少包含 10 个字符。'),
  type: z.enum(['free', 'paid']),
});

export async function addVideo(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = addVideoSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    type: formData.get('type'),
    videoFile: formData.get('videoFile'),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    const allIssues = Object.values(fieldErrors).flat();
    return {
      message: '验证失败。',
      issues: allIssues,
    };
  }

  try {
    const newVideoData = { 
        ...validatedFields.data, 
        posterId: 'poster1' // Default poster, can be made dynamic later
    };
    await dbAddVideo(newVideoData);
  } catch(error) {
    console.error("Error adding video:", error);
    return { message: '添加视频失败。服务器错误。' };
  }


  revalidatePath('/admin/videos');
  revalidatePath('/');
  
  return { message: '视频添加成功！' };
}

export async function editVideo(id: string, prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = editVideoSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description'),
    type: formData.get('type'),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    const allIssues = Object.values(fieldErrors).flat();
    return {
      message: '验证失败。',
      issues: allIssues,
    };
  }
  
  try {
    await dbUpdateVideo(id, validatedFields.data);
  } catch (error) {
    console.error(`Error updating video ${id}:`, error);
    return { message: '更新视频失败。服务器错误。' };
  }


  revalidatePath('/admin/videos');
  revalidatePath(`/admin/videos/${id}/edit`);
  revalidatePath('/');

  return { message: '视频更新成功！' };
}

export async function deleteVideoAction(id: string): Promise<FormState> {
    try {
        const success = await dbDeleteVideo(id);
        if (!success) {
            return { message: '删除视频失败，未找到该视频。' };
        }
        revalidatePath('/admin/videos');
        revalidatePath('/');
        return { message: '视频删除成功！' };
    } catch (error) {
        console.error(`Error deleting video ${id}:`, error);
        return { message: '删除视频失败。服务器错误。' };
    }
}
