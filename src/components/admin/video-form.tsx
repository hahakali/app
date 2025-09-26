'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import type { FormState } from '@/app/actions';
import { useRouter } from 'next/navigation';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import type { Video } from '@/lib/types';
import Link from 'next/link';

interface VideoFormProps {
  action: (prevState: FormState, formData: FormData) => Promise<FormState>;
  video?: Video;
  isEdit?: boolean;
}

const initialState: FormState = {
  message: '',
};

function SubmitButton({ isEdit }: { isEdit?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {isEdit ? (pending ? '保存中...' : '保存更改') : (pending ? '添加中...' : '添加视频')}
    </Button>
  );
}

export function VideoForm({ action, video, isEdit = false }: VideoFormProps) {
  const [state, formAction] = useFormState(action, initialState);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    if (state.message) {
      if (state.issues && state.issues.length > 0) {
        toast({
          variant: 'destructive',
          title: state.message,
          description: (
            <ul className="list-disc pl-4 mt-2">
              {state.issues.map((issue, i) => <li key={i}>{issue}</li>)}
            </ul>
          ),
        });
      } else if (state.message.includes('失败')) {
        toast({
          variant: 'destructive',
          title: '错误',
          description: state.message
        });
      }
      else {
        toast({ title: "成功", description: state.message });
        if (state.message.includes('成功')) {
            router.push('/admin/videos');
            router.refresh();
        }
      }
    }
  }, [state, toast, router]);

  return (
    <form action={formAction}>
        <Card>
            <CardHeader>
            <CardTitle>{isEdit ? '编辑视频' : '添加新视频'}</CardTitle>
            <CardDescription>
                {isEdit ? '更新视频的详细信息。' : '上传新视频并填写其详细信息。'}
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
            {!isEdit && (
                <div className="space-y-2">
                    <Label htmlFor="videoFile">视频文件</Label>
                    <Input id="videoFile" name="videoFile" type="file" accept="video/mp4,video/webm,video/ogg" required />
                    <p className="text-xs text-muted-foreground">最大 500MB。支持 MP4, WebM, OGG。</p>
                </div>
            )}
            <div className="space-y-2">
                <Label htmlFor="title">标题</Label>
                <Input id="title" name="title" placeholder="视频标题" defaultValue={video?.title} required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="description">描述</Label>
                <Textarea id="description" name="description" placeholder="视频描述" defaultValue={video?.description} required />
            </div>
            <div className="space-y-2">
                <Label>类型</Label>
                <RadioGroup name="type" defaultValue={video?.type || 'free'} className="flex gap-4 pt-2">
                    <div className="flex items-center space-x-2">
                    <RadioGroupItem value="free" id="r1" />
                    <Label htmlFor="r1">免费</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                    <RadioGroupItem value="paid" id="r2" />
                    <Label htmlFor="r2">付费</Label>
                    </div>
                </RadioGroup>
            </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Link href="/admin/videos">
                <Button variant="ghost">取消</Button>
              </Link>
              <SubmitButton isEdit={isEdit} />
            </CardFooter>
        </Card>
    </form>
  );
}
