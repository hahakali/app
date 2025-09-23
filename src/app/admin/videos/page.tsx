import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { videosWithPosters as videos } from '@/lib/videos';
import { PlusCircle, MoreHorizontal, Pencil, Trash2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
  

export default function VideosPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="flex items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">视频管理</h1>
          <p className="text-muted-foreground">在这里管理您的所有视频。</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/admin/videos/new">
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              添加新视频
            </Button>
          </Link>
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {videos.map((video) => (
          <Card key={video.id} className="group relative">
            <CardHeader className="p-0">
                <div className="relative aspect-video overflow-hidden rounded-t-lg">
                    <Image
                        src={video.posterUrl}
                        alt={video.title}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                    />
                </div>
            </CardHeader>
            <CardContent className="p-4">
                <div className="flex items-start justify-between">
                    <h3 className="text-lg font-semibold leading-tight pr-2">{video.title}</h3>
                    <Badge variant={video.type === 'paid' ? 'destructive' : 'secondary'} className="capitalize shrink-0">
                        {video.type === 'paid' ? '付费' : '免费'}
                    </Badge>
                </div>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{video.description}</p>
            </CardContent>
            <div className="absolute top-2 right-2">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                    <Button variant="secondary" size="icon" className="h-7 w-7">
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                    <Link href={`/admin/videos/${video.id}/edit`}>
                        <DropdownMenuItem>
                            <Pencil className="mr-2 h-4 w-4" />
                            编辑
                        </DropdownMenuItem>
                    </Link>
                    <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        删除
                    </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
