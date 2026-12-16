import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { requireAdmin } from '@/lib/auth';
import { Project } from '@/models/Project';
import { TravelDestination } from '@/models/TravelDestination';
import { Adventure } from '@/models/Adventure';
import { BlogPost } from '@/models/Blog';
import { GalleryImage } from '@/models/Gallery';
import { Achievement } from '@/models/Achievement';
import { ContactMessage } from '@/models/ContactMessage';
import { ThemeSettings } from '@/models/ThemeSettings';

export async function GET() {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    await ensureDatabaseSeeded();

    const [
      projects,
      travel,
      adventures,
      blogs,
      gallery,
      achievements,
      messages,
      unreadMessages,
      theme,
      recentProjects,
      recentBlogs,
      recentMessages,
    ] = await Promise.all([
      Project.countDocuments(),
      TravelDestination.countDocuments(),
      Adventure.countDocuments(),
      BlogPost.countDocuments(),
      GalleryImage.countDocuments(),
      Achievement.countDocuments(),
      ContactMessage.countDocuments(),
      ContactMessage.countDocuments({ status: 'new' }),
      ThemeSettings.findOne().lean(),
      Project.find().sort({ updatedAt: -1 }).limit(3).select('title category updatedAt status').lean(),
      BlogPost.find().sort({ updatedAt: -1 }).limit(3).select('title category updatedAt status').lean(),
      ContactMessage.find().sort({ createdAt: -1 }).limit(4).select('name subject status createdAt').lean(),
    ]);

    return NextResponse.json({
      counts: {
        projects,
        travel,
        adventures,
        blogs,
        gallery,
        achievements,
        messages,
        unreadMessages,
      },
      activeTheme: (theme as { activeTheme?: string } | null)?.activeTheme || 'minimal-white',
      chartData: [
        { name: 'Projects', count: projects },
        { name: 'Travel', count: travel },
        { name: 'Adventures', count: adventures },
        { name: 'Blogs', count: blogs },
        { name: 'Gallery', count: gallery },
        { name: 'Achievements', count: achievements },
      ],
      recentProjects,
      recentBlogs,
      recentMessages,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load dashboard stats' },
      { status: 500 }
    );
  }
}
