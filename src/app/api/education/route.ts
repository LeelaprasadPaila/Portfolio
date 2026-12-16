import { Education } from '@/models/Education';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: Education,
  revalidatePaths: ['/', '/professional', '/skills-experience'],
});
