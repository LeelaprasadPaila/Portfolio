'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminTestimonialsPage() {
  return (
    <CrudManager
      title="Testimonials Management"
      subtitle="Manage client and partner testimonials displayed in the Business experience."
      endpoint="/api/testimonials"
      primaryField="authorName"
      secondaryField="company"
      fields={[
        { key: 'authorName', label: 'Author Name', type: 'text', required: true },
        { key: 'authorRole', label: 'Role / Title', type: 'text', required: true },
        { key: 'company', label: 'Company', type: 'text' },
        { key: 'quote', label: 'Testimonial Quote', type: 'textarea', required: true },
        { key: 'rating', label: 'Rating (1-5)', type: 'number' },
        { key: 'featured', label: 'Featured', type: 'checkbox' },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
