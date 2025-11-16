'use client';

import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { Alert, AlertDescription } from '@/src/components/ui/alert';

export default function UploadInvoicePage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const handleUpload = async () => {
    setLoading(true);
    const res = await fetch('/api/invoices/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setStatus('success');
      router.refresh();
    } else {
      setStatus('failed');
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <Button onClick={handleUpload} disabled={loading} className="w-full">
          {loading ? 'Uploading...' : 'Upload to FBR'}
        </Button>
        {status && (
          <Alert className="mt-4" variant={status === 'success' ? 'default' : 'destructive'}>
            <AlertDescription>{status === 'success' ? 'Uploaded successfully!' : 'Upload failed'}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}