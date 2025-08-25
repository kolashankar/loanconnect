import { NextResponse } from 'next/server';
import { storage } from '@/server/storage';

export async function GET() {
  try {
    const links = await storage.getAffiliateLinks();
    return NextResponse.json({ links });
  } catch (error) {
    console.error('Affiliate links fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch affiliate links' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const link = await storage.createAffiliateLink(body);
    return NextResponse.json({ link });
  } catch (error) {
    console.error('Affiliate link creation error:', error);
    return NextResponse.json(
      { error: 'Failed to create affiliate link' },
      { status: 500 }
    );
  }
}