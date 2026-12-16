'use client';

import { CrudManager } from '@/components/admin/CrudManager';

export default function AdminCertificatesPage() {
  return (
    <CrudManager
      title="Certifications Management"
      subtitle="Upload certificate images to Cloudinary, set verification URLs, credential IDs, and privacy."
      endpoint="/api/certifications"
      primaryField="title"
      secondaryField="issuer"
      fields={[
        { key: 'title', label: 'Certificate Title', type: 'text', required: true },
        { key: 'issuer', label: 'Issuing Organization', type: 'text', required: true },
        { key: 'issueDate', label: 'Issue Date', type: 'text', placeholder: '2024' },
        { key: 'expirationDate', label: 'Expiration Date (Optional)', type: 'text' },
        { key: 'credentialId', label: 'Credential ID', type: 'text' },
        { key: 'credentialUrl', label: 'Verification URL', type: 'text' },
        { key: 'imageUrl', label: 'Certificate Image', type: 'image' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'category', label: 'Category', type: 'text', placeholder: 'AI & Cloud' },
        { key: 'isPrivate', label: 'Private Asset (Hide image publicly)', type: 'checkbox' },
        { key: 'sortOrder', label: 'Sort Order', type: 'number' },
        { key: 'status', label: 'Status', type: 'select', options: ['published', 'draft'] },
      ]}
    />
  );
}
