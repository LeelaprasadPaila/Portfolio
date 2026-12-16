import { ContactMessage } from '@/models/ContactMessage';
import { createItemHandlers } from '@/lib/apiHelpers';

export const { GET, PUT, DELETE } = createItemHandlers({
  model: ContactMessage,
  revalidatePaths: ['/admin'],
});
