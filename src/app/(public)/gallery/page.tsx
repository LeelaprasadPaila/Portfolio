import { getPublishedGallery } from '@/services/cmsData';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { GalleryMasonry } from '@/components/gallery/GalleryMasonry';

export const dynamic = 'force-dynamic';

export default async function GalleryPage() {
  const images = await getPublishedGallery();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Visual Gallery"
        title="Photography & Life Memories"
        subtitle="Filter by album category and click any photograph for full-screen lightbox viewing."
      />
      <GalleryMasonry images={images} />
    </div>
  );
}
