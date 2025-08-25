import { redirect } from 'next/navigation';
import { auth } from '@clerk/nextjs/server';
import { DocumentUpload } from './components/document-upload';

export default async function DocumentsPage() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/auth/sign-in');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Document Center
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              Securely upload and manage your loan application documents. All files are encrypted and stored safely.
            </p>
          </div>
        </div>
      </section>

      {/* Upload Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <DocumentUpload />
        </div>
      </section>
    </div>
  );
}