import { Project } from '@/models/Project';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: Project,
  hasSlug: true,
  revalidatePaths: ['/', '/portfolio', '/professional', '/business', '/personal'],
});
