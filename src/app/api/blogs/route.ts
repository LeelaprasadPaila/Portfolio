import { BlogPost } from '@/models/Blog';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: BlogPost,
  hasSlug: true,
  defaultSort: { publishedAt: -1 },
  revalidatePaths: ['/', '/blog'],
});
