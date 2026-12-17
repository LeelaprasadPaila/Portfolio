import { Certification } from '@/models/Certification';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: Certification,
  revalidatePaths: ['/', '/certifications', '/professional', '/business', '/skills-experience', '/achievements'],
});
