import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { UserDashboard } from './components/user-dashboard';

export default async function DashboardPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/auth/sign-in');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <UserDashboard />
    </div>
  );
}