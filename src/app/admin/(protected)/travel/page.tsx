'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminTravelPage() {
  return (
    <CrudManager
      title="Travel Management"
      subtitle="Manage destinations, travel journals, dates, and world map pins."
      endpoint="/api/travel"
      primaryField="title"
      secondaryField="city"
      fields={[
        { key: 'title', label: 'Destination Title', type: 'text', required: true },
        { key: 'country', label: 'Country', type: 'text', required: true },
        { key: 'city', label: 'City / Region', type: 'text', required: true },
        { key: 'visitDate', label: 'Visit Date', type: 'text', placeholder: 'Winter 2024' },
        { key: 'summary', label: 'Short Summary', type: 'textarea', required: true },
        { key: 'journal', label: 'Travel Journal Story', type: 'textarea' },
        { key: 'coverImageUrl', label: 'Cover Photograph', type: 'image' },
        { key: 'highlights', label: 'Highlights', type: 'tags' },
        { key: 'featured', label: 'Featured Destination', type: 'checkbox' },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
