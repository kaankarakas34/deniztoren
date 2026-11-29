import Link from 'next/link';
import { SectionWatermark } from '@/components/editorial/section-watermark';
import { textFor } from '@/lib/copy';
import { categoryNames, href, type Locale } from '@/lib/site';

export function Footer({ locale }: { locale: Locale }) {
  const t = textFor(locale);
  const tr = locale === 'tr';
  const competenciesHref = `${href(locale, 'about')}#${tr ? 'yetkinliklerim' : 'competencies'}`;

  return (
    <footer className="site-footer heritage-footer with-section-watermark">
      <SectionWatermark motif="butterflies" />
      <div className="footer-columns footer-columns-editorial container">
        {/* Brand Column */}
        <div className="footer-col-brand">
          <Link className="wordmark wordmark-compact" href={href(locale)}>
            <span className="wordmark-title">Deniz Tören</span>
          </Link>
          <p className="footer-bio">
            {tr
              ? 'Küresel ekonomi, finansal piyasalar, kurumsal finans ve kitaplar üzerine bağımsız yazılar, analizler ve kişisel notlar.'
              : 'Independent essays, analyses and personal notes on the global economy, financial markets, corporate finance and books.'}
          </p>
          <p className="footer-disclaimer-note">
            {tr
              ? 'Bu sitede yer alan yazılar genel bilgilendirme niteliğindedir; kişiye özel yatırım tavsiyesi değildir.'
              : 'Essays and analyses on this site are for general informational purposes and do not constitute individual investment advice.'}
          </p>
        </div>

        {/* Publication Column */}
        <div className="footer-col">
          <h5>{tr ? 'Yazılar & Konular' : 'Writing & Topics'}</h5>
          <ul>
            <li>
              <Link href={href(locale, 'articles')}>{t.allArticles}</Link>
            </li>
            {(
              [
                'global-economy',
                'corporate-finance',
                'perspectives',
                'book-notes',
              ] as const
            ).map((cat) => (
              <li key={cat}>
                <Link href={`${href(locale, 'articles')}?category=${cat}`}>
                  {categoryNames[locale][cat]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Profile & Legal Column */}
        <div className="footer-col">
          <h5>{tr ? 'Profil & Bağlantılar' : 'Profile & Links'}</h5>
          <ul>
            <li>
              <Link href={href(locale, 'about')}>{t.nav.about}</Link>
            </li>
            <li>
              <a href={competenciesHref}>
                {tr ? 'Yetkinliklerim' : 'Competencies'}
              </a>
            </li>
            <li>
              <Link href={href(locale, 'contact')}>{t.nav.contact}</Link>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/deniztoren/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <Link href={href(locale, 'privacy')}>{t.privacy}</Link>
            </li>
            <li>
              <Link href={href(locale, 'disclaimer')}>{t.disclaimer}</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar container">
        <p>
          © {new Date().getFullYear()} Deniz Tören. {t.rights}
        </p>
        <p className="footer-tagline">{t.footer}</p>
      </div>
    </footer>
  );
}
