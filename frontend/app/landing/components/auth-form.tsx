'use client';

import React from 'react';

import { useState } from 'react';
import { useAuth } from '@/app/context/auth-context';
import { useApp } from '@/app/context/app-context';
import { getCookie } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, Lock, Building2 } from 'lucide-react';

interface AuthFormProps {
  isSignUp?: boolean;
}

export default function AuthForm({ isSignUp = false }: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login, signup, user } = useAuth();
  const { setCurrentView, showToast } = useApp();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isSignUp) {
        await signup(email, password, companyName);
        showToast('Account created successfully!', 'success');
      } else {
        await login(email, password);
        showToast('Welcome back!', 'success');
      }

      // Redirect based on user role after successful auth
      // Small delay to allow state to update
      setTimeout(() => {
        const storedUser = getCookie('workconnect_user');
        const currentUser = storedUser ? JSON.parse(storedUser) : {};
        if (currentUser.isAdmin) {
          setCurrentView('ADMIN_DASHBOARD');
        } else {
          setCurrentView('EMPLOYEE_HOME');
        }
      }, 100);
    } catch (error) {
      console.error('Authentication error:', error);
      showToast(
        error instanceof Error ? error.message : 'Authentication failed',
        'error'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 w-full">
      {isSignUp && (
        <div className="space-y-2">
          <Label
            htmlFor="companyName"
            className="text-sm font-medium text-foreground"
          >
            Company Name
          </Label>
          <div className="relative">
            <Building2 className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              id="companyName"
              type="text"
              placeholder="Your Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required={isSignUp}
              className="pl-10 h-10 bg-background border-input text-foreground placeholder:text-muted-foreground focus:bg-background"
            />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium text-foreground">
          Work Email Address
        </Label>
        <div className="relative">
          <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="your.email@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="pl-10 h-10 bg-background border-input text-foreground placeholder:text-muted-foreground focus:bg-background"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label
          htmlFor="password"
          className="text-sm font-medium text-foreground"
        >
          Password
        </Label>
        <div className="relative">
          <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="pl-10 h-10 bg-background border-input text-foreground placeholder:text-muted-foreground focus:bg-background"
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-10 bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50"
      >
        {isLoading ? 'Loading...' : isSignUp ? 'Create Account' : 'Sign In'}
      </Button>

      {!isSignUp && (
        <p className="text-xs text-center text-muted-foreground">
          First time? Sign up as admin to create your company workspace.
        </p>
      )}
    </form>
  );
}
