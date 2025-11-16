'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import InvoiceForm from '@/src/components/InvoiceForm';
import { useUser } from '@/src/hooks/useUser'; // Assume a hook for user from cookie

export default function CreateInvoicePage() {
  const router = useRouter();
  const { user } = useUser(); // { id, role }

  const handleSubmit = async (data: any) => {
    const res = await fetch('/api/invoices/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, createdBy: user?.id }),
    });
    if (res.ok) {
      router.push('/dashboard/invoices/list');
    }
  };

  return <InvoiceForm onSubmit={handleSubmit} />;
}