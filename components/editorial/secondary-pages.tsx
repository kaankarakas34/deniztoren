import { SectionWatermark } from '@/components/editorial/section-watermark';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  Globe,
  Landmark,
  Mail,
  Rocket,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import {
  getAbout,
  getHome,
  getMedia,
  getSettings,
  mediaEmbed,
} from '@/lib/content';
import { textFor } from '@/lib/copy';
import { formatDate, href, safeExternalUrl, type Locale } from '@/lib/site';
import { MediaPlayer } from '@/components/media/media-player';
import { prepareDocument } from '@/components/article/markdoc-body';

export async function MediaPage({
  locale,
  type,
}: {
  locale: Locale;
  type?: string;
}) {
  const t = textFor(locale);
  const all = await getMedia(locale);
  const items = all.filter((item) => !type || item.entry.type === type);
  return (
    <div className="container">
      <div className="page-heading">
        <p className="eyebrow">Video · Podcast</p>
        <h1>{t.nav.media}</h1>
        <p>
          {locale === 'tr'
            ? 'Ekonomi ve finans üzerine konuşmalar, farklı sesler ve yeni perspektifler.'
            : 'Conversations on economics and finance. Different voices and new perspectives.'}
        </p>
      </div>
      <nav
        className="category-links"
        style={{ paddingTop: 24 }}
        aria-label={t.nav.media}
      >
        {[
          ['', t.all],
          ['video', 'Video'],
          ['podcast', 'Podcast'],
        ].map(([value, label]) => (
          <Link
            key={value}
            href={`${href(locale, 'media')}${value ? `?type=${value}` : ''}`}
            aria-current={(type || '') === value ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      {items.length ? (
        <div className="media-grid">
          {items.map(({ slug, entry: p }) => {
            const embed = mediaEmbed(p.provider, p.url);
            const url = safeExternalUrl(p.url);
            return (
              <article className="media-card" key={slug}>
                {embed ? (
                  <MediaPlayer
                    title={p.title}
                    thumbnail={p.thumbnail}
                    alt={p.thumbnailAlt || ''}
                    embed={embed}
                    locale={locale}
                  />
                ) : null}
                <span className="eyebrow">
                  {p.provider} · {p.type}
                </span>
                <h2>{p.title}</h2>
                <p>{p.summary}</p>
                <p>
                  {p.publishDate ? formatDate(p.publishDate, locale) : ''}
                  {p.duration ? ` · ${p.duration}` : ''}
                </p>
                {url ? (
                  <a
                    className="text-link"
                    href={url}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {locale === 'tr'
                      ? 'Orijinal yayını aç'
                      : 'Open original publication'}
                    <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="empty-state">
          <h2>{t.mediaEmpty}</h2>
          <p>{t.mediaEmptyText}</p>
        </div>
      )}
    </div>
  );
}
export async function AboutPage({ locale }: { locale: Locale }) {
  const [about, home] = await Promise.all([getAbout(locale), getHome(locale)]);
  const t = textFor(locale);
  const tr = locale === 'tr';
  const bio = about
    ? prepareDocument((await about.biography()).node)
    : undefined;
  const portrait = about?.portrait || home?.heroPortrait;
  const portraitAlt =
    about?.portraitAlt || home?.heroPortraitAlt || 'Deniz Tören';
  const competenciesId = tr ? 'yetkinliklerim' : 'competencies';

  const expertiseCategories = tr
    ? [
        {
          icon: Building2,
          title: 'Kurumsal ve Ticari Finansman',
          items: [
            'Ticari ve Kurumsal Krediler',
            'Şirket Değerleme',
            'Startup Değerleme',
            'Şirket Satın Alma ve Birleşmesi (M&A)',
            'Dış Ticaret Finansmanı',
            'Alternatif Finansman Yöntemleri',
            'Proje Finansman ve Temelleri',
            'CEO’lar için Kurumsal Finansman',
            'İnşaat Taahhüt Sektöründe Kredilendirme',
            'Finansal Kurumlarla Stratejik İlişkilerin Yönetimi',
          ],
        },
        {
          icon: BarChart3,
          title: 'Finansal Yönetim ve Analiz',
          items: [
            'Finansal Analiz',
            'Bilanço Okuma Teknikleri',
            'Nakit Yönetimi, İşletme Sermayesi ve Bilanço Yönetimi',
            'Finansal Planlama',
            'Stratejik Finans Yönetimi',
            'Finansal Risk Yönetimi ve Uygulamaları',
            'Hazine Risk Yönetimi ve Uygulamaları',
            'Yorumlarla Her Şirket Yöneticisine Gerekli 100 Temel Rasyo',
            'Sektörel Bazlı Bilanço Yorumlama',
          ],
        },
        {
          icon: Rocket,
          title: 'Girişimcilik ve Startup Danışmanlığı',
          items: [
            'Girişimcilik',
            'Girişimciler için Asansör Konuşması Hazırlama',
            'Girişimciler için Yatırımcı Sunumu Hazırlama',
            'İş Planı Oluşturma ve Önceliklendirme',
            'Startup Değerleme',
            'Finansal Okuryazarlık (Startup odaklı)',
          ],
        },
        {
          icon: Users,
          title: 'Liderlik, Kurumsallaşma ve İnsan Kaynakları',
          items: [
            'Etkin Liderlik',
            'Aile Şirketlerinde Kurumsallaşma',
            'İşe Alım (Finans ve Finansman Alanlarında)',
            'Yöneticiler için Finans ve Finansal Okuryazarlık',
          ],
        },
        {
          icon: Landmark,
          title: 'Sermaye ve Yatırım Piyasaları',
          items: [
            'Yatırım Yönetimi, Değerleme ve Değerlendirme',
            'Portföy Yönetimi',
            'Borsalar (Kripto, Amerika Borsası, BİST)',
            'Tahvil & Bonolar',
            'Türev Piyasa İşlemleri',
            'Kripto Piyasaları',
            'Piyasalar ve Emtialar',
            'Çoklu Piyasalarda Teknik Analiz',
            'Harmonik Formasyonlar',
          ],
        },
        {
          icon: Globe,
          title: 'Makroekonomi ve Politika Analizleri',
          items: [
            'Türkiye Ekonomisi',
            'Dünya Ekonomisi',
            'Makro Analiz',
            'Para ve Maliye Politikası',
            'Dış Politika',
          ],
        },
        {
          icon: Wallet,
          title: 'Kişisel Finans ve Bireysel Yatırım',
          items: [
            'Kişisel Finans ve Fon Yönetimi',
            'Tasarruf & Yatırım',
            'Finansal Özgürlük için Bireysel Fon Yönetimi',
            'Gayrimenkul Yatırımı',
            'Yeşil Finans(man)',
            'Bütçe(leme)',
          ],
        },
      ]
    : [
        {
          icon: Building2,
          title: 'Corporate & Commercial Financing',
          items: [
            'Commercial & Corporate Credits',
            'Company Valuation',
            'Startup Valuation',
            'Mergers & Acquisitions (M&A)',
            'Foreign Trade Finance',
            'Alternative Financing Methods',
            'Project Finance & Fundamentals',
            'Corporate Finance for CEOs',
            'Lending in the Construction & Contracting Sector',
            'Strategic Financial Institution Relationship Management',
          ],
        },
        {
          icon: BarChart3,
          title: 'Financial Management & Analysis',
          items: [
            'Financial Analysis',
            'Balance Sheet Reading Techniques',
            'Cash Management, Working Capital & Balance Sheet Management',
            'Financial Planning',
            'Strategic Financial Management',
            'Financial Risk Management & Applications',
            'Treasury Risk Management & Applications',
            '100 Essential Ratios Every Executive Needs (with Commentary)',
            'Sector-Based Balance Sheet Interpretation',
          ],
        },
        {
          icon: Rocket,
          title: 'Entrepreneurship & Startup Advisory',
          items: [
            'Entrepreneurship',
            'Elevator Pitch Preparation for Founders',
            'Investor Pitch Deck Preparation',
            'Business Plan Creation & Prioritization',
            'Startup Valuation',
            'Financial Literacy (Startup-Focused)',
          ],
        },
        {
          icon: Users,
          title: 'Leadership, Governance & Human Resources',
          items: [
            'Effective Leadership',
            'Institutionalization in Family Businesses',
            'Hiring & Recruitment (Finance & Financing Roles)',
            'Finance & Financial Literacy for Executives',
          ],
        },
        {
          icon: Landmark,
          title: 'Capital & Investment Markets',
          items: [
            'Investment Management, Valuation & Appraisal',
            'Portfolio Management',
            'Exchanges (Crypto, US Equities, BIST)',
            'Bonds & Fixed Income',
            'Derivatives Market Transactions',
            'Crypto Markets',
            'Markets & Commodities',
            'Multi-Market Technical Analysis',
            'Harmonic Patterns',
          ],
        },
        {
          icon: Globe,
          title: 'Macroeconomics & Policy Analysis',
          items: [
            'Turkish Economy',
            'Global Economy',
            'Macro Analysis',
            'Monetary & Fiscal Policy',
            'Foreign Policy',
          ],
        },
        {
          icon: Wallet,
          title: 'Personal Finance & Individual Investing',
          items: [
            'Personal Finance & Fund Management',
            'Saving & Investing',
            'Personal Fund Management for Financial Freedom',
            'Real Estate Investment',
            'Green Finance',
            'Budgeting',
          ],
        },
      ];

  const experiences = tr
    ? [
        {
          company: 'Nurol İnşaat ve Ticaret A.Ş.',
          period: 'Tem 2023 – Günümüz · İstanbul',
          roles: [
            {
              title: 'International Finance Manager (Overseas Projects)',
              dates: 'Nis 2025 – Günümüz',
              summary:
                'Körfez piyasasından sağlanan ve Türkiye’de bu alanda bugüne kadar gerçekleştirilen en büyük finansman olma özelliğini taşıyan 5 yıl vadeli, 300 Milyon ABD Doları tutarındaki sendikasyon finansmanı işleminde kilit rol üstlendi.',
            },
            {
              title: 'Assistant Manager Finance',
              dates: 'Tem 2023 – May 2025',
              summary:
                '250 Milyon ABD Doları tutarındaki tahvil ihracı sürecini yönetti; CFO ofisi için özel finansal stratejiler geliştirdi ve yurt dışı şubeler dahil 10 kişilik ekip için kapsamlı eğitim programı oluşturdu.',
            },
          ],
        },
        {
          company: 'A&T BANK',
          period: 'Eyl 2017 – Tem 2023 · İstanbul',
          roles: [
            {
              title: 'Corporate and Commercial Credits Supervisor',
              dates: 'Eyl 2017 – Tem 2023',
              summary:
                'Büyük kurumsal müşterilerin C-level yöneticileriyle stratejik iş ortaklıkları kurarak 10 Milyar TL’yi aşan nakdi ve gayrinakdi kredi hacmini yönetti.',
            },
          ],
        },
        {
          company: 'Kuveyt Türk Katılım Bankası',
          period: 'Haz 2013 – Şub 2017 · Kocaeli & İstanbul',
          roles: [
            {
              title: 'Commercial Credits Supervisor',
              dates: 'Kas 2014 – Şub 2017',
              summary:
                '112 ticari şube ile 3 Milyar TL’yi aşan nakdi kredi hacmini yönetti; iç müşteri memnuniyeti anketinde 2 yıl üst üste birincilik elde etti.',
            },
            {
              title: 'Financial Analyst',
              dates: 'Haz 2013 – Kas 2014',
              summary:
                'Finansal tablo analizi, genel kabul görmüş muhasebe ilkeleri (GAAP) ve nakit akışı analizleri yürüttü.',
            },
          ],
        },
      ]
    : [
        {
          company: 'Nurol Construction and Trading Co. Inc.',
          period: 'Jul 2023 – Present · Istanbul',
          roles: [
            {
              title: 'International Finance Manager (Overseas Projects)',
              dates: 'Apr 2025 – Present',
              summary:
                'Played a major role in the execution of a 5-year USD 300 Million Syndicated Financing Facility from the Gulf market, which stands as the largest financing of its kind ever arranged in Turkey.',
            },
            {
              title: 'Assistant Manager Finance',
              dates: 'Jul 2023 – May 2025',
              summary:
                'Managed the $250 Million bond issuance process; developed tailored strategies for the CFO and championed a comprehensive training program for a 10-person team including foreign branches.',
            },
          ],
        },
        {
          company: 'A&T BANK',
          period: 'Sep 2017 – Jul 2023 · Istanbul',
          roles: [
            {
              title: 'Corporate and Commercial Credits Supervisor',
              dates: 'Sep 2017 – Jul 2023',
              summary:
                'Established strategic partnerships with C-level executives of major corporate clients, managing a cash and non-cash credit volume exceeding ₺10 Billion.',
            },
          ],
        },
        {
          company: 'Kuveyt Turk Participation Bank',
          period: 'Jun 2013 – Feb 2017 · Kocaeli & Istanbul',
          roles: [
            {
              title: 'Commercial Credits Supervisor',
              dates: 'Nov 2014 – Feb 2017',
              summary:
                'Managed a cash credit volume exceeding ₺3 Billion across 112 commercial branches and ranked first in the internal customer satisfaction survey for 2 consecutive years.',
            },
            {
              title: 'Financial Analyst',
              dates: 'Jun 2013 – Nov 2014',
              summary:
                'Conducted financial statement analysis, GAAP reviews and cash flow modeling.',
            },
          ],
        },
      ];

  const educations = tr
    ? [
        {
          school: 'International Dublin University',
          degree: 'Doktora (PhD) — Uluslararası Ticaret ve Finans',
          dates: 'Tem 2023 – Tem 2027',
          note: 'Uluslararası ticaret ve finans alanında devam eden doktora çalışması.',
        },
        {
          school: 'Hacettepe Üniversitesi',
          degree: 'Lisans — Uluslararası İlişkiler',
          dates: '2006 – 2011 · Not Ortalaması: 3.65',
          note: 'Bölüm 3.’sü olarak onur derecesiyle mezuniyet; Almanya’da 1 yıl Erasmus programı.',
        },
      ]
    : [
        {
          school: 'International Dublin University',
          degree: 'Doctor of Philosophy (PhD) — International Trade and Finance',
          dates: 'Jul 2023 – Jul 2027',
          note: 'Ongoing doctoral research in international trade and finance.',
        },
        {
          school: 'Hacettepe University',
          degree: 'Bachelor’s Degree — International Relations and Affairs',
          dates: '2006 – 2011 · GPA: 3.65',
          note: 'Graduated 3rd in the department with honors; attended a 1-year Erasmus program in Germany.',
        },
      ];

  const licenses = tr
    ? [
        {
          title: 'Kurumsal Yönetim Derecelendirme Lisansı',
          issuer: 'Sermaye Piyasası Kurulu (SPK)',
          date: 'Aralık 2018',
        },
        {
          title: 'Dış Ticaret Finansmanı (ECA, Türk Eximbank ve KOBİ Kredileri)',
          issuer: 'Türkiye Bankalar Birliği (TBB)',
          date: 'Ekim 2019',
        },
      ]
    : [
        {
          title: 'Corporate Governance Rating Licence',
          issuer: 'Capital Markets Board of Türkiye (CMB)',
          date: 'Dec 2018',
        },
        {
          title: 'Foreign Trade Finance (ECA, Türk Eximbank and SME Credits)',
          issuer: 'Banks Association of Türkiye (TBB)',
          date: 'Oct 2019',
        },
      ];

  return (
    <div className="subpage-shell">
      <section className="subpage-hero with-section-watermark">
        <SectionWatermark motif="ankara" eager />
        <div className="container about-hero-grid">
          <div className="subpage-hero-copy">
            <h1>Deniz Tören</h1>
            <p className="about-role-line">
              {tr
                ? 'International Finance Manager · Nurol İnşaat ve Ticaret A.Ş. · İstanbul, Türkiye'
                : 'International Finance Manager · Nurol Construction and Trading Co. Inc. · Istanbul, Türkiye'}
            </p>
            <p className="subpage-hero-lead">
              {about?.intro ||
                (tr
                  ? 'Kurumsal Krediler · Kurumsal Finans · Proje Finansmanı · Nakit Yönetimi · Sendikasyon Kredileri · Uluslararası Finans · Dış Ticaret Finansmanı · Murabaha · Hazine'
                  : 'Commercial Credits · Corporate Finance · Project Finance · Cash Management · Syndication Loan · International Finance · Trade Finance · Murabaha Transactions · Treasury')}
            </p>
            <div className="subpage-hero-actions">
              <a className="button-gold" href={`#${competenciesId}`}>
                {tr ? 'Yetkinliklerim' : 'My Competencies'}
                <ArrowDown size={17} aria-hidden="true" />
              </a>
              <Link
                className="button-secondary-light"
                href={href(locale, 'articles')}
              >
                <BookOpen size={16} aria-hidden="true" />
                {tr ? 'Yazılarımı Oku' : 'Read My Writing'}
              </Link>
              <a
                className="hero-text-link"
                href="https://www.linkedin.com/in/deniztoren/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Briefcase size={15} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {portrait ? (
            <figure className="portrait-frame about-portrait">
              <Image
                src={portrait}
                alt={portraitAlt}
                fill
                sizes="(max-width: 760px) 100vw, 360px"
                className="portrait-image"
                priority
              />
            </figure>
          ) : (
            <div className="about-monogram-box" aria-hidden="true">
              <span>DT</span>
            </div>
          )}
        </div>
      </section>

      {/* Biography Section */}
      <section className="subpage-section bg-white with-section-watermark">
        <SectionWatermark motif="tembusu" />
        <div className="container about-bio-layout">
          <div className="about-narrative">
            <h2 className="section-heading-serif">{t.nav.about}</h2>
            {bio ? (
              <div className="prose">{bio.content}</div>
            ) : (
              <div className="about-prose-stack">
                <p>
                  {tr
                    ? '13 yılı aşkın kurumsal krediler ve finans deneyimine sahibim. Finansal analiz ve raporlama, kurumsal krediler, risk yönetimi, nakit yönetimi ve kredi analizi alanlarındaki birikimim; şirketlerin, sektörlerin ve piyasaların güçlü ve kırılgan yönlerini hızla değerlendirmemi sağlıyor.'
                    : 'I have 13+ years of Corporate Credits and Finance experience. My background across Financial Analysis & Reporting, Corporate Credits, Risk Management, Cash Management and Credit Analysis enables me to rapidly evaluate the strengths and vulnerabilities of companies, sectors and markets.'}
                </p>
                <p>
                  {tr
                    ? 'Bankacılık sektöründeki 10 yıllık kurumsal finans deneyimimin yanı sıra, 2020 yılından bu yana üniversitelerde gönüllü eğitimler veriyor; girişimleri destekleyen sivil toplum kuruluşlarında finans, stratejik karar alma, finansal planlama ve yatırım konularında mentorluk sağlıyorum. Bankacılıktaki bilgi ve birikimimi reel sektöre aktarmak amacıyla 2023 yılında, ENR TOP 250 Uluslararası Müteahhitler listesinde 125. sırada yer alan Nurol İnşaat bünyesine katıldım.'
                    : 'In addition to 10 years of corporate finance experience in the banking sector, since 2020 I have provided voluntary trainings at universities and advisory on finance, strategic decision-making, financial planning and investment within NGOs supporting startups. In 2023, I transitioned to the construction sector with Nurol Construction—ranked 125th in the TOP 250 International Contractors list—to bring my banking expertise to the real sector.'}
                </p>
                <p>
                  {tr
                    ? 'Hacettepe Üniversitesi Uluslararası İlişkiler bölümünden bölüm 3.’sü olarak onur derecesiyle mezun oldum ve Almanya’da 1 yıl Erasmus programına katıldım. Temmuz 2023’ten bu yana International Dublin University bünyesinde Uluslararası Ticaret ve Finans doktora (PhD) programına devam ediyorum. Ekip liderliği, finansal piyasalardaki güncel gelişmeler, nakit yönetimi, insan yönetimi ve stratejik karar alma başlıca ilgi alanlarım arasında yer alıyor.'
                    : 'I hold a Bachelor’s degree in International Relations from Hacettepe University, graduating third in the department with honors, and completed a 1-year Erasmus program in Germany. Since July 2023, I have been pursuing my PhD in International Trade and Finance at International Dublin University. My primary interests include team leadership, financial market developments, cash management, people management and strategic decision-making.'}
                </p>
              </div>
            )}
          </div>

          <aside className="about-highlights-panel">
            <h3>{tr ? 'Kısa Özet' : 'At a Glance'}</h3>
            <dl className="profile-facts-list">
              <div>
                <dt>{tr ? 'Deneyim' : 'Experience'}</dt>
                <dd>{tr ? '13+ Yıl Kurumsal Krediler & Finans' : '13+ Years Corporate Credits & Finance'}</dd>
              </div>
              <div>
                <dt>{tr ? 'Mevcut Görev' : 'Current Role'}</dt>
                <dd>
                  {tr
                    ? 'International Finance Manager · Nurol İnşaat ve Ticaret A.Ş.'
                    : 'International Finance Manager · Nurol Construction & Trading'}
                </dd>
              </div>
              <div>
                <dt>{tr ? 'Öne Çıkan İşlem' : 'Landmark Transaction'}</dt>
                <dd>
                  {tr
                    ? 'USD 300M 5 Yıl Vadeli Körfez Sendikasyonu (Türkiye’de türünün en büyüğü) · $250M Tahvil İhracı'
                    : 'USD 300M 5-Year Gulf Syndicated Facility (largest of its kind in Turkey) · $250M Bond Issuance'}
                </dd>
              </div>
              <div>
                <dt>{tr ? 'Akademik' : 'Academic'}</dt>
                <dd>{tr ? 'Doktora (PhD) Adayı · Uluslararası Ticaret ve Finans' : 'PhD Candidate · International Trade & Finance'}</dd>
              </div>
              <div>
                <dt>{tr ? 'Gönüllü Katkı' : 'Voluntary Work'}</dt>
                <dd>{tr ? 'Üniversite Eğitimleri & Startup STK Mentorluğu (2020+)' : 'University Trainings & Startup NGO Mentoring (2020+)'}</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Yetkinliklerim & Uzmanlık Alanlarım Section (Ivory Surface) */}
      <section
        className="subpage-section bg-ivory competencies-surface with-section-watermark"
        id={competenciesId}
        aria-labelledby="competencies-heading"
      >
        <SectionWatermark motif="japanese-wave" />
        <div className="container">
          <div className="subpage-section-head">
            <h2 id="competencies-heading" className="section-heading-serif">
              {tr
                ? 'Yetkinliklerim ve Uzmanlık Alanlarım'
                : 'Competencies & Areas of Expertise'}
            </h2>
            <p className="section-lead-text">
              {tr
                ? 'Kurumsal finansmandan makroekonomiye, girişimcilikten sermaye piyasalarına uzanan 7 ana uzmanlık alanı ve resmi lisanslar.'
                : 'Seven core areas of expertise spanning corporate financing, macroeconomics, entrepreneurship and capital markets, alongside official licences.'}
            </p>
          </div>

          <div className="expertise-categories-grid">
            {expertiseCategories.map((category) => {
              const Icon = category.icon;
              return (
                <article key={category.title} className="expertise-category-card">
                  <div className="expertise-category-head">
                    <Icon size={19} className="gold-icon" aria-hidden="true" />
                    <h3>{category.title}</h3>
                  </div>
                  <ul className="expertise-items-list">
                    {category.items.map((item) => (
                      <li key={item} className="competency-item">
                        <Check
                          size={14}
                          className="practice-check"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}

            {/* 8th Balanced Slot: Licences & Certifications */}
            <article className="expertise-category-card expertise-licences-card">
              <div className="expertise-category-head">
                <Award size={19} className="gold-icon" aria-hidden="true" />
                <h3>
                  {tr ? 'Lisans ve Sertifikalar' : 'Licences & Certifications'}
                </h3>
              </div>
              <div className="credentials-list">
                {licenses.map((lic) => (
                  <div key={lic.title} className="credential-row">
                    <strong>{lic.title}</strong>
                    <span>
                      {lic.issuer} · {lic.date}
                    </span>
                  </div>
                ))}
              </div>
              <a
                className="practice-action-link competencies-linkedin-link"
                href="https://www.linkedin.com/in/deniztoren/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  {tr
                    ? 'Tüm 6 Lisansı LinkedIn’de Gör'
                    : 'View All 6 Licences on LinkedIn'}
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Experience & Education Section (White Surface) */}
      <section className="subpage-section bg-white with-section-watermark">
        <SectionWatermark motif="arctic-voyage" />
        <div className="container career-education-grid">
          <div>
            <h2 className="section-heading-serif">
              {tr ? 'Kariyer Deneyimi' : 'Experience'}
            </h2>
            <div className="career-timeline">
              {experiences.map((exp) => (
                <article key={exp.company} className="career-company-block">
                  <div className="career-company-head">
                    <h3>{exp.company}</h3>
                    <span>{exp.period}</span>
                  </div>
                  <div className="career-roles-stack">
                    {exp.roles.map((role) => (
                      <div key={role.title} className="career-role-item">
                        <div className="career-role-top">
                          <strong>{role.title}</strong>
                          <span>{role.dates}</span>
                        </div>
                        <p>{role.summary}</p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="section-heading-serif">
              {tr ? 'Eğitim' : 'Education'}
            </h2>
            <div className="education-timeline">
              {educations.map((edu) => (
                <article key={edu.school} className="education-entry">
                  <h3>{edu.school}</h3>
                  <strong>{edu.degree}</strong>
                  <span className="education-dates">{edu.dates}</span>
                  <p>{edu.note}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Bridge */}
      <section className="subpage-section bg-ivory with-section-watermark">
        <SectionWatermark motif="sea-turtle" />
        <div className="container">
          <div className="about-bridge-grid">
            <Link href={href(locale, 'articles')} className="bridge-link-row">
              <TrendingUp size={20} className="gold-icon" aria-hidden="true" />
              <div>
                <strong>{tr ? 'Yazılar & Analizler' : 'Articles & Analysis'}</strong>
                <span>
                  {tr
                    ? 'Küresel ekonomi, piyasalar ve strateji üzerine derinlemesine notlar'
                    : 'In-depth commentary on the global economy and financial markets'}
                </span>
              </div>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <a
              href="https://www.linkedin.com/in/deniztoren/"
              target="_blank"
              rel="noopener noreferrer"
              className="bridge-link-row"
            >
              <Briefcase size={20} className="gold-icon" aria-hidden="true" />
              <div>
                <strong>LinkedIn</strong>
                <span>
                  {tr
                    ? 'Profesyonel profil, tüm lisanslar ve güncel paylaşımlar'
                    : 'Full profile, licences and recent updates'}
                </span>
              </div>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <Link href={href(locale, 'contact')} className="bridge-link-row">
              <Mail size={20} className="gold-icon" aria-hidden="true" />
              <div>
                <strong>{t.nav.contact}</strong>
                <span>
                  {tr
                    ? 'Yazılar hakkında sorular, medya ve işbirliği için doğrudan iletişim'
                    : 'Direct contact for reader questions, media and collaborations'}
                </span>
              </div>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export async function ContactPage({
  locale,
  service,
  course,
  intent,
}: {
  locale: Locale;
  service?: string;
  course?: string;
  intent?: string;
}) {
  const t = textFor(locale);
  const tr = locale === 'tr';
  const settings = await getSettings();
  const email =
    settings?.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)
      ? settings.email
      : undefined;
  const linkedin = safeExternalUrl(settings?.linkedin);

  const selectedTopic = service || course;
  const isSyllabus = intent === 'syllabus';
  const topicTypeLabel = selectedTopic
    ? isSyllabus
      ? tr
        ? 'İçerik Talebi'
        : 'Content Request'
      : tr
        ? 'İletişim Konusu'
        : 'Inquiry Topic'
    : undefined;

  const mailtoHref = email
    ? selectedTopic
      ? `mailto:${email}?subject=${encodeURIComponent(`${topicTypeLabel}: ${selectedTopic}`)}`
      : `mailto:${email}`
    : undefined;

  const pathways = tr
    ? [
        {
          icon: BookOpen,
          title: 'Yazılar & Okuyucu Soruları',
          desc: 'Yayınlanan yazılar, analizler ve kitap notları üzerine görüş veya sorularınızı paylaşın.',
          subject: 'Yazılar Hakkında — Okuyucu Notu',
        },
        {
          icon: TrendingUp,
          title: 'Basın, Podcast & Konuşma Davetleri',
          desc: 'Ekonomi ve finans üzerine medya değerlendirmeleri, röportaj ve etkinlik davetleri.',
          subject: 'Medya & Konuşma Daveti',
        },
        {
          icon: Mail,
          title: 'İşbirliği & Genel İletişim',
          desc: 'Ortak projeler, editoryal katkılar veya doğrudan iletişim için e-posta gönderin.',
          subject: 'İşbirliği & İletişim',
        },
      ]
    : [
        {
          icon: BookOpen,
          title: 'Writing & Reader Notes',
          desc: 'Share thoughts, feedback or questions regarding published essays and book notes.',
          subject: 'Reader Note — Writing',
        },
        {
          icon: TrendingUp,
          title: 'Media, Podcasts & Speaking',
          desc: 'Press commentary, podcast conversations and conference speaking invitations.',
          subject: 'Media & Speaking Invitation',
        },
        {
          icon: Mail,
          title: 'Collaborations & General Contact',
          desc: 'Reach out directly for editorial collaborations or general correspondence.',
          subject: 'Collaboration & Contact',
        },
      ];

  return (
    <div className="subpage-shell">
      <section className="subpage-hero contact-watermark-surface with-section-watermark">
        <SectionWatermark motif="sterling" eager />
        <div className="container subpage-hero-inner">
          <div className="subpage-hero-copy">
            <h1>{t.nav.contact}</h1>
            <p className="subpage-hero-lead">
              {tr
                ? 'Yazılar hakkında sorularınız, paylaşmak istediğiniz bir görüşünüz, medya veya işbirliği talepleriniz için doğrudan iletişime geçebilirsiniz.'
                : 'Reach out directly with questions about my writing, a perspective to share, speaking invitations or editorial collaborations.'}
            </p>
          </div>
        </div>
      </section>

      <section className="subpage-section bg-white with-section-watermark">
        <SectionWatermark motif="konark" />
        <div className="container contact-split-layout">
          <div className="contact-primary-column">
            {selectedTopic ? (
              <div className="inquiry-context-banner">
                <span className="inquiry-context-label">{topicTypeLabel}</span>
                <p className="inquiry-context-title">{selectedTopic}</p>
                <p className="inquiry-context-note">
                  {tr
                    ? 'Aşağıdaki e-posta bağlantısına tıkladığınızda konu başlığı otomatik olarak doldurulacaktır.'
                    : 'Clicking the email button below pre-fills the subject line for this inquiry.'}
                </p>
              </div>
            ) : null}

            <h2 className="section-heading-serif">
              {tr ? 'Doğrudan E-Posta & Kanallar' : 'Direct Channels'}
            </h2>
            <p className="section-lead-text">
              {tr
                ? 'Tüm kurumsal ve bireysel talepler doğrudan değerlendirilir ve en geç 2 iş günü içinde yanıtlanır.'
                : 'All corporate and individual enquiries are reviewed directly and answered within two business days.'}
            </p>

            {email && mailtoHref ? (
              <div className="contact-direct-actions">
                <a className="button-navy" href={mailtoHref}>
                  <Mail size={17} aria-hidden="true" />
                  <span>{email}</span>
                </a>
                {linkedin ? (
                  <a
                    className="text-secondary-link"
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    LinkedIn
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="notice">
                {tr
                  ? 'İletişim e-posta adresi henüz yayınlanmadı.'
                  : 'The contact email has not been published yet.'}
              </p>
            )}
          </div>

          <div className="contact-pathways-column">
            <h3>{tr ? 'Konuya Göre Hızlı İletişim' : 'Select an Enquiry Topic'}</h3>
            <div className="contact-pathways-list">
              {pathways.map((item) => {
                const Icon = item.icon;
                const pathwayHref = email
                  ? `mailto:${email}?subject=${encodeURIComponent(item.subject)}`
                  : '#';
                return (
                  <a key={item.title} href={pathwayHref} className="pathway-row">
                    <Icon size={19} className="gold-icon" aria-hidden="true" />
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.desc}</p>
                    </div>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
const legal = {
  tr: {
    privacy: {
      title: 'Gizlilik',
      intro:
        'Bu yayının temelinde, gereksiz kişisel veri toplamayan bir okuma deneyimi var.',
      sections: [
        [
          'Ziyaret ve içerik',
          'Siteyi okumak için hesap açmanız gerekmez. Bu sürümde ziyaretçi hesabı, yorum veritabanı veya uygulama içi abone kaydı bulunmaz.',
        ],
        [
          'İletişim ve dış hizmetler',
          'Bir e-posta bağlantısını kullanırsanız mesajınız kendi e-posta uygulamanız üzerinden gönderilir. Harici abonelik ve sosyal medya bağlantılarında ilgili sağlayıcının politikası geçerlidir.',
        ],
        [
          'Medya ve teknik kayıtlar',
          'Medya oynatıcıları siz yüklemeyi seçene kadar üçüncü tarafa bağlanmaz. Hosting sağlayıcısı hizmetin sunulması için teknik erişim kayıtları işleyebilir. Gerçek hizmet sağlayıcıları yayın öncesi bu metinde güncellenmelidir.',
        ],
      ],
    },
    cookies: {
      title: 'Çerez Politikası',
      intro:
        'Bu sürümde reklam veya ziyaretçi analitiği hizmeti etkin değildir.',
      sections: [
        [
          'Dil ve yerel tercihler',
          'Dil seçimi ve editör gibi özellikler, gerekli yerel tercihler veya oturum bilgileri kullanabilir. Editör oturumu yalnız yetkili içerik yöneticileri içindir.',
        ],
        [
          'İsteğe bağlı medya',
          'YouTube veya Spotify oynatıcısını yüklemeyi seçerseniz ilgili sağlayıcıya bağlanırsınız; sağlayıcı kendi çerez ve gizlilik koşullarını uygular. Oynatıcı varsayılan olarak yüklenmez.',
        ],
        [
          'Değişiklikler',
          'Yeni bir analiz, abonelik veya medya hizmeti eklendiğinde bu açıklama ve gerekli tercihler gerçek uygulamaya göre güncellenmelidir.',
        ],
      ],
    },
    disclaimer: {
      title: 'Yatırım Uyarısı',
      intro:
        'Bu sitedeki içerikler genel bilgi ve editoryal değerlendirme amacı taşır.',
      sections: [
        [
          'Kişisel yatırım tavsiyesi değildir',
          'Yazılar, kişisel mali durumunuz veya risk tercihleriniz değerlendirilerek hazırlanmış bir yatırım önerisi değildir.',
        ],
        [
          'Risk ve veri',
          'Finansal varlıkların değeri değişebilir; geçmiş sonuçlar gelecekteki sonuçları garanti etmez. Veri kaynağı ve tarihi, ilgili içerikte belirtilir. Canlı veri bağlantısı olmayan alanlarda güncel fiyat iddiasında bulunulmaz.',
        ],
        [
          'Bağımsız değerlendirme',
          'Bir finansal karar vermeden önce bilgilerin güncelliğini ve kendi koşullarınıza uygunluğunu değerlendirmeniz gerekir.',
        ],
      ],
    },
  },
  en: {
    privacy: {
      title: 'Privacy',
      intro:
        'This publication is designed around a reading experience that avoids unnecessary collection of personal data.',
      sections: [
        [
          'Reading and content',
          'You do not need an account to read the site. This version has no visitor accounts, comment database or in-app subscription records.',
        ],
        [
          'Contact and external services',
          'Email links use your own email application. External subscription and social media services apply their own privacy policies.',
        ],
        [
          'Media and technical records',
          'Media players do not connect to third parties until you choose to load them. The hosting provider may process technical access logs. Actual service providers must be added here before publication.',
        ],
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      intro:
        'No advertising or visitor analytics service is enabled in this version.',
      sections: [
        [
          'Language and preferences',
          'Language selection and the editor may use necessary preferences or session information. Editor sessions are for authorised content managers only.',
        ],
        [
          'Optional media',
          'Loading a YouTube or Spotify player connects you to that provider, which applies its own cookie and privacy policies. Players are not loaded by default.',
        ],
        [
          'Changes',
          'When analytics, subscription or media services change, this notice and any required controls must be updated to reflect the actual implementation.',
        ],
      ],
    },
    disclaimer: {
      title: 'Disclaimer',
      intro:
        'Content on this site is provided for general information and editorial discussion.',
      sections: [
        [
          'Not personalised investment advice',
          'Articles do not constitute investment recommendations prepared for your individual financial circumstances or risk preferences.',
        ],
        [
          'Risk and data',
          'Financial asset values can change. Past performance does not guarantee future outcomes. Data sources and dates are identified in the relevant content. Areas without live feeds do not claim to show current prices.',
        ],
        [
          'Independent assessment',
          'Before making a financial decision, consider whether the information is current and suitable for your own circumstances.',
        ],
      ],
    },
  },
};
export function LegalPage({
  locale,
  section,
}: {
  locale: Locale;
  section: 'privacy' | 'cookies' | 'disclaimer';
}) {
  const page = legal[locale][section];
  return (
    <div className="container">
      <div className="page-heading">
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </div>
      <div className="simple-content">
        {page.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
