import { SocialLink } from '@/models/SocialLink';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: SocialLink,
  revalidatePaths: ['/', '/social'],
});
