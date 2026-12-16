import { BlogPost } from '@/models/Blog';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: BlogPost,
  revalidatePaths: ['/', '/blog'],
});
