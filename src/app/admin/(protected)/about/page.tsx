import { SingletonEditor } from '@/components/admin/SingletonEditor';

export default function AdminAboutPage() {
  return (
    <SingletonEditor
      title="About Me Management"
      subtitle="Update your biography, philosophy, personal interests, and goals."
      endpoint="/api/about"
      responseKey="about"
      fields={[
        { key: 'headline', label: 'Headline', type: 'text' },
        { key: 'intro', label: 'Introduction', type: 'textarea' },
        { key: 'biography', label: 'Full Biography', type: 'textarea' },
        { key: 'philosophy', label: 'Personal Philosophy', type: 'textarea' },
        { key: 'interests', label: 'Interests', type: 'tags' },
        { key: 'goals', label: 'Goals', type: 'tags' },
      ]}
    />
  );
}
