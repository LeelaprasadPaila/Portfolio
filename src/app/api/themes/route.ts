import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectDB } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { ThemeSettings } from '@/models/ThemeSettings';
import { requireAdmin } from '@/lib/auth';
import { themeUpdateSchema } from '@/lib/validations/schemas';

export async function GET() {
  try {
    await connectDB();
    await ensureDatabaseSeeded();
    const theme = await ThemeSettings.findOne().sort({ updatedAt: -1 }).lean();
    return NextResponse.json({ theme });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load theme' },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    const json = await req.json();
    const parsed = themeUpdateSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid theme settings' },
        { status: 400 }
      );
    }

    await connectDB();
    let theme = await ThemeSettings.findOne();
    if (!theme) {
      theme = await ThemeSettings.create(parsed.data);
    } else {
      Object.assign(theme, parsed.data);
      await theme.save();
    }

    revalidatePath('/', 'layout');
    return NextResponse.json({ theme });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to update theme' },
      { status: 500 }
    );
  }
}
