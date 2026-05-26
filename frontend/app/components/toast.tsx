'use client';

// DEPRECATED: Replaced by Sonner Toaster. Use `showToast` from AppContext (which uses sonner) instead.

import { Check, AlertCircle } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
}

export default function Toast({ message, type = 'success' }: ToastProps) {
  const bgColor =
    type === 'success'
      ? 'bg-emerald-50 border-emerald-200'
      : 'bg-red-50 border-red-200';
  const textColor = type === 'success' ? 'text-emerald-900' : 'text-red-900';
  const icon =
    type === 'success' ? (
      <Check className="w-4 h-4" />
    ) : (
      <AlertCircle className="w-4 h-4" />
    );

  return (
    <div
      className={`fixed bottom-6 right-6 ${bgColor} border rounded-md p-4 flex items-center gap-3 shadow-lg z-50 animate-in fade-in slide-in-from-bottom-4 duration-300`}
    >
      <div className={type === 'success' ? 'text-emerald-600' : 'text-red-600'}>
        {icon}
      </div>
      <p className={`text-sm font-medium ${textColor}`}>{message}</p>
    </div>
  );
}
