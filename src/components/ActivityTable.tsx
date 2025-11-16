// Similar to StockTable, but columns: User, Action, Details, Timestamp
'use client';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { Card, CardContent } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';

interface ActivityItem {
  _id: string;
  userId: { username: string };
  action: string;
  details: any;
  timestamp: Date;
}

interface Props {
  activities: ActivityItem[];
}

export default function ActivityTable({ activities }: Props) {
  if (activities.length === 0) return <p className="text-muted-foreground">No activity logs.</p>;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>User</TableHead>
          <TableHead>Action</TableHead>
          <TableHead>Details</TableHead>
          <TableHead>Timestamp</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {activities.map((act) => (
          <TableRow key={act._id}>
            <TableCell>{act.userId.username}</TableCell>
            <TableCell>
              <Badge variant={act.action.includes('created') ? 'default' : 'secondary'}>{act.action}</Badge>
            </TableCell>
            <TableCell>{JSON.stringify(act.details)}</TableCell>
            <TableCell>{new Date(act.timestamp).toLocaleString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}