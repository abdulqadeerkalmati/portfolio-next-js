import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { dbHelpers } from '@/lib/db';

export async function GET() {
  try {
    const session = await getServerSession();
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const about = dbHelpers.getAbout();
    return NextResponse.json(about || {});
  } catch (error) {
    console.error('Error fetching about:', error);
    return NextResponse.json(
      { error: 'Failed to fetch about' },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  try {
    const session = await getServerSession();
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    dbHelpers.updateAbout(body);

    return NextResponse.json({ message: 'About updated successfully' });
  } catch (error) {
    console.error('Error updating about:', error);
    return NextResponse.json(
      { error: 'Failed to update about' },
      { status: 500 }
    );
  }
}

