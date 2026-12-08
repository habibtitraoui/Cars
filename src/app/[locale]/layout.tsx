import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {localeDirections, routing, type Locale} from '@/i18n/routing';
import {MotionProvider} from '@/components/providers/MotionProvider';
import {Preloader} from '@/components/layout/Preloader';
import {Header} from '@/components/layout/Header';
import {Footer} from '@/components/layout/Footer';
import {GlowOrb} from '@/components/ui/glow-orb';

// Typography — bundled via npm (no external font CDN at runtime)
import '@fontsource-variable/archivo';
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/inter';
import '@fontsource-variable/cormorant-garamond';
import '@fontsource/ibm-plex-sans-arabic/300.css';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '../globals.css';

type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'Metadata'});

  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://obsidian-motors.com'
  ).replace(/\/$/, '');

  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[l] = `${siteUrl}/${l}`;
  }
  languages['x-default'] = `${siteUrl}/${routing.defaultLocale}`;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t('siteName'),
      template: `%s · ${t('siteName')}`
    },
    alternates: {
      canonical: './',
      languages
    },
    openGraph: {
      siteName: t('siteName'),
      type: 'website',
      locale: locale === 'ar' ? 'ar_DZ' : locale === 'fr' ? 'fr_DZ' : 'en_US'
    },
    twitter: {
      card: 'summary_large_image'
    }
  };
}

export default async function LocaleLayout({children, params}: Props) {
  const {locale} = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const dir = localeDirections[locale as Locale];
  const t = await getTranslations('Nav');

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="bg-midnight text-ivory antialiased">
        {/* Marks JS as alive so reveal elements may hide pre-animation.
            Runs during parse — before first paint — to avoid any flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`
          }}
        />
        <NextIntlClientProvider>
          <MotionProvider>
            <a
              href="#main-content"
              className="sr-only z-[200] focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:tracking-wider focus:text-midnight focus:uppercase"
            >
              {t('skipToContent')}
            </a>
            <Preloader />
            {/* Uilora — ambient champagne light trailing the cursor */}
            <GlowOrb />
            <Header />
            <main
              id="main-content"
              tabIndex={-1}
              className="outline-none"
            >
              {children}
            </main>
            <Footer />
          </MotionProvider>
        </NextIntlClientProvider>
        {/* Cinematic film grain overlay */}
        <div className="film-grain" aria-hidden="true" />
      </body>
    </html>
  );
}
