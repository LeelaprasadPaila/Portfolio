import { SocialLink } from '@/models/SocialLink';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: SocialLink,
  revalidatePaths: ['/', '/social'],
});
