'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/src/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/src/components/ui/table';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Badge } from '@/src/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/src/components/ui/dialog';
import { toast } from 'sonner';
import { useUser } from '@/src/hooks/useUser';
import { Trash2, UserPlus } from 'lucide-react';

interface User {
  _id: string;
  username: string;
  email: string;
  role: 'owner' | 'manager';
}

interface UserTableProps {
  users: User[];
  onAddUser: (username: string, email: string) => Promise<any>;
  onDeleteUser: (id: string) => Promise<void>;
}

export default function UserTable({ users, onAddUser, onDeleteUser }: UserTableProps) {
  const { user: currentUser } = useUser();
  const [addOpen, setAddOpen] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAdd = async () => {
    if (!newUsername || !newEmail) {
      toast.error('Please fill both fields');
      return;
    }

    setLoading(true);
    try {
      await onAddUser(newUsername, newEmail);
      toast.success('User created! Password email sent.');
      setNewUsername('');
      setNewEmail('');
      setAddOpen(false);
    } catch (err: any) {
      toast.error(err.message || 'Failed to add user');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await onDeleteUser(id);
        toast.success('User deleted');
      } catch (err: any) {
        toast.error(err.message || 'Failed to delete');
      }
    }
  };

  const isCurrentOwner = currentUser?.role === 'owner';
  const currentUserId = currentUser?.id;

  return (
    <div className="space-y-6">
      {/* Add User Button */}
      {isCurrentOwner && (
        <div className="flex justify-end">
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New User</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <Label>Username</Label>
                  <Input
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    placeholder="manager123"
                  />
                </div>
                <div>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="user@steel.com"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setAddOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAdd} disabled={loading}>
                    {loading ? 'Adding...' : 'Add User'}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
        </CardHeader>
        <CardContent>
          {users?.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Username</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    {isCurrentOwner && <TableHead className="text-right">Actions</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users?.map((user) => {
                    const isSelf = user._id === currentUserId;
                    const canDelete = isCurrentOwner && !isSelf;

                    return (
                      <TableRow key={user._id}>
                        <TableCell className="font-medium">
                          {user.username}
                          {isSelf && <Badge variant="secondary" className="ml-2">You</Badge>}
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={user.role === 'owner' ? 'default' : 'secondary'}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        {isCurrentOwner && (
                          <TableCell className="text-right">
                            {canDelete ? (
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => handleDelete(user._id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            ) : (
                              <span className="text-xs text-muted-foreground">
                                {isSelf ? '—' : 'Owner'}
                              </span>
                            )}
                          </TableCell>
                        )}
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}