import { Experience } from '@/models/Experience';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: Experience,
  revalidatePaths: ['/', '/skills-experience'],
});
