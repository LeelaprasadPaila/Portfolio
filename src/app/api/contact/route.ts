import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ContactMessage } from '@/models/ContactMessage';
import { requireAdmin } from '@/lib/auth';
import { contactSubmitSchema } from '@/lib/validations/schemas';
import { checkRateLimit } from '@/lib/rateLimit';

export async function GET() {
  const auth = await requireAdmin();
  if ('error' in auth) return auth.error;

  try {
    await connectDB();
    const items = await ContactMessage.find().sort({ createdAt: -1 }).limit(100).lean();
    return NextResponse.json({ items });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to load messages' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';
  const limit = checkRateLimit(`contact:${ip}`, 5, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many submissions. Please retry in ${limit.retryAfterSec}s.` },
      { status: 429 }
    );
  }

  try {
    const json = await req.json();
    const parsed = contactSubmitSchema.safeParse(json);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Validation failed' },
        { status: 400 }
      );
    }

    await connectDB();
    const saved = await ContactMessage.create(parsed.data);
    return NextResponse.json(
      { message: 'Thank you! Your message has been received.', item: saved },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to submit message' },
      { status: 500 }
    );
  }
}
