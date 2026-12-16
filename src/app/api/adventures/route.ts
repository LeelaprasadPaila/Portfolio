import { Adventure } from '@/models/Adventure';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: Adventure,
  hasSlug: true,
  revalidatePaths: ['/', '/adventures'],
});
