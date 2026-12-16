import { getPublishedCertifications } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { CertificationsGrid } from '@/components/certifications/CertificationsGrid';

export const dynamic = 'force-dynamic';

export default async function CertificationsPage() {
  const certificates = await getPublishedCertifications();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Credentials"
        title="Certifications & Licenses"
        subtitle="Verified cloud, AI/ML, and engineering credentials managed in MongoDB and Cloudinary."
      />
      <CertificationsGrid certificates={certificates} />
    </div>
  );
}
