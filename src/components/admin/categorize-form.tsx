'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { handleCategorizeVideo, type FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '../ui/badge';
import { Loader2 } from 'lucide-react';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {pending ? '分类中...' : '分类视频'}
    </Button>
  );
}

export function CategorizeForm() {
  const [state, formAction] = useFormState(handleCategorizeVideo, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.issues) {
      toast({
        variant: 'destructive',
        title: state.message,
        description: (
          <ul className="list-disc pl-4 mt-2">
            {state.issues.map((issue, i) => <li key={i}>{issue}</li>)}
          </ul>
        ),
      });
    } else if (state.message && !state.data) {
        toast({ variant: 'destructive', title: '错误', description: state.message });
    }
  }, [state, toast]);

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>AI 视频分类</CardTitle>
          <CardDescription>
            输入视频详细信息，让我们的 AI 建议它应该是免费内容还是付费内容。
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">视频标题</Label>
            <Input id="title" name="title" placeholder="例如，如何制作酸面包" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">视频描述</Label>
            <Textarea id="description" name="description" placeholder="例如，给初学者的分步指南..." required minLength={10} />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
            <SubmitButton />
        </CardFooter>
      </Card>
      {state.data && (
          <Card className="mt-6 border-primary/50">
              <CardHeader>
                  <CardTitle>分类结果</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                  <div>
                      <Label className="text-sm text-muted-foreground">建议类别</Label>
                      <div className='mt-1'>
                        <Badge variant={state.data.category === 'paid' ? 'destructive' : 'secondary' } className="text-base capitalize">
                            {state.data.category === 'paid' ? '付费' : '免费'}
                        </Badge>
                      </div>
                  </div>
                  <div>
                      <Label className="text-sm text-muted-foreground">理由</Label>
                      <p className="text-base text-foreground mt-1">{state.data.reason}</p>
                  </div>
              </CardContent>
          </Card>
      )}
    </form>
  );
}
