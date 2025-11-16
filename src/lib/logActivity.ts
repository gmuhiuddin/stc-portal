import dbConnect from './mongodb';
import Activity from '@/src/models/Activity';

export async function logActivity(userId: string, action: string, details: any = {}) {
  await dbConnect();
  await Activity.create({
    userId,
    action,
    details,
    timestamp: new Date(),
  });
}