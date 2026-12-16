'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminBlogPage() {
  return (
    <CrudManager
      title="Blog & Stories"
      subtitle="Write, edit, publish, or draft articles and travel stories."
      endpoint="/api/blogs"
      primaryField="title"
      secondaryField="category"
      fields={[
        { key: 'title', label: 'Article Title', type: 'text', required: true },
        { key: 'category', label: 'Category', type: 'text', required: true },
        { key: 'excerpt', label: 'Excerpt', type: 'textarea', required: true },
        { key: 'content', label: 'Article Content', type: 'textarea', required: true },
        { key: 'coverImageUrl', label: 'Cover Image', type: 'image' },
        { key: 'tags', label: 'Tags', type: 'tags' },
        { key: 'readingTimeMinutes', label: 'Reading Time (min)', type: 'number' },
        { key: 'featured', label: 'Featured Article', type: 'checkbox' },
        {
          key: 'visibleIn',
          label: 'Visible In Universes',
          type: 'tags',
          placeholder: 'personal, professional, business, travel',
        },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
