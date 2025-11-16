'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Skeleton } from '@/src/components/ui/skeleton';
import { toast } from 'sonner';
import StockTable from '@/src/components/StockTable';
import { useUser } from '@/src/hooks/useUser';

interface Stock {
  _id: string;
  materialName: string;
  size: string;
  weight: number;
  quantity: number;
  updatedAt: string;
}

export default function StockPage() {
  const { user } = useUser();
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newStock, setNewStock] = useState({
    materialName: '',
    size: '',
    weight: 0,
    quantity: 0,
  });

  // Fetch stock on mount
  useEffect(() => {
    const fetchStock = async () => {
      if (!user) return;
      try {
        const res = await fetch('/api/stock/list');
        if (!res.ok) throw new Error('Failed to fetch stock');
        const data = await res.json();
        setStocks(data);
      } catch (err: any) {
        toast.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStock();
  }, [user]);

  const handleAddStock = async () => {
    if (!user) return toast.error('Not authenticated');
    if (!newStock.materialName || !newStock.size || newStock.quantity <= 0) {
      return toast.error('Please fill all fields');
    }

    setSaving(true);
    try {
      const res = await fetch('/api/stock/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStock),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to add stock');
      }

      const added = await res.json();
      setStocks((prev) => [...prev, added]);
      toast.success('Stock added successfully');

      // Reset form
      setNewStock({ materialName: '', size: '', weight: 0, quantity: 0 });
    } catch (err: any) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateStock = async (updated: Stock) => {
    if (!user) return;

    try {
      const res = await fetch('/api/stock/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to update stock');
      }

      const saved = await res.json();
      setStocks((prev) => prev.map((s) => (s._id === saved._id ? saved : s)));
      toast.success('Stock updated');
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Stock Management</h1>
        <Card>
          <CardHeader>
            <Skeleton className="h-8 w-40" />
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-10" />
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <Skeleton className="h-64 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Stock Management</h1>

      {/* Add New Stock */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Stock</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <Label>Material Name</Label>
            <Input
              value={newStock.materialName}
              onChange={(e) => setNewStock({ ...newStock, materialName: e.target.value })}
              placeholder="e.g., MS Sheet"
            />
          </div>
          <div>
            <Label>Size</Label>
            <Input
              value={newStock.size}
              onChange={(e) => setNewStock({ ...newStock, size: e.target.value })}
              placeholder="e.g., 4x8"
            />
          </div>
          <div>
            <Label>Weight (kg)</Label>
            <Input
              type="number"
              value={newStock.weight}
              onChange={(e) => setNewStock({ ...newStock, weight: parseFloat(e.target.value) || 0 })}
              placeholder="0"
            />
          </div>
          <div className="flex items-end space-x-2">
            <Input
              type="number"
              value={newStock.quantity}
              onChange={(e) => setNewStock({ ...newStock, quantity: parseInt(e.target.value) || 0 })}
              placeholder="Qty"
              className="flex-1"
            />
            <Button onClick={handleAddStock} disabled={saving}>
              {saving ? 'Adding...' : 'Add'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stock Table */}
      <StockTable stocks={stocks} onEdit={handleUpdateStock} />
    </div>
  );
}