import { NavigationItem } from '@/models/NavigationItem';
import { createCollectionHandlers } from '@/lib/apiHelpers';

export const { GET, POST } = createCollectionHandlers({
  model: NavigationItem,
  hasStatus: false,
  defaultSort: { order: 1 },
  revalidatePaths: ['/'],
});
