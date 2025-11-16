import Link from 'next/link';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { Badge } from '@/src/components/ui/badge';
import { Upload } from 'lucide-react';

async function getInvoices() {
  // Fetch from /api/invoices/list
  return []; // Mock: [{ _id, invoiceNo, clientName, totalAmount, fbrStatus, createdAt }]
}

export default async function InvoicesListPage() {
  const invoices = await getInvoices();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Invoices</h1>
        <Link href="/dashboard/invoices/create">
          <Button>Create New</Button>
        </Link>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice No</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Total</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((inv) => (
            <TableRow key={inv._id}>
              <TableCell>{inv?.invoiceNo}</TableCell>
              <TableCell>{inv?.clientName}</TableCell>
              <TableCell>{inv?.totalAmount.toFixed(2)}</TableCell>
              <TableCell>
                <Badge variant={inv.fbrStatus === 'success' ? 'default' : 'secondary'}>{inv.fbrStatus}</Badge>
              </TableCell>
              <TableCell>{new Date(inv.createdAt).toLocaleDateString()}</TableCell>
              <TableCell>
                <Link href={`/dashboard/invoices/upload/${inv._id}`}>
                  <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" /> Upload FBR
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}