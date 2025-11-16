'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Loader2, Edit2, Check, X } from 'lucide-react';
import { toast } from 'sonner';

interface StockItem {
  _id: string;
  materialName: string;
  size: string;
  weight: number;
  quantity: number;
  updatedAt: string;
}

interface Props {
  stocks: StockItem[];
  onEdit?: (stock: StockItem) => Promise<void>;
}

export default function StockTable({ stocks, onEdit }: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<StockItem>>({});
  const [saving, setSaving] = useState(false);

  const startEdit = (stock: StockItem) => {
    setEditingId(stock._id);
    setEditForm({
      materialName: stock.materialName,
      size: stock.size,
      weight: stock.weight,
      quantity: stock.quantity,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = async () => {
    if (!editingId || !onEdit) return;

    const updated = {
      _id: editingId,
      ...editForm,
    } as StockItem;

    setSaving(true);
    try {
      await onEdit(updated);
      toast.success('Stock updated');
      cancelEdit();
    } catch (err: any) {
      toast.error(err.message || 'Failed to update');
    } finally {
      setSaving(false);
    }
  };

  if (stocks.length === 0) {
    return <p className="text-muted-foreground text-center py-8">No stock items found.</p>;
  }

  return (
    <div className="space-y-4">
      {/* Mobile Cards */}
      {stocks.map((stock) => {
        const isEditing = editingId === stock._id;

        return (
          <Card key={stock._id} className="md:hidden">
            <CardHeader>
              <CardTitle className="flex justify-between items-start">
                {isEditing ? (
                  <Input
                    value={editForm.materialName || ''}
                    onChange={(e) => setEditForm({ ...editForm, materialName: e.target.value })}
                    className="h-8"
                  />
                ) : (
                  <span>{stock.materialName} - {stock.size}</span>
                )}
                <Badge variant={stock.quantity > 0 ? 'default' : 'secondary'}>
                  {stock.quantity} {stock.quantity === 1 ? 'unit' : 'units'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {isEditing ? (
                <>
                  <div>
                    <label className="text-xs font-medium">Size</label>
                    <Input
                      value={editForm.size || ''}
                      onChange={(e) => setEditForm({ ...editForm, size: e.target.value })}
                      className="h-8"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs font-medium">Weight (kg)</label>
                      <Input
                        type="number"
                        value={editForm.weight || 0}
                        onChange={(e) => setEditForm({ ...editForm, weight: parseFloat(e.target.value) || 0 })}
                        className="h-8"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium">Quantity</label>
                      <Input
                        type="number"
                        value={editForm.quantity || 0}
                        onChange={(e) => setEditForm({ ...editForm, quantity: parseInt(e.target.value) || 0 })}
                        className="h-8"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm">Weight: <strong>{stock.weight} kg</strong></p>
                  <p className="text-sm text-muted-foreground">
                    Updated: {new Date(stock.updatedAt).toLocaleDateString('en-GB')}
                  </p>
                </>
              )}

              <div className="flex gap-2">
                {isEditing ? (
                  <>
                    <Button
                      size="sm"
                      onClick={saveEdit}
                      disabled={saving}
                      className="flex-1"
                    >
                      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    </Button>
                    <Button size="sm" variant="outline" onClick={cancelEdit} className="flex-1">
                      <X className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  onEdit && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => startEdit(stock)}
                      className="w-full"
                    >
                      <Edit2 className="h-4 w-4 mr-1" /> Edit
                    </Button>
                  )
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}

      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Material</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Weight (kg)</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stocks.map((stock) => {
              const isEditing = editingId === stock._id;

              return (
                <TableRow key={stock._id}>
                  <TableCell>
                    {isEditing ? (
                      <Input
                        value={editForm.materialName || ''}
                        onChange={(e) => setEditForm({ ...editForm, materialName: e.target.value })}
                        className="h-8"
                      />
                    ) : (
                      stock.materialName
                    )}
                  </TableCell>
                  <TableCell>
                    {isEditing ? (
                      <Input
                        value={editForm.size || ''}
                        onChange={(e) => setEditForm({ ...editForm, size: e.target.value })}
                        className="h-8"
                      />
                    ) : (
                      stock.size
                    )}
                  </TableCell>
                  <TableCell>
                    {isEditing ? (
                      <Input
                        type="number"
                        value={editForm.weight || 0}
                        onChange={(e) => setEditForm({ ...editForm, weight: parseFloat(e.target.value) || 0 })}
                        className="h-8 w-20"
                      />
                    ) : (
                      stock.weight
                    )}
                  </TableCell>
                  <TableCell>
                    {isEditing ? (
                      <Input
                        type="number"
                        value={editForm.quantity || 0}
                        onChange={(e) => setEditForm({ ...editForm, quantity: parseInt(e.target.value) || 0 })}
                        className="h-8 w-20"
                      />
                    ) : (
                      <Badge variant={stock.quantity > 0 ? 'default' : 'secondary'}>
                        {stock.quantity}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {new Date(stock.updatedAt).toLocaleDateString('en-GB')}
                  </TableCell>
                  <TableCell className="text-right">
                    {isEditing ? (
                      <div className="flex justify-end gap-1">
                        <Button
                          size="sm"
                          onClick={saveEdit}
                          disabled={saving}
                        >
                          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                        </Button>
                        <Button size="sm" variant="outline" onClick={cancelEdit}>
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      onEdit && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEdit(stock)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                      )
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}