import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function setCookie(
  name: string,
  value: string,
  options?: { days?: number; path?: string }
) {
  if (typeof document === 'undefined') return;

  let expires = '';
  if (options?.days) {
    const date = new Date();
    date.setTime(date.getTime() + options.days * 24 * 60 * 60 * 1000);
    expires = '; expires=' + date.toUTCString();
  }

  const path = options?.path ?? '/';
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(
    value || ''
  )}${expires}; path=${path}`;
}

export function getCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;

  const cookies = document.cookie ? document.cookie.split('; ') : [];
  for (const cookie of cookies) {
    const [cookieName, ...rest] = cookie.split('=');
    if (decodeURIComponent(cookieName) === name) {
      return decodeURIComponent(rest.join('='));
    }
  }

  return null;
}

export function deleteCookie(name: string, path = '/') {
  if (typeof document === 'undefined') return;
  document.cookie = `${encodeURIComponent(
    name
  )}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}`;
}
