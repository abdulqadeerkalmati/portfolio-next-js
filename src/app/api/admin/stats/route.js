import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { dbHelpers } from '@/lib/db';

export async function GET() {
  try {
    const session = await getServerSession();
    
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const projects = dbHelpers.getAllProjects();
    const skills = dbHelpers.getAllSkills();
    const messages = dbHelpers.getAllMessages();
    const unreadMessages = messages.filter(m => m.read_status === 0);

    return NextResponse.json({
      projects: projects.length,
      skills: skills.length,
      messages: messages.length,
      unreadMessages: unreadMessages.length,
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}

