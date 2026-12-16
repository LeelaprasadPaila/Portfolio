import { Experience } from '@/models/Experience';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: Experience,
  revalidatePaths: ['/', '/skills-experience'],
});
