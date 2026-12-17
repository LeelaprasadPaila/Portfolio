import { Project } from '@/models/Project';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: Project,
  revalidatePaths: ['/', '/portfolio', '/professional', '/business', '/personal'],
});
