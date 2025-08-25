import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { AdminDashboard } from './components/admin-dashboard';

export default async function AdminPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/auth/sign-in');
  }

  // For development, allow any authenticated user to access admin
  // In production, you would check for admin role here
  
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminDashboard />
    </div>
  );
}