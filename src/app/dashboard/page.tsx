// import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
// import { Skeleton } from '@/src/components/ui/skeleton';

// async function getCounts() {
//   // Fetch counts from DB (invoices, stock, etc.)
//   return { invoices: 5, stock: 3, users: 2 }; // Mock
// }

// export default async function DashboardPage() {
//   const counts = await getCounts();

//   return (
//     <div className="space-y-6">
//       <h1 className="text-3xl font-bold">Dashboard</h1>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <Card>
//           <CardHeader>
//             <CardTitle>Invoices</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-2xl">{counts.invoices}</p>
//           </CardContent>
//         </Card>
//         <Card>
//           <CardHeader>
//             <CardTitle>Stock Items</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-2xl">{counts.stock}</p>
//           </CardContent>
//         </Card>
//         <Card>
//           <CardHeader>
//             <CardTitle>Users</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <p className="text-2xl">{counts.users}</p>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }
// src/app/dashboard/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Package, FileText, Users } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-primary-700">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2 border-primary-200 bg-gradient-to-br from-primary-50 to-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Total Invoices</CardTitle>
            <FileText className="h-6 w-6 text-primary-600" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-primary-700">142</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-green-200 bg-gradient-to-br from-green-50 to-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Stock Items</CardTitle>
            <Package className="h-6 w-6 text-green-600" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-700">89</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Users</CardTitle>
            <Users className="h-6 w-6 text-purple-600" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-700">12</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}