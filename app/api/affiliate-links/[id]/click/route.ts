import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/server/storage';

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const linkId = parseInt(params.id);
    await storage.incrementAffiliateLinkClicks(linkId);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Click tracking error:', error);
    return NextResponse.json(
      { error: 'Failed to track click' },
      { status: 500 }
    );
  }
}