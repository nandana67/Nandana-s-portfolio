import { NextResponse } from 'next/server';
import { getExperienceDB } from '@/lib/db';

export async function GET() {
  try {
    const experience = await getExperienceDB();
    return NextResponse.json({ success: true, data: experience });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch experience' },
      { status: 500 }
    );
  }
}
