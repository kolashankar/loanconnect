import { NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { storage } from '@/server/storage';

export async function GET() {
  try {
    const { userId, sessionClaims } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user has admin role
    const isAdmin = (sessionClaims?.metadata as any)?.role === 'admin' || 
                    (sessionClaims?.publicMetadata as any)?.role === 'admin';

    if (!isAdmin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const applications = await storage.getAllLoanApplications();
    
    return NextResponse.json({ applications });
  } catch (error) {
    console.error('Admin loans fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch loan applications' },
      { status: 500 }
    );
  }
}