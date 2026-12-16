'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminPortfolioPage() {
  return (
    <CrudManager
      title="Portfolio Management"
      subtitle="Create, edit, publish, or archive engineering and creative projects."
      endpoint="/api/projects"
      primaryField="title"
      secondaryField="category"
      fields={[
        { key: 'title', label: 'Project Title', type: 'text', required: true },
        { key: 'category', label: 'Category', type: 'text', required: true, placeholder: 'AI & ML' },
        { key: 'summary', label: 'Short Summary', type: 'textarea', required: true },
        { key: 'description', label: 'Full Case Study Description', type: 'textarea' },
        { key: 'technologies', label: 'Technologies', type: 'tags' },
        { key: 'coverImageUrl', label: 'Cover Image', type: 'image' },
        { key: 'githubUrl', label: 'GitHub Repository URL', type: 'text' },
        { key: 'liveUrl', label: 'Live Project URL', type: 'text' },
        { key: 'featured', label: 'Feature on Home & Top Banner', type: 'checkbox' },
        {
          key: 'visibleIn',
          label: 'Visible In Universes',
          type: 'tags',
          placeholder: 'personal, professional, business, travel',
        },
        { key: 'sortOrder', label: 'Sort Order', type: 'number' },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
