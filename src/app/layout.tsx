import type { Metadata } from 'next';
import {
  Space_Grotesk,
  DM_Sans,
  Playfair_Display,
  Manrope,
  Inter,
  DM_Serif_Display,
  Sora,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { getSiteSettings, getThemeConfig } from '@/services/cmsData';
import { getThemeAttributes } from '@/themes/themeRegistry';
import { ExperienceTransitionProvider } from '@/components/transitions/ExperienceTransitionController';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
});
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
});
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});
const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-plus-jakarta' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: settings.seoTitle || settings.siteName,
    description: settings.seoDescription,
    keywords: settings.seoKeywords,
    openGraph: {
      title: settings.seoTitle || settings.siteName,
      description: settings.seoDescription,
      images: settings.ogImageUrl ? [settings.ogImageUrl] : [],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const theme = await getThemeConfig();
  const attrs = getThemeAttributes(theme);

  const fontVars = [
    spaceGrotesk.variable,
    dmSans.variable,
    playfair.variable,
    manrope.variable,
    inter.variable,
    dmSerif.variable,
    sora.variable,
    cormorant.variable,
    plusJakarta.variable,
    jetbrainsMono.variable,
  ].join(' ');

  return (
    <html lang="en" {...attrs} className={fontVars}>
      <body className="antialiased">
        <ExperienceTransitionProvider>{children}</ExperienceTransitionProvider>
      </body>
    </html>
  );
}
