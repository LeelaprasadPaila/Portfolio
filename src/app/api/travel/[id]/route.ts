import { TravelDestination } from '@/models/TravelDestination';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: TravelDestination,
  revalidatePaths: ['/', '/travel'],
});
