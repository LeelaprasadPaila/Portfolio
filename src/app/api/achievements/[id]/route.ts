import { Achievement } from '@/models/Achievement';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: Achievement,
  revalidatePaths: ['/', '/achievements'],
});
