import { GalleryImage } from '@/models/Gallery';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: GalleryImage,
  revalidatePaths: ['/', '/gallery'],
});
