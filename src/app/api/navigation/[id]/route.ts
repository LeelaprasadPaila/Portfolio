import { NavigationItem } from '@/models/NavigationItem';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: NavigationItem,
  revalidatePaths: ['/'],
});
