'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminSocialPage() {
  return (
    <CrudManager
      title="Social Media Management"
      subtitle="Manage LinkedIn, GitHub, Instagram, YouTube, X/Twitter, and custom platforms."
      endpoint="/api/social"
      primaryField="platform"
      secondaryField="username"
      fields={[
        { key: 'platform', label: 'Platform Name', type: 'text', required: true },
        { key: 'username', label: 'Username / Handle', type: 'text', required: true },
        { key: 'url', label: 'Profile URL', type: 'text', required: true },
        { key: 'followers', label: 'Follower / Subtitle Label', type: 'text' },
        { key: 'bio', label: 'Short Description', type: 'text' },
        {
          key: 'iconName',
          label: 'Icon',
          type: 'select',
          options: ['Github', 'Linkedin', 'Instagram', 'Youtube', 'Twitter', 'Facebook', 'Globe'],
        },
        { key: 'sortOrder', label: 'Sort Order', type: 'number' },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
