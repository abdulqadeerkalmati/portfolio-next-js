import { NextResponse } from 'next/server';
import { dbHelpers } from '@/lib/db';

export async function GET() {
  try {
    const hero = dbHelpers.getHero();
    const about = dbHelpers.getAbout();
    const skills = dbHelpers.getAllSkills();
    const projects = dbHelpers.getAllProjects();
    const socialLinks = dbHelpers.getAllSocialLinks();
    const settings = dbHelpers.getSettings();

    return NextResponse.json({
      hero,
      about,
      skills,
      projects,
      socialLinks,
      settings,
    });
  } catch (error) {
    console.error('Error fetching portfolio data:', error);
    return NextResponse.json(
      { error: 'Failed to fetch portfolio data' },
      { status: 500 }
    );
  }
}

