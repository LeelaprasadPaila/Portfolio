import { SingletonEditor } from '@/components/admin/SingletonEditor';

export default function AdminHomePage() {
  return (
    <SingletonEditor
      title="Home Page Management"
      subtitle="Edit hero greeting, full name, tagline, profile photo, role, location, and CTA copy."
      endpoint="/api/home"
      responseKey="home"
      fields={[
        { key: 'greeting', label: 'Greeting Eyebrow', type: 'text' },
        { key: 'fullName', label: 'Full Name', type: 'text' },
        { key: 'profileImageUrl', label: 'Profile Photograph', type: 'image' },
        { key: 'tagline', label: 'Personal Tagline', type: 'text' },
        { key: 'shortIntro', label: 'Short Introduction', type: 'textarea' },
        { key: 'currentRole', label: 'Current Role', type: 'text' },
        { key: 'location', label: 'Location', type: 'text' },
        { key: 'statusBadge', label: 'Status Badge Text', type: 'text' },
        { key: 'ctaTitle', label: 'Contact CTA Heading', type: 'text' },
        { key: 'ctaSubtitle', label: 'Contact CTA Subtitle', type: 'textarea' },
      ]}
    />
  );
}
