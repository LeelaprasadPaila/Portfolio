import { Testimonial } from '@/models/Testimonial';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: Testimonial,
  revalidatePaths: ['/', '/business'],
});
