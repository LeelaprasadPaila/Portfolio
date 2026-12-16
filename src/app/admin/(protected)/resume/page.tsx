import { SingletonEditor } from '@/components/admin/SingletonEditor';

export default function AdminResumePage() {
  return (
    <SingletonEditor
      title="Resume / CV Management"
      subtitle="Update resume header, professional summary, certifications, and downloadable PDF link."
      endpoint="/api/resume"
      responseKey="resume"
      fields={[
        { key: 'fullName', label: 'Full Name', type: 'text' },
        { key: 'headline', label: 'Headline', type: 'text' },
        { key: 'email', label: 'Email', type: 'text' },
        { key: 'phone', label: 'Phone', type: 'text' },
        { key: 'location', label: 'Location', type: 'text' },
        { key: 'website', label: 'Website', type: 'text' },
        { key: 'summary', label: 'Professional Summary', type: 'textarea' },
        { key: 'pdfUrl', label: 'Downloadable PDF URL', type: 'text' },
        { key: 'certifications', label: 'Certifications', type: 'tags' },
      ]}
    />
  );
}
