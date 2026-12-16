import { Skill } from '@/models/Skill';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: Skill,
  hasStatus: false,
  revalidatePaths: ['/', '/skills-experience'],
});
