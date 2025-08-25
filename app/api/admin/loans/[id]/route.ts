import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { storage } from '@/server/storage';

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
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

    const { status } = await request.json();
    const applicationId = parseInt(params.id);
    
    const updatedApplication = await storage.updateLoanApplicationStatus(applicationId, status);
    
    return NextResponse.json({ application: updatedApplication });
  } catch (error) {
    console.error('Loan application update error:', error);
    return NextResponse.json(
      { error: 'Failed to update loan application' },
      { status: 500 }
    );
  }
}