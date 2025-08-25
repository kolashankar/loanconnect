import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { LoansManagement } from './components/loans-management';

export default async function AdminLoansPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/auth/sign-in');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <LoansManagement />
      </div>
    </div>
  );
}