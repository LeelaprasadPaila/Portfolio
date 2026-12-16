import { TravelDestination } from '@/models/TravelDestination';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: TravelDestination,
  hasSlug: true,
  revalidatePaths: ['/', '/travel'],
});
