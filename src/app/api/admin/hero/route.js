import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { dbHelpers } from '@/lib/db';

export async function GET() {
  try {
    const session = await getServerSession();
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const hero = dbHelpers.getHero();
    return NextResponse.json(hero || {});
  } catch (error) {
    console.error('Error fetching hero:', error);
    return NextResponse.json(
      { error: 'Failed to fetch hero' },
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
    dbHelpers.updateHero(body);

    return NextResponse.json({ message: 'Hero updated successfully' });
  } catch (error) {
    console.error('Error updating hero:', error);
    return NextResponse.json(
      { error: 'Failed to update hero' },
      { status: 500 }
    );
  }
}

