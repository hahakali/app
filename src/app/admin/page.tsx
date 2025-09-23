import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">管理后台</h1>
      <p className="text-muted-foreground mb-8">
        欢迎来到 SwipeStream 管理面板。在这里管理您的内容和工具。
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Bot className="h-8 w-8 text-primary" />
              <CardTitle className="text-xl">AI 视频分类</CardTitle>
            </div>
            <CardDescription className="pt-2">使用 AI 根据视频的标题和描述自动建议视频应该是免费还是付费。</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">该工具通过提供即时、AI驱动的建议，帮助简化内容变现策略。</p>
          </CardContent>
          <CardFooter>
            <Link href="/admin/categorize" className="w-full">
              <Button className="w-full">
                前往工具 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
