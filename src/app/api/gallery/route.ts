import { GalleryImage } from '@/models/Gallery';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: GalleryImage,
  revalidatePaths: ['/', '/gallery'],
});
