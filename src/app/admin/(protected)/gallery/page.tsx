'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminGalleryPage() {
  return (
    <CrudManager
      title="Gallery Management"
      subtitle="Upload and organize photography across Personal, Travel, Adventure, and Events."
      endpoint="/api/gallery"
      primaryField="title"
      secondaryField="category"
      fields={[
        { key: 'title', label: 'Photo Title', type: 'text', required: true },
        { key: 'caption', label: 'Caption', type: 'text' },
        { key: 'imageUrl', label: 'Photograph', type: 'image', required: true },
        {
          key: 'category',
          label: 'Album Category',
          type: 'select',
          options: ['Personal', 'Travel', 'Adventure', 'Events', 'Other'],
        },
        { key: 'location', label: 'Location', type: 'text' },
        { key: 'takenAt', label: 'Year / Date', type: 'text' },
        { key: 'featured', label: 'Feature on Homepage', type: 'checkbox' },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
