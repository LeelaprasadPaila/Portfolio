import { getPublishedProjects } from '@/services/cmsData';
import { PortfolioExplorer } from '@/components/portfolio/PortfolioExplorer';
import { SectionHeader } from '@/components/shared/SectionHeader';

export const dynamic = 'force-dynamic';

export default async function PortfolioPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Portfolio"
        title="Engineering & Creative Projects"
        subtitle="AI systems, full-stack applications, and computer vision products managed dynamically from MongoDB."
      />
      <PortfolioExplorer projects={projects} />
    </div>
  );
}
