import { Adventure } from '@/models/Adventure';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: Adventure,
  revalidatePaths: ['/', '/adventures'],
});
