import { Certification } from '@/models/Certification';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: Certification,
  revalidatePaths: ['/', '/certifications', '/professional', '/business', '/skills-experience', '/achievements'],
});
