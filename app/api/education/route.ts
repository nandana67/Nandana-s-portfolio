import { NextResponse } from 'next/server';
import { getEducationDB } from '@/lib/db';

export async function GET() {
  try {
    const education = await getEducationDB();
    return NextResponse.json({ success: true, data: education });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch education' },
      { status: 500 }
    );
  }
}
