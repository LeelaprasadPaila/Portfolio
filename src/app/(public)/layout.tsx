import { cookies } from 'next/headers';
import { PersonalHeader } from '@/components/experiences/personal/navigation/PersonalHeader';
import { PersonalFooter } from '@/components/experiences/personal/navigation/PersonalFooter';
import { ProfessionalHeader } from '@/components/experiences/professional/navigation/ProfessionalHeader';
import { ProfessionalFooter } from '@/components/experiences/professional/navigation/ProfessionalFooter';
import { BusinessHeader } from '@/components/experiences/business/navigation/BusinessHeader';
import { BusinessFooter } from '@/components/experiences/business/navigation/BusinessFooter';
import { TravelHeader } from '@/components/experiences/travel/navigation/TravelHeader';
import { TravelFooter } from '@/components/experiences/travel/navigation/TravelFooter';
import {
  getExperienceSettings,
  getHomeData,
  getPublishedSocials,
  getSiteSettings,
} from '@/services/cmsData';

export const dynamic = 'force-dynamic';

type UniverseId = 'personal' | 'professional' | 'business' | 'travel';

function resolveUniverse(raw: string | undefined, fallback: string): UniverseId {
  const candidate = (raw || fallback || 'personal').toLowerCase();
  if (
    candidate === 'personal' ||
    candidate === 'professional' ||
    candidate === 'business' ||
    candidate === 'travel'
  ) {
    return candidate;
  }
  return 'personal';
}

const UNIVERSE_META: Record<
  UniverseId,
  {
    dataTheme: string;
    dataMode: 'light' | 'dark';
    wrapperClass: string;
    fontFamily: string;
  }
> = {
  personal: {
    dataTheme: 'colorful-gradients',
    dataMode: 'dark',
    wrapperClass: 'bg-[#140724] text-[#FFF8F0]',
    fontFamily: 'var(--font-dm-sans), sans-serif',
  },
  professional: {
    dataTheme: 'minimal-white',
    dataMode: 'light',
    wrapperClass: 'bg-white text-[#141414]',
    fontFamily: 'var(--font-inter), sans-serif',
  },
  business: {
    dataTheme: 'dark-futuristic',
    dataMode: 'dark',
    wrapperClass: 'bg-[#05070E] text-slate-100',
    fontFamily: 'var(--font-inter), sans-serif',
  },
  travel: {
    dataTheme: 'colorful-gradients',
    dataMode: 'dark',
    wrapperClass: 'bg-[#080B1A] text-white',
    fontFamily: 'var(--font-plus-jakarta), sans-serif',
  },
};

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const expPref = cookieStore.get('exp_pref')?.value;

  const [settings, expSettings, homeData, socials] = await Promise.all([
    getSiteSettings(),
    getExperienceSettings(),
    getHomeData(),
    getPublishedSocials(),
  ]);

  const universe = resolveUniverse(expPref, expSettings.defaultExperience);
  const meta = UNIVERSE_META[universe];
  const ownerName = homeData.fullName || settings.siteName || 'LeelaPrasad Paila';
  const contactEmail = settings.contactEmail || 'pailaleelaprasad@gmail.com';
  const profileImageUrl = homeData.profileImageUrl || '/images/profile.png';

  return (
    <div
      data-theme={meta.dataTheme}
      data-mode={meta.dataMode}
      data-universe={universe}
      className={`relative flex min-h-screen flex-col ${meta.wrapperClass}`}
      style={{ fontFamily: meta.fontFamily }}
    >
      {universe === 'personal' && <PersonalHeader ownerName={ownerName} />}
      {universe === 'professional' && <ProfessionalHeader ownerName={ownerName} />}
      {universe === 'business' && <BusinessHeader ownerName={ownerName} />}
      {universe === 'travel' && <TravelHeader ownerName={ownerName} />}

      <main className={`flex-1 ${universe === 'travel' ? 'pt-16' : ''}`}>{children}</main>

      {universe === 'personal' && (
        <PersonalFooter
          ownerName={ownerName}
          profileImageUrl={profileImageUrl}
          socials={socials}
        />
      )}
      {universe === 'professional' && (
        <ProfessionalFooter ownerName={ownerName} email={contactEmail} />
      )}
      {universe === 'business' && (
        <BusinessFooter ownerName={ownerName} email={contactEmail} />
      )}
      {universe === 'travel' && <TravelFooter ownerName={ownerName} />}
    </div>
  );
}
