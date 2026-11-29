import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  getAbout,
  getHome,
  getMedia,
  getPosts,
  getSettings,
} from '@/lib/content';
import { textFor } from '@/lib/copy';
import {
  categoryNames,
  formatDate,
  href,
  safeExternalUrl,
  type Locale,
} from '@/lib/site';
import { EditorialIntro } from '@/components/motion/editorial-intro';
import { Newsletter } from './newsletter';
import { storyHref } from './story-card';

export async function EditorialHome({ locale }: { locale: Locale }) {
  const [home, posts, settings, media, about] = await Promise.all([
    getHome(locale),
    getPosts(locale),
    getSettings(),
    getMedia(locale),
    getAbout(locale),
  ]);
  const t = textFor(locale);
  const tr = locale === 'tr';
  const featured = posts.find((post) => post.entry.featured) ?? posts[0];
  const restPosts = posts.filter((post) => post.slug !== featured?.slug);
  const railPosts = restPosts.slice(0, 4);
  const morePosts = restPosts.slice(4, 7);
  const newsletter = safeExternalUrl(settings?.newsletterUrl);
  const portrait = home?.heroPortrait || about?.portrait;
  const portraitAlt = home?.heroPortrait
    ? home.heroPortraitAlt
    : about?.portraitAlt;

  const focusAreas = about?.expertise?.length
    ? about.expertise
    : tr
      ? [
          'Kurumsal Finans, Ticari Krediler ve Proje Finansmanı',
          'Uluslararası Finans, Sendikasyon Kredileri ve Tahvil İhracı',
          'Nakit Yönetimi, Hazine, Dış Ticaret Finansmanı ve Murabaha',
          'Finansal Analiz, Risk Yönetimi ve Stratejik Karar Alma',
        ]
      : [
          'Corporate Finance, Commercial Credits & Project Finance',
          'International Finance, Syndication Loans & Bond Issuance',
          'Cash Management, Treasury, Trade Finance & Murabaha',
          'Financial Analysis, Risk Management & Strategic Decision-Making',
        ];

  const competenciesHref = `${href(locale, 'about')}#${tr ? 'yetkinliklerim' : 'competencies'}`;

  const expertiseAreas = tr
    ? [
        {
          title: 'Kurumsal ve Ticari Finansman',
          desc: 'Ticari ve kurumsal krediler, proje finansmanı, sendikasyon yapıları, şirket değerleme, M&A ve dış ticaret finansmanı.',
        },
        {
          title: 'Finansal Yönetim ve Analiz',
          desc: 'Bilanço okuma, nakit dönüşüm döngüsü, işletme sermayesi, 13 haftalık nakit planlaması, hazine ve finansal risk yönetimi.',
        },
        {
          title: 'Girişimcilik ve Startup Danışmanlığı',
          desc: 'İş modeli doğrulama, birim ekonomi, yatırımcı sunumu, erken aşama değerleme ve büyüme planlaması.',
        },
        {
          title: 'Liderlik ve Kurumsallaşma',
          desc: 'Aile şirketlerinde finansal yönetişim, yetki devri, üst yönetim karar çerçeveleri ve finansal okuryazarlık.',
        },
        {
          title: 'Sermaye ve Yatırım Piyasaları',
          desc: 'Portföy dengesi, tahvil ve bono dinamikleri, türev araçlarla risk yönetimi ve çoklu piyasa perspektifi.',
        },
        {
          title: 'Makroekonomi ve Politika Analizleri',
          desc: 'Türkiye ve dünya ekonomisi, para ve maliye politikası uyumu, küresel faiz döngüleri ve jeopolitik etkiler.',
        },
        {
          title: 'Kişisel Finans ve Bireysel Yatırım',
          desc: 'Tasarruf-yatırım dengesi, bütçeleme disiplini, bireysel fon yönetimi ve uzun vadeli finansal planlama.',
        },
      ]
    : [
        {
          title: 'Corporate & Commercial Finance',
          desc: 'Commercial credits, project finance, syndicated facilities, valuation, M&A and trade finance.',
        },
        {
          title: 'Financial Management & Analysis',
          desc: 'Balance sheet analysis, cash conversion cycle, working capital, 13-week cash flow and treasury risk.',
        },
        {
          title: 'Entrepreneurship & Startup Advisory',
          desc: 'Business model validation, unit economics, investor decks, early-stage valuation and growth planning.',
        },
        {
          title: 'Leadership & Governance',
          desc: 'Family business financial governance, delegation, executive decision frameworks and financial literacy.',
        },
        {
          title: 'Capital & Investment Markets',
          desc: 'Portfolio balance, bond dynamics, derivatives risk management and multi-market analysis.',
        },
        {
          title: 'Macroeconomics & Policy',
          desc: 'Turkish and global economy, monetary-fiscal alignment, global rate cycles and geopolitical impact.',
        },
        {
          title: 'Personal Finance & Investing',
          desc: 'Savings-investment balance, budgeting discipline, fund management and long-term financial planning.',
        },
      ];

  return (
    <div className="executive-home heritage-home">
      {/* 1. HERITAGE COVER HERO (OLD PARCHMENT + HERITAGE INK) */}
      <section className="heritage-hero" aria-labelledby="home-heading">
        <div className="heritage-hero-grid container">
          <EditorialIntro>
            <p className="eyebrow heritage-hero-eyebrow">
              {tr
                ? 'Kurumsal Finansman · Analiz · Değer'
                : 'Corporate Finance · Analysis · Value'}
            </p>
            <h1 id="home-heading" className="hero-title heritage-hero-title">
              {home?.headline ||
                (tr
                  ? 'Rakamların ötesinde,\nbüyük resme bakış.'
                  : 'Beyond the numbers.\nA broader perspective.')}
            </h1>

            <p className="hero-intro heritage-hero-spot">
              {home?.intro ||
                (tr
                  ? 'Merhaba, ben Deniz Tören. Küresel ekonomi, finansal piyasalar, kurumsal finans ve kitaplar üzerine bağımsız yazılar, analizler ve kişisel notlar paylaşıyorum.'
                  : 'I’m Deniz Tören. Here I publish independent essays, market analyses and personal notes on the global economy, financial markets, corporate finance and books.')}
            </p>

            <div className="hero-actions">
              <Link className="heritage-btn-primary" href={href(locale, 'articles')}>
                {tr ? 'Yazıları İncele' : 'Explore Essays'}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="heritage-btn-secondary" href={href(locale, 'about')}>
                {t.nav.about}
              </Link>
            </div>

            <div className="heritage-inline-links">
              <a href={competenciesHref} className="heritage-text-link">
                {tr ? 'Yetkinliklerim' : 'Competencies'}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <span className="heritage-sep" aria-hidden="true">
                /
              </span>
              <a
                href="https://www.linkedin.com/in/deniztoren/"
                target="_blank"
                rel="noopener noreferrer"
                className="heritage-text-link"
              >
                LinkedIn
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <span className="heritage-sep" aria-hidden="true">
                /
              </span>
              <Link href={href(locale, 'contact')} className="heritage-text-link">
                {t.nav.contact}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </EditorialIntro>

          {/* Right 5 Columns: Crisp Editorial Author Dossier & Latest Issue */}
          <aside
            className="heritage-dossier"
            aria-label={tr ? 'Yazar künyesi ve öne çıkan dosya' : 'Author dossier and latest issue'}
          >
            <div className="heritage-dossier-top">
              {portrait ? (
                <div className="heritage-hero-portrait-frame">
                  <Image
                    src={portrait}
                    alt={portraitAlt || 'Deniz Tören'}
                    fill
                    sizes="120px"
                    className="heritage-portrait-img"
                    priority
                  />
                </div>
              ) : null}
              <div className="heritage-portrait-caption">
                <span className="eyebrow">{tr ? 'Yazar' : 'Author'}</span>
                <strong>Deniz Tören</strong>
                <span>
                  {tr
                    ? 'International Finance Manager · Nurol İnşaat'
                    : 'International Finance Manager · Nurol Construction'}
                </span>
              </div>
            </div>

            {featured ? (
              <div className="heritage-dossier-issue">
                <span className="eyebrow">
                  {tr ? 'Öne Çıkan Dosya' : 'Featured Issue'} ·{' '}
                  {categoryNames[locale][featured.entry.category]}
                </span>
                <Link
                  href={storyHref(featured)}
                  className="heritage-dossier-title"
                >
                  {featured.entry.title}
                </Link>
                <p className="heritage-dossier-excerpt">
                  {featured.entry.excerpt}
                </p>
                <Link
                  href={storyHref(featured)}
                  className="heritage-text-link"
                >
                  <span>{tr ? 'Dosyayı oku' : 'Read essay'}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      <div className="container">
        <hr className="editorial-rule editorial-rule--strong" />
      </div>

      {/* 2. FEATURED ANALYSES & ESSAYS — MAGAZINE COLUMN LAYOUT */}
      <section
        className="heritage-editorial-section"
        id="news"
        aria-labelledby="news-heading"
      >
        <div className="container">
          <div className="editorial-section-header heritage-section-head">
            <div>
              <p className="eyebrow">{tr ? 'Yayın Arşivi' : 'Editorial Index'}</p>
              <h2 id="news-heading" className="section-heading-serif">
                {tr ? 'Yazılar ve Piyasa Notları' : 'Essays & Market Notes'}
              </h2>
              <nav
                className="heritage-category-strip"
                aria-label={t.category}
              >
                {(
                  [
                    'global-economy',
                    'corporate-finance',
                    'perspectives',
                    'book-notes',
                    'financial-literacy',
                  ] as const
                ).map((cat) => (
                  <Link
                    key={cat}
                    href={`${href(locale, 'articles')}?category=${cat}`}
                    className="heritage-cat-link"
                  >
                    {categoryNames[locale][cat]}
                  </Link>
                ))}
              </nav>
            </div>
            <Link className="heritage-text-link" href={href(locale, 'articles')}>
              <span>{t.allArticles}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {featured ? (
            <div className="editorial-asymmetric-grid heritage-columns-grid">
              {/* Left 62%: Lead Feature Article */}
              <article className="editorial-lead-story heritage-lead-article">
                <Link
                  href={storyHref(featured)}
                  className="editorial-lead-media heritage-media-frame"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {featured.entry.coverImage ? (
                    <Image
                      src={featured.entry.coverImage}
                      alt={featured.entry.coverAlt || ''}
                      fill
                      sizes="(max-width: 900px) 100vw, 60vw"
                      className="editorial-lead-img heritage-engraving-img"
                    />
                  ) : (
                    <div className="image-fallback" />
                  )}
                </Link>
                <div className="editorial-lead-body">
                  <div className="editorial-meta-line">
                    <span className="eyebrow">
                      {categoryNames[locale][featured.entry.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {featured.entry.demo
                        ? t.demo
                        : featured.entry.publishDate
                          ? formatDate(featured.entry.publishDate, locale)
                          : ''}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {featured.entry.estimatedReadingMinutes} {t.min}
                    </span>
                  </div>
                  <h3 className="editorial-lead-title">
                    <Link href={storyHref(featured)}>
                      {featured.entry.title}
                    </Link>
                  </h3>
                  <p className="editorial-lead-excerpt">
                    {featured.entry.excerpt}
                  </p>
                  <Link
                    className="heritage-text-link"
                    href={storyHref(featured)}
                  >
                    <span>
                      {tr ? 'Yazının tamamını oku' : 'Read full essay'}
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Right 38%: Scannable Recent Essays Rail */}
              <div className="editorial-briefing-rail heritage-rail">
                <div className="briefing-rail-header">
                  <span>{tr ? 'Son Yazılar' : 'Recent Essays'}</span>
                </div>
                <div className="briefing-list">
                  {railPosts.map((post) => (
                    <article key={post.slug} className="briefing-item">
                      <div className="editorial-meta-line compact">
                        <span className="eyebrow">
                          {categoryNames[locale][post.entry.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {post.entry.publishDate
                            ? formatDate(post.entry.publishDate, locale)
                            : ''}
                        </span>
                      </div>
                      <h4 className="briefing-title">
                        <Link href={storyHref(post)}>{post.entry.title}</Link>
                      </h4>
                      <p className="briefing-excerpt">{post.entry.excerpt}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="journal-empty">
              <h2>{t.noArticles}</h2>
              <p>{t.noArticlesText}</p>
            </div>
          )}

          {/* Extra Reading Row */}
          {morePosts.length ? (
            <div className="more-essays-row heritage-three-col">
              {morePosts.map((post) => (
                <article key={post.slug} className="more-essay-item">
                  <div className="editorial-meta-line compact">
                    <span className="eyebrow">
                      {categoryNames[locale][post.entry.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {post.entry.estimatedReadingMinutes} {t.min}
                    </span>
                  </div>
                  <h4>
                    <Link href={storyHref(post)}>{post.entry.title}</Link>
                  </h4>
                  <p>{post.entry.excerpt}</p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <div className="container">
        <hr className="editorial-rule" />
      </div>

      {/* 3. EXPERTISE AREAS — EDITORIAL TABLE OF CONTENTS */}
      <section
        className="heritage-expertise-section"
        aria-labelledby="expertise-home-heading"
      >
        <div className="container">
          <div className="editorial-section-header heritage-section-head">
            <div>
              <p className="eyebrow">
                {tr ? 'Uzmanlık Alanları' : 'Areas of Expertise'}
              </p>
              <h2 id="expertise-home-heading" className="section-heading-serif">
                {tr
                  ? 'Kurumsal Finanstan Makroekonomiye'
                  : 'From Corporate Finance to Macroeconomics'}
              </h2>
            </div>
            <a className="heritage-text-link" href={competenciesHref}>
              <span>
                {tr ? 'Tüm Yetkinlikleri İncele' : 'View All Competencies'}
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <ol className="heritage-expertise-grid">
            {expertiseAreas.map((area, idx) => (
              <li key={area.title} className="heritage-expertise-item">
                <span className="heritage-index-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{area.title}</h3>
                  <p>{area.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div className="container">
        <hr className="editorial-rule" />
      </div>

      {/* 4. ABOUT DENIZ TOREN & NUMBERED FOCUS INDEX */}
      <section
        className="author-about-band heritage-about-band"
        aria-labelledby="about-home-heading"
      >
        <div className="container author-about-grid">
          <div className="author-about-story">
            <p className="eyebrow">{tr ? 'Editoryal Yaklaşım' : 'Editorial Perspective'}</p>
            <h2 id="about-home-heading" className="section-heading-serif">
              {tr ? 'Hakkımda ve Yazı Odağım' : 'About Me & What I Write'}
            </h2>
            <blockquote className="author-pullquote heritage-pullquote">
              {tr
                ? '“Veriyi bağlamıyla okumak, farklı olasılıkları birlikte düşünmek ve büyük resmi gözden kaçırmamak.”'
                : '“Reading data in context, weighing competing possibilities and never losing sight of the broader picture.”'}
            </blockquote>
            <p className="author-bio-paragraph">
              {tr
                ? 'Bankacılık sektöründeki 10 yıllık kurumsal finans deneyiminin ardından 2023 yılında reel sektöre geçerek Nurol İnşaat bünyesinde International Finance Manager olarak görev alıyorum; Körfez piyasasından sağlanan ve Türkiye’de türünün en büyüğü olan 5 yıl vadeli 300 Milyon ABD Doları tutarındaki sendikasyon finansmanı işleminde kilit rol üstlendim. 2020’den bu yana üniversitelerde gönüllü eğitimler ve girişim destek STK’larında finans mentorluğu yürütüyorum.'
                : 'Following 10 years of corporate finance experience in banking, I joined Nurol Construction in 2023 and currently serve as International Finance Manager, recently playing a major role in a 5-year USD 300 Million Gulf syndicated financing facility—the largest of its kind ever arranged in Turkey. Since 2020, I have also provided voluntary university trainings and startup NGO finance mentorship.'}
            </p>
            <div className="perspective-links">
              <Link className="heritage-btn-primary" href={href(locale, 'about')}>
                {tr ? 'Hakkımda Sayfasına Git' : 'Read More About Me'}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a className="heritage-btn-secondary" href={competenciesHref}>
                {tr ? 'Yetkinliklerim' : 'My Competencies'}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="heritage-index-box">
            <p className="eyebrow">{tr ? 'İçindekiler' : 'Index'}</p>
            <h3>{tr ? 'Uzmanlık ve Yayın Başlıkları' : 'Areas of Focus'}</h3>
            <ol className="heritage-numbered-list">
              {focusAreas.map((topic, idx) => (
                <li key={topic}>
                  <span className="heritage-index-num" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      {/* 4. MEDIA (IF AVAILABLE) */}
      {media[0] ? (
        <section
          className="executive-media-section container"
          aria-labelledby="media-heading"
        >
          <div className="editorial-section-header">
            <h2 id="media-heading" className="section-heading-serif">
              {t.media}
            </h2>
            <Link className="heritage-text-link" href={href(locale, 'media')}>
              <span>{t.allMedia}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <Link className="journal-media-link" href={href(locale, 'media')}>
            {media[0].entry.thumbnail ? (
              <div className="journal-media-image">
                <Image
                  src={media[0].entry.thumbnail}
                  alt={media[0].entry.thumbnailAlt || ''}
                  fill
                  sizes="(max-width: 760px) 100vw, 360px"
                  className="cover-image heritage-engraving-img"
                />
              </div>
            ) : null}
            <h3>{media[0].entry.title}</h3>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </section>
      ) : null}

      {/* 5. DARK INK CONTACT CALLOUT BAND */}
      <section
        className="dark-section heritage-contact-band"
        aria-labelledby="contact-band-heading"
      >
        <div className="container heritage-contact-inner">
          <div>
            <p className="eyebrow">{tr ? 'İletişim' : 'Correspondence'}</p>
            <h2 id="contact-band-heading">
              {tr
                ? 'Kurumsal finans, eğitim veya yayın iş birlikleri için ulaşın.'
                : 'Get in touch for corporate finance, lectures or editorial enquiries.'}
            </h2>
            <p className="heritage-contact-desc">
              {tr
                ? 'Konuşma davetleri, akademik eğitimler, finansal analiz paylaşımları ve profesyonel iletişim için doğrudan mesaj bırakabilirsiniz.'
                : 'For speaking invitations, academic lectures, financial analysis discussions and professional correspondence.'}
            </p>
          </div>
          <div className="heritage-contact-action">
            <Link className="heritage-btn-on-dark" href={href(locale, 'contact')}>
              {t.nav.contact}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. NEWSLETTER DISPATCH (ONLY IF CONFIGURED) */}
      {newsletter ? <Newsletter locale={locale} url={newsletter} /> : null}
    </div>
  );
}
