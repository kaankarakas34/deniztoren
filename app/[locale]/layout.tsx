import { hasLocale } from 'next-intl';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WatermarkInkFilters } from '@/components/editorial/section-watermark';

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return (
    <div className="banknote-page">
      <WatermarkInkFilters />
      <Header locale={locale} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
