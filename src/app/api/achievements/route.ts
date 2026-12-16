import { Achievement } from '@/models/Achievement';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: Achievement,
  revalidatePaths: ['/', '/achievements'],
});
