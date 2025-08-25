import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/server/storage';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().optional(),
  loanType: z.string().min(1, 'Loan type is required'),
  amount: z.string().optional(),
  message: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the request body
    const validatedData = contactSchema.parse(body);

    // Create contact record in database
    const contact = await storage.createContact({
      name: validatedData.name,
      email: validatedData.email,
      phone: validatedData.phone || null,
      loanType: validatedData.loanType,
      amount: validatedData.amount || null,
      message: validatedData.message || null,
    });

    return NextResponse.json(
      { 
        success: true, 
        message: 'Contact form submitted successfully',
        contactId: contact.id 
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Contact form submission error:', error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          success: false, 
          message: 'Validation error',
          errors: error.issues 
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to submit contact form' 
      },
      { status: 500 }
    );
  }
}
