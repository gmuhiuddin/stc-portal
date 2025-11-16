'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface Props {
  children: React.ReactNode;
  allowedRoles?: ('owner' | 'manager')[];
  userRole: 'owner' | 'manager';
}

export default function ProtectedRoute({ children, allowedRoles = ['owner', 'manager'], userRole }: Props) {
  const router = useRouter();

  useEffect(() => {
    if (!allowedRoles.includes(userRole)) {
      router.push('/dashboard');
    }
  }, [userRole, allowedRoles, router]);

  if (!allowedRoles.includes(userRole)) return <div>Access Denied</div>;

  return <>{children}</>;
}