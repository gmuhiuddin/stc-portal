'use client';

import { useState } from 'react';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import { Trash2 } from 'lucide-react';

interface Item {
  material: string;
  size: string;
  weight: number;
  rate: number;
  total: number;
}

export default function InvoiceForm({ onSubmit, initialData = null }: { onSubmit: (data: any) => void; initialData?: any }) {
  const [clientName, setClientName] = useState(initialData?.clientName || '');
  const [invoiceNo, setInvoiceNo] = useState(initialData?.invoiceNo || '');
  const [items, setItems] = useState<Item[]>(initialData?.items || [{ material: '', size: '', weight: 0, rate: 0, total: 0 }]);
  const [totalAmount, setTotalAmount] = useState(initialData?.totalAmount || 0);

  const updateItem = (index: number, field: keyof Item, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    if (field === 'weight' || field === 'rate') {
      newItems[index].total = (newItems[index].weight || 0) * (newItems[index].rate || 0);
    }
    setItems(newItems);
    setTotalAmount(newItems.reduce((sum, item) => sum + item.total, 0));
  };

  const addItem = () => setItems([...items, { material: '', size: '', weight: 0, rate: 0, total: 0 }]);

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    setItems(newItems);
    setTotalAmount(newItems.reduce((sum, item) => sum + item.total, 0));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ invoiceNo, clientName, items: items.filter(i => i.material && i.size), totalAmount });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-lg">
      <CardHeader>
        <CardTitle>Invoice Details</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Invoice No</Label>
              <Input value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} required />
            </div>
            <div>
              <Label>Client Name</Label>
              <Input value={clientName} onChange={(e) => setClientName(e.target.value)} required />
            </div>
          </div>
          {items.map((item, index) => (
            <Card key={index} className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-2 items-end">
                <div>
                  <Label>Material</Label>
                  <Input value={item.material} onChange={(e) => updateItem(index, 'material', e.target.value)} required />
                </div>
                <div>
                  <Label>Size</Label>
                  <Input value={item.size} onChange={(e) => updateItem(index, 'size', e.target.value)} required />
                </div>
                <div>
                  <Label>Weight</Label>
                  <Input type="number" value={item.weight} onChange={(e) => updateItem(index, 'weight', parseFloat(e.target.value) || 0)} required />
                </div>
                <div>
                  <Label>Rate</Label>
                  <Input type="number" value={item.rate} onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)} required />
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold">Total: {item.total.toFixed(2)}</span>
                  <Button type="button" variant="destructive" size="icon" onClick={() => removeItem(index)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
          <Button type="button" variant="outline" onClick={addItem} className="w-full">
            Add Item
          </Button>
          <div className="text-right">
            <Label className="text-lg font-bold">Total Amount: {totalAmount.toFixed(2)}</Label>
          </div>
          <Button type="submit" className="w-full">Save Invoice</Button>
        </form>
      </CardContent>
    </Card>
  );
}