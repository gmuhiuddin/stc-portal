// 'use client';

// import Link from 'next/link';
// import { useRouter } from 'next/navigation';
// import { Button } from '@/src/components/ui/button';
// import { Sheet, SheetContent, SheetTrigger } from '@/src/components/ui/sheet';
// import { Menu, LogOut } from 'lucide-react';
// import { usePathname } from 'next/navigation';

// interface Props {
//   role: 'owner' | 'manager';
// }

// export default function Sidebar({ role }: Props) {
//   const router = useRouter();
//   const pathname = usePathname();

//   const menuItems = [
//     { href: '/dashboard', label: 'Dashboard' },
//     { href: '/dashboard/invoices/list', label: 'Invoices' },
//     { href: '/dashboard/invoices/create', label: 'Create Invoice' },
//     { href: '/dashboard/stock', label: 'Stock' },
//     ...(role === 'owner' ? [
//       { href: '/dashboard/users', label: 'Users' },
//       { href: '/dashboard/activity', label: 'Activity' },
//     ] : []),
//   ];

//   const handleLogout = async () => {
//     document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
//     router.push('/');
//   };

//   const navContent = (
//     <div className="flex flex-col h-full bg-background p-4 space-y-2">
//       <h1 className="text-xl font-bold text-foreground mb-6">Steel Trading Co.</h1>
//       <nav className="flex-1 space-y-1">
//         {menuItems.map((item) => (
//           <Link
//             key={item.href}
//             href={item.href}
//             className={`block py-2 px-3 rounded-md ${
//               pathname === item.href
//                 ? 'bg-primary text-primary-foreground'
//                 : 'text-muted-foreground hover:bg-accent hover:text-foreground'
//             }`}
//           >
//             {item.label}
//           </Link>
//         ))}
//       </nav>
//       <Button variant="destructive" onClick={handleLogout} className="w-full">
//         <LogOut className="mr-2 h-4 w-4" />
//         Logout
//       </Button>
//     </div>
//   );

//   return (
//     <>
//       <aside className="hidden md:block w-64 border-r bg-background">
//         {navContent}
//       </aside>
//       <Sheet>
//         <SheetTrigger asChild>
//           <Button variant="outline" size="icon" className="md:hidden fixed top-4 left-4 z-50">
//             <Menu className="h-5 w-5" />
//           </Button>
//         </SheetTrigger>
//         <SheetContent side="left" className="p-0 w-64">
//           {navContent}
//         </SheetContent>
//       </Sheet>
//     </>
//   );
// }
// src/components/Sidebar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, FileText, Package, Users, LogOut } from 'lucide-react';
import { useUser } from '@/src/hooks/useUser';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/dashboard/invoices/list', label: 'Invoices', icon: FileText },
  { href: '/dashboard/stock', label: 'Stock', icon: Package },
  { href: '/dashboard/users/list', label: 'Users', icon: Users, ownerOnly: true },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useUser();

  return (
    <aside className="w-64 bg-white border-r border-border hidden md:block">
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          if (item.ownerOnly && user?.role !== 'owner') return null;
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-primary-100 text-primary-700 font-medium shadow-sm'
                  : 'text-gray-700 hover:bg-primary-50'
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}