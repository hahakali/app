'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

type FormState = {
  message: string;
  success: boolean;
};

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export async function login(prevState: FormState, formData: FormData): Promise<FormState> {
  const password = formData.get('password');

  if (!ADMIN_PASSWORD) {
    // This case should ideally not be hit if middleware is configured correctly,
    // but as a fallback, we allow login if no password is set.
    return { message: '登录成功（未设置密码）。', success: true };
  }

  if (password === ADMIN_PASSWORD) {
    cookies().set('swipestream_auth', ADMIN_PASSWORD, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    return { message: '登录成功！', success: true };
  } else {
    return { message: '密码错误。', success: false };
  }
}

export async function logout() {
  cookies().delete('swipestream_auth');
  redirect('/login');
}
