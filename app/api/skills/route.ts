import { NextResponse } from 'next/server';
import { getSkillsDB } from '@/lib/db';

export async function GET() {
  try {
    const skills = await getSkillsDB();
    return NextResponse.json({ success: true, data: skills });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch skills' },
      { status: 500 }
    );
  }
}
