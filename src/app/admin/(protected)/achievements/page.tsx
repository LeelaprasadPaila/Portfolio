'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminAchievementsPage() {
  return (
    <CrudManager
      title="Achievements Management"
      subtitle="Manage awards, certifications, competitions, and milestones."
      endpoint="/api/achievements"
      primaryField="title"
      secondaryField="issuer"
      fields={[
        { key: 'title', label: 'Achievement Title', type: 'text', required: true },
        {
          key: 'category',
          label: 'Category',
          type: 'select',
          options: ['Award', 'Certification', 'Milestone', 'Competition', 'Academic', 'Personal'],
        },
        { key: 'issuer', label: 'Issuer / Organization', type: 'text', required: true },
        { key: 'date', label: 'Date / Year', type: 'text' },
        { key: 'description', label: 'Description', type: 'textarea', required: true },
        { key: 'imageUrl', label: 'Photograph', type: 'image' },
        { key: 'documentUrl', label: 'Certificate / Document URL', type: 'text' },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
