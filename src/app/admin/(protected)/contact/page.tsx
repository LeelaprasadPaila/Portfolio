'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminContactPage() {
  return (
    <CrudManager
      title="Contact Inbox"
      subtitle="Review, update status, and manage incoming messages from the public Contact page."
      endpoint="/api/contact"
      primaryField="subject"
      secondaryField="email"
      hasStatus={false}
      fields={[
        { key: 'name', label: 'Sender Name', type: 'text', required: true },
        { key: 'email', label: 'Sender Email', type: 'text', required: true },
        { key: 'subject', label: 'Subject', type: 'text', required: true },
        {
          key: 'inquiryType',
          label: 'Inquiry Type',
          type: 'select',
          options: ['General', 'Collaboration', 'Job Opportunity', 'Freelance', 'Travel & Media'],
        },
        { key: 'message', label: 'Message', type: 'textarea', required: true },
        {
          key: 'status',
          label: 'Message Status',
          type: 'select',
          options: ['new', 'read', 'replied', 'archived'],
        },
        { key: 'adminNotes', label: 'Admin Notes', type: 'textarea' },
      ]}
    />
  );
}
