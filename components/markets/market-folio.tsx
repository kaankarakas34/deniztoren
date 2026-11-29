import Image from 'next/image';
import { SectionWatermark } from '@/components/editorial/section-watermark';
import { marketSources } from '@/lib/market-folio';
import type { Locale } from '@/lib/site';
import { MarketQuotes } from './market-quotes';
import { LiraArchive } from './lira-archive';

export function MarketFolio({ locale }: { locale: Locale }) {
  const tr = locale === 'tr';

  return (
    <section
      className="market-folio with-section-watermark container"
      id={tr ? 'piyasa-cetveli' : 'market-folio'}
      aria-labelledby="market-folio-title"
    >
      <SectionWatermark motif="euro" />
      <header className="market-folio-masthead">
        <h2 id="market-folio-title">
          {tr ? 'Piyasa Cetveli' : 'The Market Ledger'}
        </h2>
        <a href="#lira-archive-title" className="market-folio-jump">
          {tr ? 'Para Tarihi' : 'Monetary History'}
        </a>
      </header>

      <div className="market-folio-paper">
        <MarketQuotes locale={locale} />
        <article
          className="market-folio-archive"
          aria-labelledby="lira-archive-title"
        >
          <figure className="market-folio-engraving">
            <Image
              src="/media/editorial/galata-banknote-engraving.webp"
              alt={
                tr
                  ? 'Galata ve Karaköy kıyısının banknot üslubunda gravürü'
                  : 'Banknote-style engraving of Galata and the Karaköy waterfront'
              }
              width={1188}
              height={792}
              sizes="(max-width: 860px) 90vw, 580px"
            />
            <figcaption>
              {tr
                ? 'Galata ve Karaköy kıyısı, özgün illüstrasyon'
                : 'Galata and the Karaköy waterfront, original illustration'}
            </figcaption>
          </figure>
          <h3 id="lira-archive-title">
            {tr ? '1927’de Bir Lira' : 'One Lira in 1927'}
          </h3>
          <p className="market-folio-standfirst">
            {tr
              ? 'Cumhuriyet’in ilk banknotları Aralık 1927’de dolaşıma girdi. O dönemde bir liranın dolar ve sterlin karşılığını aylık kayıtlardan inceleyin.'
              : 'The Republic’s first banknotes entered circulation in December 1927. Explore what one lira was worth in dollars and sterling in the monthly records.'}
          </p>
          <LiraArchive locale={locale} />
          <p className="market-folio-source">
            <a href={marketSources.archive}>
              {tr ? 'Kur arşivi' : 'Exchange-rate archive'}
            </a>
            <span aria-hidden="true"> · </span>
            <a href={marketSources.banknotes}>
              {tr ? 'Cumhuriyet banknotları' : 'Republic-era banknotes'}
            </a>
          </p>
        </article>
      </div>
    </section>
  );
}
