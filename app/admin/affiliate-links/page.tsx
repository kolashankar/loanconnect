import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { AffiliateLinksManagement } from './components/affiliate-links-management';

export default async function AdminAffiliateLinksPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/auth/sign-in');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex h-screen bg-gray-100">
        <div className="flex-1 flex flex-col">
          <main className="flex-1 overflow-auto p-6">
            <AffiliateLinksManagement />
          </main>
        </div>
      </div>
    </div>
  );
}