import { NextResponse } from 'next/server';
import { getProjectsDB } from '@/lib/db';

export async function GET() {
  try {
    const projects = await getProjectsDB();
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    );
  }
}
