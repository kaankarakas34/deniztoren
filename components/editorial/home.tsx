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
  const frontPageDispatch = restPosts.slice(0, 2);
  const railPosts = restPosts.slice(0, 4);
  const morePosts = restPosts.slice(4, 7);
  const newsletter = safeExternalUrl(settings?.newsletterUrl);
  const todayLabel = new Intl.DateTimeFormat(tr ? 'tr-TR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
    .format(new Date())
    .toLocaleUpperCase(tr ? 'tr-TR' : 'en-GB');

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
      {/* 1. 1900-1930s BROADSHEET FINANCIAL NEWSPAPER FRONT-PAGE HERO */}
      <section className="heritage-hero broadsheet-hero" aria-labelledby="home-heading">
        <div className="container">
          {/* Newspaper Dateline Strip */}
          <div className="broadsheet-dateline">
            <span>
              {tr
                ? 'BAĞIMSIZ FİNANS VE EKONOMİ YAYINI'
                : 'INDEPENDENT FINANCE & ECONOMICS JOURNAL'}
            </span>
            <span className="broadsheet-dateline-city">İSTANBUL</span>
            <span>{todayLabel}</span>
          </div>

          {/* Monumental Broadsheet Banner Headline */}
          <div className="broadsheet-banner">
            <EditorialIntro>
              <h1 id="home-heading" className="broadsheet-headline">
                {home?.headline ||
                  (tr
                    ? 'Rakamların ötesinde, büyük resme bakış.'
                    : 'Beyond the numbers. A broader perspective.')}
              </h1>
            </EditorialIntro>
          </div>

          {/* 2-Column Broadsheet Front Page: Engraved Plate + Front Page Dispatch */}
          <div className="broadsheet-grid">
            {/* Left 64%: 1920s Copperplate Engraving + Editorial Lead */}
            <div className="broadsheet-main-col">
              <figure className="broadsheet-plate">
                <div className="broadsheet-plate-frame">
                  <Image
                    src="/media/editorial/heritage-frontpage-engraving.jpg"
                    alt={
                      tr
                        ? 'Klasik borsa mimarisi ve deniz ticareti gravür illüstrasyonu'
                        : 'Classical exchange architecture and maritime trade engraving illustration'
                    }
                    fill
                    sizes="(max-width: 960px) 100vw, 760px"
                    className="broadsheet-plate-img"
                    priority
                  />
                </div>
                <figcaption className="broadsheet-plate-caption">
                  {tr
                    ? 'Sermaye, kurumsal finansman ve küresel ticaret üzerine bağımsız analizler.'
                    : 'Independent analyses on capital, corporate finance and global trade.'}
                </figcaption>
              </figure>

              <p className="broadsheet-standfirst">
                {home?.intro ||
                  (tr
                    ? 'Küresel ekonomi, finansal piyasalar, kurumsal finans ve stratejik karar alma üzerine bağımsız yazılar, analizler ve kişisel notlar.'
                    : 'Independent essays, market analyses and personal notes on the global economy, financial markets, corporate finance and strategic decision-making.')}
              </p>

              <div className="hero-actions">
                <Link
                  className="heritage-btn-primary"
                  href={href(locale, 'articles')}
                >
                  {tr ? 'Yazıları İncele' : 'Explore Essays'}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a className="heritage-btn-secondary" href={competenciesHref}>
                  {tr ? 'Uzmanlık Alanları' : 'Areas of Expertise'}
                </a>
                <Link
                  className="heritage-text-link"
                  href={href(locale, 'about')}
                >
                  {t.nav.about}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Right 36%: Front Page Dispatch Column */}
            <aside
              className="broadsheet-dispatch-col"
              aria-label={tr ? 'Ön sayfa dosyaları' : 'Front page dispatch'}
            >
              <div className="broadsheet-col-header">
                <span>{tr ? 'ÖN SAYFA DOSYALARI' : 'FRONT PAGE DISPATCH'}</span>
              </div>

              {featured ? (
                <article className="broadsheet-dispatch-lead">
                  <div className="editorial-meta-line compact">
                    <span className="eyebrow">
                      {categoryNames[locale][featured.entry.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {featured.entry.publishDate
                        ? formatDate(featured.entry.publishDate, locale)
                        : ''}
                    </span>
                  </div>
                  <h2>
                    <Link href={storyHref(featured)}>
                      {featured.entry.title}
                    </Link>
                  </h2>
                  <p>{featured.entry.excerpt}</p>
                  <Link
                    href={storyHref(featured)}
                    className="heritage-text-link"
                  >
                    <span>{tr ? 'Dosyayı oku' : 'Read dispatch'}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </article>
              ) : null}

              {frontPageDispatch.map((post) => (
                <article key={post.slug} className="broadsheet-dispatch-item">
                  <div className="editorial-meta-line compact">
                    <span className="eyebrow">
                      {categoryNames[locale][post.entry.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {post.entry.estimatedReadingMinutes} {t.min}
                    </span>
                  </div>
                  <h3>
                    <Link href={storyHref(post)}>{post.entry.title}</Link>
                  </h3>
                  <p>{post.entry.excerpt}</p>
                </article>
              ))}
            </aside>
          </div>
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
