import { SingletonEditor } from '@/components/admin/SingletonEditor';

export default function AdminSettingsPage() {
  return (
    <SingletonEditor
      title="Website Settings"
      subtitle="Manage global brand name, logo text, contact email, and footer tagline."
      endpoint="/api/settings"
      responseKey="settings"
      fields={[
        { key: 'siteName', label: 'Site Name', type: 'text' },
        { key: 'logoText', label: 'Logo Wordmark', type: 'text' },
        { key: 'tagline', label: 'Site Tagline', type: 'text' },
        { key: 'contactEmail', label: 'Contact Email', type: 'text' },
        { key: 'footerText', label: 'Footer Banner Text', type: 'text' },
      ]}
    />
  );
}
