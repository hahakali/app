'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { login } from '@/app/login/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

type FormState = {
  message: string;
  success: boolean;
};

const initialState: FormState = {
  message: '',
  success: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="animate-spin" /> : '登录'}
    </Button>
  );
}

export default function LoginForm() {
  const [state, formAction] = useFormState(login, initialState);
  const searchParams = useSearchParams();
  const router = useRouter();
  const [error, setError] = useState('');

  useEffect(() => {
    if (state.success) {
      const nextUrl = searchParams.get('next') || '/admin';
      router.replace(nextUrl);
    } else if (state.message) {
      setError(state.message);
    }
  }, [state, searchParams, router]);

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>登录</CardTitle>
          <CardDescription>请输入您的管理员密码。</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password">密码</Label>
            <Input id="password" name="password" type="password" required />
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </Card>
    </form>
  );
}
