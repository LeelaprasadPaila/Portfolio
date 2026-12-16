import { SingletonEditor } from '@/components/admin/SingletonEditor';

export default function AdminSeoPage() {
  return (
    <SingletonEditor
      title="SEO & Social Metadata"
      subtitle="Configure search engine title, meta description, keywords, and Open Graph image."
      endpoint="/api/settings"
      responseKey="settings"
      fields={[
        { key: 'seoTitle', label: 'Default SEO Title', type: 'text' },
        { key: 'seoDescription', label: 'Meta Description', type: 'textarea' },
        { key: 'seoKeywords', label: 'SEO Keywords', type: 'tags' },
        { key: 'ogImageUrl', label: 'Open Graph Image', type: 'image' },
        { key: 'analyticsId', label: 'Analytics Measurement ID (Optional)', type: 'text' },
      ]}
    />
  );
}
