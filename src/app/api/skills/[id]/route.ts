import { Skill } from '@/models/Skill';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: Skill,
  revalidatePaths: ['/', '/skills-experience'],
});
