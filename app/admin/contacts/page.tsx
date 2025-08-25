import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { ContactsManagement } from './components/contacts-management';

export default async function AdminContactsPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/auth/sign-in');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <ContactsManagement />
      </div>
    </div>
  );
}