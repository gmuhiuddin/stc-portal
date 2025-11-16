'use client';

import { useState, useEffect } from 'react';
import { verifyToken } from '@/src/lib/auth';

export function useUser() {
  const [user, setUser] = useState<{ id: string; role: 'owner' | 'manager'; username: string } | null>(null);

  useEffect(() => {
    const token = document.cookie.split('; ').find(row => row.startsWith('token='))?.split('=')[1];
    console.log(token);
    
    if (token) {
      try {
        setUser(verifyToken(token));
      } catch {}
    }
  }, []);

  return { user };
}