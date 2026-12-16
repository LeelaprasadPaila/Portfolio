'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminNavigationPage() {
  return (
    <CrudManager
      title="Navigation Management"
      subtitle="Reorder, show/hide, or add links to the public header and footer navigation."
      endpoint="/api/navigation"
      primaryField="label"
      secondaryField="href"
      hasStatus={false}
      fields={[
        { key: 'label', label: 'Link Label', type: 'text', required: true },
        { key: 'href', label: 'Route / URL', type: 'text', required: true },
        { key: 'order', label: 'Order', type: 'number', required: true },
        { key: 'visible', label: 'Visible in Navigation', type: 'checkbox' },
        { key: 'isExternal', label: 'Open in New Tab', type: 'checkbox' },
      ]}
      defaultValues={{ visible: true, order: 13 }}
    />
  );
}
