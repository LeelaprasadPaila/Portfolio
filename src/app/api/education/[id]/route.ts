import { Education } from '@/models/Education';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: Education,
  revalidatePaths: ['/', '/professional', '/skills-experience'],
});
