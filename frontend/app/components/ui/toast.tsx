'use client';

// DEPRECATED: Replaced by Sonner Toaster. Use `showToast` from AppContext (which uses sonner) instead.

import { Check, AlertCircle } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error';
}

export default function Toast({ message, type = 'success' }: ToastProps) {
  const getStyles = () => {
    if (type === 'success') {
      return {
        container: 'bg-accent/10 border-accent/20',
        text: 'text-foreground',
        icon: 'text-accent',
      };
    }
    return {
      container: 'bg-destructive/10 border-destructive/20',
      text: 'text-destructive',
      icon: 'text-destructive',
    };
  };

  const styles = getStyles();
  const icon =
    type === 'success' ? (
      <Check className="w-4 h-4" />
    ) : (
      <AlertCircle className="w-4 h-4" />
    );

  return (
    <div
      className={`fixed bottom-6 right-6 ${styles.container} border rounded-md p-4 flex items-center gap-3 shadow-lg z-50 animate-in fade-in slide-in-from-bottom-4 duration-300`}
    >
      <div className={styles.icon}>{icon}</div>
      <p className={`text-sm font-medium ${styles.text}`}>{message}</p>
    </div>
  );
}
