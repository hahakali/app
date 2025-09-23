'use client';
import { logout } from '@/app/login/actions';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export function LogoutButton() {
  return (
    <form action={logout}>
      <Button variant="ghost" size="sm">
        <LogOut className="mr-2 h-4 w-4" />
        退出登录
      </Button>
    </form>
  );
}
