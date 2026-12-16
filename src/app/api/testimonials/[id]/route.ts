import { Testimonial } from '@/models/Testimonial';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: Testimonial,
  revalidatePaths: ['/', '/business'],
});
