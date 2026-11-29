import { notFound } from 'next/navigation';
import { HeroArt } from '@/components/editorial/hero-art';
import { SectionHeading } from '@/components/editorial/section-heading';
import { Newsletter } from '@/components/editorial/newsletter';
export default function DesignSystem() {
  if (process.env.NODE_ENV !== 'development') notFound();
  const colors = [
    {
      label: 'Yeşil mürekkep',
      background: 'var(--ink)',
      color: 'var(--paper-cream)',
    },
    {
      label: 'Krem kâğıt',
      background: 'var(--paper-cream)',
      color: 'var(--ink)',
    },
    {
      label: 'Eskitilmiş pirinç',
      background: 'var(--brass-light)',
      color: 'var(--ink-deep)',
    },
    {
      label: 'Kiremit',
      background: 'var(--oxblood)',
      color: 'var(--paper-cream)',
    },
  ];
  return (
    <main>
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">Deniz Tören</p>
          <h1>Tasarım sistemi</h1>
          <p>
            Yalnız geliştirme ortamı. Serif başlık, Inter gövde; görünür focus
            ve reduced motion desteği.
          </p>
        </div>
        <div className="design-showcase">
          <SectionHeading title="Renkler" />
          <div className="swatches">
            {colors.map(({ label, background, color }) => (
              <div className="swatch" style={{ background, color }} key={label}>
                {label}
              </div>
            ))}
          </div>
          <SectionHeading title="Etkileşimler" />
          <div className="hero-actions">
            <a className="heritage-btn-primary" href="/tr">
              Birincil bağlantı →
            </a>
            <a className="heritage-btn-secondary" href="/tr/yazilar">
              İkincil bağlantı
            </a>
            <button className="heritage-btn-secondary" type="button">
              Focus örneği
            </button>
          </div>
          <HeroArt />
        </div>
      </div>
      <Newsletter locale="tr" />
    </main>
  );
}
