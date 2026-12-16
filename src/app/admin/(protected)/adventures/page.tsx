'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminAdventuresPage() {
  return (
    <CrudManager
      title="Adventures Management"
      subtitle="Manage trekking, hiking, road trips, bike rides, and outdoor stories."
      endpoint="/api/adventures"
      primaryField="title"
      secondaryField="activityType"
      fields={[
        { key: 'title', label: 'Adventure Title', type: 'text', required: true },
        {
          key: 'activityType',
          label: 'Activity Type',
          type: 'select',
          options: ['Trekking', 'Hiking', 'Road Trip', 'Bike Ride', 'Camping', 'Outdoor', 'Other'],
        },
        { key: 'location', label: 'Location', type: 'text', required: true },
        { key: 'date', label: 'Date', type: 'text' },
        {
          key: 'difficulty',
          label: 'Difficulty',
          type: 'select',
          options: ['Easy', 'Moderate', 'Challenging', 'Extreme'],
        },
        { key: 'duration', label: 'Duration', type: 'text', placeholder: '2 Days' },
        { key: 'summary', label: 'Short Summary', type: 'textarea', required: true },
        { key: 'story', label: 'Full Story', type: 'textarea' },
        { key: 'coverImageUrl', label: 'Cover Photograph', type: 'image' },
        { key: 'featured', label: 'Featured Adventure', type: 'checkbox' },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
