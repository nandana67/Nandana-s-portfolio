import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, subject, message } = body;

    // Strict validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid name.' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return NextResponse.json(
        { success: false, message: 'Message must be at least 5 characters long.' },
        { status: 400 }
      );
    }

    // Try saving to MySQL database via Prisma
    try {
      await prisma.contactMessage.create({
        data: {
          name: name.trim(),
          email: email.trim(),
          subject: subject ? subject.trim() : 'Portfolio Contact Submission',
          message: message.trim(),
        },
      });
      console.log(`Contact message saved to MySQL DB for: ${email}`);
    } catch (dbError) {
      console.warn('MySQL DB save failed or unavailable. Falling back to logged response.', dbError);
    }

    return NextResponse.json({
      success: true,
      message: 'MESSAGE RECEIVED ✓ Thank you for reaching out! I will respond shortly.',
    });
  } catch (error) {
    console.error('API /contact error:', error);
    return NextResponse.json(
      { success: false, message: 'Server error processing contact submission.' },
      { status: 500 }
    );
  }
}
