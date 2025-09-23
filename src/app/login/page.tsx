import LoginForm from '@/components/login-form';

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold tracking-tight text-center mb-2 font-headline text-primary">
          SwipeStream
        </h1>
        <p className="text-center text-muted-foreground mb-6">管理后台登录</p>
        <LoginForm />
      </div>
    </div>
  );
}
