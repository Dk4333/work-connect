'use client';

import { useAuth } from '@/app/context/auth-context';
import { Button } from '@/components/ui/button';
import { Activity, LogOut, Menu, X, UserCircle } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface AppHeaderProps {
  title?: string;
  showCredits?: boolean;
  credits?: number;
}

export default function AppHeader({
  title,
  showCredits = false,
  credits = 0,
}: AppHeaderProps) {
  const { logout, user } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleProfileClick = () => {
    if (!user?.isAdmin) {
      router.push('/employee/profile');
    }
  };

  return (
    <header className="border-b border-border bg-background sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="WorkConnect Logo"
            width={32}
            height={32}
            className="w-8 h-8"
          />
          <span className="text-md font-bold text-foreground hidden sm:inline">
            <span className="text-primary">TripFactory </span>
            <span className="text-accent">WorkConnect</span>
          </span>
        </div>

        {/* Center Title - Desktop */}
        {/* {title && (
          <div className="hidden md:block text-center flex-1">
            <h2 className="text-sm font-semibold text-foreground">{title}</h2>
          </div>
        )} */}

        {/* Right Section */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Credits Badge */}
          {showCredits && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-muted border border-border rounded-md">
              <span className="text-xs font-medium text-muted-foreground">
                Credits:
              </span>
              <span className="text-sm font-bold text-foreground">
                ₹{credits.toLocaleString()}
              </span>
            </div>
          )}

          {/* User Profile */}
          <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-border">
            {!user?.isAdmin && (
              <Button
                onClick={handleProfileClick}
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground hover:bg-muted"
                title="View Profile"
              >
                <UserCircle className="w-5 h-5" />
              </Button>
            )}
            <div className="w-8 h-8 bg-muted rounded-full border border-border flex items-center justify-center">
              <span className="text-xs font-semibold text-foreground">
                {user?.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-foreground">
                {user?.name}
              </p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <Button
              onClick={logout}
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="sm:hidden p-2 hover:bg-muted rounded-md"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-border p-4 space-y-3">
          {showCredits && (
            <div className="flex items-center justify-between px-3 py-2 bg-muted rounded-md">
              <span className="text-xs font-medium text-muted-foreground">
                Credits:
              </span>
              <span className="text-sm font-bold text-foreground">
                ₹{credits.toLocaleString()}
              </span>
            </div>
          )}
          {!user?.isAdmin && (
            <button
              onClick={() => {
                handleProfileClick();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:bg-muted rounded-md flex items-center gap-2"
            >
              <UserCircle className="w-4 h-4" />
              My Profile
            </button>
          )}
          <button
            onClick={() => {
              logout();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-3 py-2 text-sm text-muted-foreground hover:bg-muted rounded-md flex items-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
