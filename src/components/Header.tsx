// src/components/Header.tsx
'use client';

import { useUser } from '@/src/hooks/useUser';
import { Avatar, AvatarFallback } from '@/src/components/ui/avatar';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/router';

export default function Header() {
  const { user } = useUser();

  // const router = useRouter();

  const logout = async () => {
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    // router.push('/');
  };

  return (
    <header className="bg-primary-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <span className="text-lg">FBR</span>
          </div>
          Invoice Portal
        </h1>
        {user && (
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarFallback className="bg-primary-700 text-white">
                {user.username[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="hidden sm:block">
              <p className="text-sm font-medium">{user.username}</p>
              <p className="text-xs opacity-80">{user.role}</p>
            </div>
            <button
              onClick={logout}
              className="p-2 hover:bg-primary-700 rounded-lg transition"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}