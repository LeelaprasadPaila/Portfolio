import {
  getExperienceSettings,
  getHomeData,
  getPublishedSocials,
  getSiteSettings,
} from '@/services/cmsData';
import { CentralGateway } from '@/components/gateway/CentralGateway';

export const dynamic = 'force-dynamic';

export default async function GatewayPage() {
  const [homeData, expSettings, settings, socials] = await Promise.all([
    getHomeData(),
    getExperienceSettings(),
    getSiteSettings(),
    getPublishedSocials(),
  ]);
  const { home } = homeData;

  return (
    <CentralGateway
      fullName={home.fullName}
      shortIntro={home.shortIntro}
      currentRole={home.currentRole}
      location={home.location}
      profileImageUrl={home.profileImageUrl}
      contactEmail={settings.contactEmail || 'pailaleelaprasad@gmail.com'}
      defaultExperience={expSettings.defaultExperience}
      availableExperiences={expSettings.availableExperiences}
      socials={socials}
    />
  );
}
