import ActivityTable from '@/src/components/ActivityTable';

async function getActivities() {
  // Fetch from /api/activity/log
  return []; // Mock
}

export default async function ActivityPage() {
  const activities = await getActivities();
  return <ActivityTable activities={activities} />;
}