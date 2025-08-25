import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/server/storage';

export async function GET() {
  try {
    const blogPosts = await storage.getBlogPosts();
    
    return NextResponse.json(
      { 
        success: true, 
        posts: blogPosts 
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Blog posts fetch error:', error);
    
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to fetch blog posts' 
      },
      { status: 500 }
    );
  }
}
