import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import type { Model } from 'mongoose';
import { connectDB } from '@/lib/mongodb';
import { ensureDatabaseSeeded } from '@/lib/seed';
import { getAdminSession, requireAdmin } from '@/lib/auth';
import { slugify } from '@/lib/validations/schemas';

interface CrudOptions {
  model: Model<any>;
  hasSlug?: boolean;
  slugSourceField?: string;
  hasStatus?: boolean;
  defaultSort?: Record<string, 1 | -1>;
  revalidatePaths?: string[];
}

export function createCollectionHandlers({
  model,
  hasSlug = false,
  slugSourceField = 'title',
  hasStatus = true,
  defaultSort = { sortOrder: 1, createdAt: -1 },
  revalidatePaths = ['/'],
}: CrudOptions) {
  async function GET(req: NextRequest) {
    try {
      await connectDB();
      await ensureDatabaseSeeded();

      const { searchParams } = new URL(req.url);
      const page = Math.max(1, Number(searchParams.get('page') || 1));
      const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit') || 50)));
      const includeDrafts = searchParams.get('all') === 'true';
      const category = searchParams.get('category');
      const search = searchParams.get('q');

      const query: Record<string, unknown> = {};
      if (hasStatus) {
        if (includeDrafts) {
          const session = await getAdminSession();
          if (!session) query.status = 'published';
        } else {
          query.status = 'published';
        }
      }

      if (category && category !== 'All') {
        query.category = category;
      }

      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { summary: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
          { name: { $regex: search, $options: 'i' } },
        ];
      }

      const [items, total] = await Promise.all([
        model
          .find(query)
          .sort(defaultSort)
          .skip((page - 1) * limit)
          .limit(limit)
          .lean(),
        model.countDocuments(query),
      ]);

      return NextResponse.json({
        items,
        pagination: { page, limit, total, pages: Math.ceil(total / limit) },
      });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Database query failed' },
        { status: 500 }
      );
    }
  }

  async function POST(req: NextRequest) {
    const auth = await requireAdmin();
    if ('error' in auth) return auth.error;

    try {
      await connectDB();
      const body = await req.json();

      if (hasSlug && !body.slug && body[slugSourceField]) {
        body.slug = `${slugify(String(body[slugSourceField]))}-${Date.now().toString(36).slice(-4)}`;
      }

      const created = await model.create(body);
      revalidatePaths.forEach((p) => revalidatePath(p));
      revalidatePath('/', 'layout');

      return NextResponse.json({ item: created }, { status: 201 });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to create record' },
        { status: 400 }
      );
    }
  }

  return { GET, POST };
}

export function createItemHandlers({
  model,
  revalidatePaths = ['/'],
}: {
  model: Model<any>;
  revalidatePaths?: string[];
}) {
  async function GET(
    _req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    try {
      await connectDB();
      const { id } = await context.params;
      const item = await model.findById(id).lean();
      if (!item) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
      }
      return NextResponse.json({ item });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to load item' },
        { status: 400 }
      );
    }
  }

  async function PUT(
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    const auth = await requireAdmin();
    if ('error' in auth) return auth.error;

    try {
      await connectDB();
      const { id } = await context.params;
      const rawBody = await req.json();
      const cleanBody = { ...rawBody };
      delete cleanBody._id;
      delete cleanBody.__v;
      delete cleanBody.createdAt;
      delete cleanBody.updatedAt;

      const updated = await model.findByIdAndUpdate(
        id,
        { $set: cleanBody },
        {
          new: true,
          runValidators: false,
        }
      );

      if (!updated) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
      }

      revalidatePaths.forEach((p) => revalidatePath(p));
      revalidatePath('/', 'layout');

      return NextResponse.json({ item: updated });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to update item' },
        { status: 400 }
      );
    }
  }

  async function DELETE(
    _req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) {
    const auth = await requireAdmin();
    if ('error' in auth) return auth.error;

    try {
      await connectDB();
      const { id } = await context.params;
      const deleted = await model.findByIdAndDelete(id);
      if (!deleted) {
        return NextResponse.json({ error: 'Not found' }, { status: 404 });
      }

      revalidatePaths.forEach((p) => revalidatePath(p));
      revalidatePath('/', 'layout');

      return NextResponse.json({ success: true });
    } catch (error) {
      return NextResponse.json(
        { error: error instanceof Error ? error.message : 'Failed to delete item' },
        { status: 400 }
      );
    }
  }

  return { GET, PUT, DELETE };
}
