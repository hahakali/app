import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Video } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight mb-6 font-headline">管理后台</h1>
      <p className="text-muted-foreground mb-8">
        欢迎来到 SwipeStream 管理面板。在这里管理您的内容。
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="flex flex-col">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Video className="h-8 w-8 text-primary" />
              <CardTitle className="text-xl">视频管理</CardTitle>
            </div>
            <CardDescription className="pt-2">添加、编辑、删除和管理您的所有视频内容。</CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p className="text-sm text-muted-foreground">控制哪些视频是免费的，哪些是需要付费的高级内容。</p>
          </CardContent>
          <CardFooter>
            <Link href="/admin/videos" className="w-full">
              <Button className="w-full">
                管理视频 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
