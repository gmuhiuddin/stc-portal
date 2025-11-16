import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyToken } from '@/src/lib/auth';
import Sidebar from '@/src/components/Sidebar';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const token = (await cookieStore).get('token')?.value;

  if (!token) {
    redirect('/(auth)/login');
  }

  let user;
  try {
    user = verifyToken(token);
  } catch {
    redirect('/(auth)/login');
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar role={user.role} />
      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  );
}