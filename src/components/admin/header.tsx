import Link from 'next/link';
import { Clapperboard } from 'lucide-react';
import { LogoutButton } from './logout-button';

export default function AdminHeader() {
  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
      <nav className="flex w-full flex-row items-center gap-5 text-sm">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold md:text-base mr-4">
          <Clapperboard className="h-6 w-6 text-primary" />
          <span className="font-headline text-foreground">SwipeStream</span>
        </Link>
        <Link href="/admin" className="text-muted-foreground transition-colors hover:text-foreground font-medium">
          仪表盘
        </Link>
        <Link href="/admin/videos" className="text-muted-foreground transition-colors hover:text-foreground font-medium">
          视频管理
        </Link>
        <div className="ml-auto">
            <LogoutButton />
        </div>
      </nav>
    </header>
  );
}
