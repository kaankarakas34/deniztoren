import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Check,
  GraduationCap,
} from 'lucide-react';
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
          'Küresel Ekonomi, Faiz Döngüleri ve Merkez Bankaları',
          'Kurumsal Finans, Sermaye Yapısı ve Şirket Değerleme',
          'Kitap Notları, Stratejik Düşünme ve Karar Bilimi',
          'Finansal Okuryazarlık ve Uzun Vadeli Perspektif',
        ]
      : [
          'Global Economy, Rate Cycles & Central Banks',
          'Corporate Finance, Capital Structure & Valuation',
          'Book Notes, Strategic Thinking & Decision Science',
          'Financial Literacy & Long-Term Perspective',
        ];

  const serviceTitles = home?.services?.length
    ? home.services.map((s) => s.title)
    : tr
      ? [
          'Stratejik Finans & Yatırım Danışmanlığı',
          'Kurumsal Hazine & Finansal Risk Yönetimi',
          'Yönetim Kurulu & C-Level Karar Desteği',
        ]
      : [
          'Strategic Corporate Advisory & Valuation',
          'Corporate Treasury & Financial Risk Management',
          'Boardroom & C-Level Strategic Counsel',
        ];

  const courseTitles = home?.courses?.length
    ? home.courses.map((c) => c.title)
    : tr
      ? [
          'Makroekonomi & Küresel Piyasaları Okuma Masterclass',
          'Kurumsal Finans, Şirket Değerleme ve Modelleme',
          'Kurumlara Özel Finans Eğitimi & Şirket İçi Atölyeler',
        ]
      : [
          'Macroeconomics & Global Markets Masterclass',
          'Corporate Finance, Business Valuation & Modeling',
          'Custom Corporate Finance Training & Workshops',
        ];

  return (
    <div className="executive-home">
      {/* 1. PERSONAL EDITORIAL HERO (DEEP NAVY + SUBTLE FINANCIAL BACKDROP) */}
      <section className="executive-hero" aria-labelledby="home-heading">
        <svg
          className="hero-financial-backdrop"
          viewBox="0 0 1440 680"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="heroChartFill"
              x1="0"
              y1="140"
              x2="0"
              y2="680"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#B99562" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#B99562" stopOpacity="0.04" />
              <stop offset="100%" stopColor="#172B45" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="heroChartStroke"
              x1="0"
              y1="0"
              x2="1440"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#B99562" stopOpacity="0.04" />
              <stop offset="45%" stopColor="#B99562" stopOpacity="0.26" />
              <stop offset="85%" stopColor="#BFD5E6" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#BFD5E6" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient
              id="heroFadeMaskGrad"
              x1="0"
              y1="0"
              x2="1440"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="white" stopOpacity="0.18" />
              <stop offset="38%" stopColor="white" stopOpacity="0.55" />
              <stop offset="78%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0.45" />
            </linearGradient>
            <mask id="heroFadeMask">
              <rect width="1440" height="680" fill="url(#heroFadeMaskGrad)" />
            </mask>
            <pattern
              id="heroGridPattern"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 72 0 L 0 0 0 72"
                fill="none"
                stroke="#BFD5E6"
                strokeWidth="0.6"
                strokeOpacity="0.08"
              />
            </pattern>
          </defs>

          <g mask="url(#heroFadeMask)">
            <rect width="1440" height="680" fill="url(#heroGridPattern)" />

            <g fill="#BFD5E6" fillOpacity="0.06">
              <rect x="420" y="612" width="6" height="68" />
              <rect x="444" y="628" width="6" height="52" />
              <rect x="468" y="596" width="6" height="84" />
              <rect x="492" y="618" width="6" height="62" />
              <rect x="516" y="582" width="6" height="98" />
              <rect x="540" y="604" width="6" height="76" />
              <rect x="564" y="566" width="6" height="114" />
              <rect x="588" y="592" width="6" height="88" />
              <rect x="612" y="610" width="6" height="70" />
              <rect x="636" y="574" width="6" height="106" />
              <rect x="660" y="552" width="6" height="128" />
              <rect x="684" y="586" width="6" height="94" />
              <rect x="708" y="544" width="6" height="136" />
              <rect x="732" y="568" width="6" height="112" />
              <rect x="756" y="528" width="6" height="152" />
              <rect x="780" y="556" width="6" height="124" />
              <rect x="804" y="514" width="6" height="166" />
              <rect x="828" y="542" width="6" height="138" />
              <rect x="852" y="572" width="6" height="108" />
              <rect x="876" y="534" width="6" height="146" />
              <rect x="900" y="502" width="6" height="178" />
              <rect x="924" y="526" width="6" height="154" />
              <rect x="948" y="488" width="6" height="192" />
              <rect x="972" y="516" width="6" height="164" />
              <rect x="996" y="540" width="6" height="140" />
              <rect x="1020" y="496" width="6" height="184" />
              <rect x="1044" y="472" width="6" height="208" />
              <rect x="1068" y="508" width="6" height="172" />
              <rect x="1092" y="464" width="6" height="216" />
              <rect x="1116" y="492" width="6" height="188" />
              <rect x="1140" y="520" width="6" height="160" />
              <rect x="1164" y="478" width="6" height="202" />
              <rect x="1188" y="454" width="6" height="226" />
              <rect x="1212" y="488" width="6" height="192" />
              <rect x="1236" y="446" width="6" height="234" />
              <rect x="1260" y="472" width="6" height="208" />
              <rect x="1284" y="438" width="6" height="242" />
              <rect x="1308" y="468" width="6" height="212" />
              <rect x="1332" y="496" width="6" height="184" />
              <rect x="1356" y="458" width="6" height="222" />
            </g>

            <path
              d="M0 548 L112 522 L218 536 L332 478 L440 494 L552 426 L660 442 L776 364 L888 386 L1004 294 L1116 318 L1238 228 L1344 246 L1440 176 L1440 680 L0 680 Z"
              fill="url(#heroChartFill)"
            />
            <path
              d="M0 548 L112 522 L218 536 L332 478 L440 494 L552 426 L660 442 L776 364 L888 386 L1004 294 L1116 318 L1238 228 L1344 246 L1440 176"
              stroke="url(#heroChartStroke)"
              strokeWidth="1.5"
            />
            <path
              d="M0 584 Q240 540 480 488 T960 356 T1440 232"
              stroke="#BFD5E6"
              strokeOpacity="0.16"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <g fill="#B99562" fillOpacity="0.38">
              <circle cx="552" cy="426" r="2.5" />
              <circle cx="776" cy="364" r="2.5" />
              <circle cx="1004" cy="294" r="3" />
              <circle cx="1238" cy="228" r="2.5" />
            </g>
            <g stroke="#B99562" strokeOpacity="0.2" strokeWidth="0.75">
              <line x1="776" y1="350" x2="776" y2="378" />
              <line x1="762" y1="364" x2="790" y2="364" />
              <line x1="1004" y1="278" x2="1004" y2="310" />
              <line x1="988" y1="294" x2="1020" y2="294" />
            </g>
          </g>
        </svg>

        <div className="executive-hero-inner container">
          <EditorialIntro>
            <h1 id="home-heading" className="hero-title">
              {home?.headline ||
                (tr
                  ? 'Rakamların ötesinde,\nbüyük resme bakış.'
                  : 'Beyond the numbers.\nA broader perspective.')}
            </h1>

            <p className="hero-intro">
              {home?.intro ||
                (tr
                  ? 'Merhaba, ben Deniz Tören. Küresel ekonomi, finansal piyasalar, kurumsal finans ve kitaplar üzerine bağımsız yazılar, analizler ve kişisel notlar paylaşıyorum.'
                  : 'I’m Deniz Tören. Here I publish independent essays, market analyses and personal notes on the global economy, financial markets, corporate finance and books.')}
            </p>

            <div className="hero-actions">
              <Link className="button-gold" href={href(locale, 'articles')}>
                <BookOpen size={17} aria-hidden="true" />
                {tr ? 'Son Yazıları Oku' : 'Read Latest Writing'}
              </Link>
              <Link
                className="button-secondary-light"
                href={href(locale, 'about')}
              >
                {t.nav.about}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="hero-capabilities">
              <Link href={href(locale, 'services')} className="cap-link">
                {tr ? 'Danışmanlık Hizmetleri' : 'Advisory Services'}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <span className="cap-sep" aria-hidden="true">
                ·
              </span>
              <Link href={href(locale, 'education')} className="cap-link">
                {tr ? 'Finans Akademisi' : 'Finance Academy'}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <span className="cap-sep" aria-hidden="true">
                ·
              </span>
              <Link href={href(locale, 'contact')} className="cap-link">
                {t.nav.contact}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </EditorialIntro>

          {/* Right Column: Author Portrait or Personal Author & Latest Issue Card */}
          <div className="hero-visual-column">
            {portrait ? (
              <figure className="portrait-frame">
                <Image
                  src={portrait}
                  alt={portraitAlt || 'Deniz Tören'}
                  fill
                  sizes="(max-width: 760px) 100vw, 440px"
                  className="portrait-image"
                  priority
                />
                <figcaption className="portrait-caption">
                  <strong>Deniz Tören</strong>
                  <span>
                    {tr
                      ? 'Finans · Piyasalar · Perspektifler'
                      : 'Finance · Markets · Perspectives'}
                  </span>
                </figcaption>
              </figure>
            ) : (
              <div className="dossier-plate">
                <svg
                  className="dossier-guilloche"
                  viewBox="0 0 400 400"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="320"
                    cy="80"
                    r="160"
                    stroke="currentColor"
                    strokeWidth="0.6"
                  />
                  <circle
                    cx="320"
                    cy="80"
                    r="130"
                    stroke="currentColor"
                    strokeWidth="0.6"
                  />
                  <circle
                    cx="320"
                    cy="80"
                    r="100"
                    stroke="currentColor"
                    strokeWidth="0.6"
                  />
                  <circle
                    cx="320"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="0.6"
                  />
                  <line
                    x1="0"
                    y1="260"
                    x2="400"
                    y2="260"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                </svg>

                <div className="dossier-top">
                  <div className="dossier-seal" aria-hidden="true">
                    DT
                  </div>
                  <div className="dossier-identity">
                    <strong>Deniz Tören</strong>
                    <span>
                      {tr
                        ? 'Finans · Piyasalar · Perspektifler'
                        : 'Finance · Markets · Perspectives'}
                    </span>
                  </div>
                </div>

                {featured ? (
                  <div className="author-latest-box">
                    <span className="author-latest-meta">
                      {tr ? 'Son Yayın' : 'Latest Issue'} ·{' '}
                      {categoryNames[locale][featured.entry.category]}
                    </span>
                    <Link
                      href={storyHref(featured)}
                      className="author-latest-title"
                    >
                      {featured.entry.title}
                    </Link>
                    <p className="author-latest-excerpt">
                      {featured.entry.excerpt}
                    </p>
                    <Link
                      href={storyHref(featured)}
                      className="author-latest-read"
                    >
                      <span>{tr ? 'Yazıyı Oku' : 'Read Essay'}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}

                <div className="author-plate-footer">
                  <Link href={href(locale, 'about')}>
                    {tr ? 'Yazar Hakkında' : 'About the Author'}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                  <Link href={href(locale, 'articles')}>
                    {tr ? 'Tüm Arşiv' : 'Full Archive'}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. BLOG & EDITORIAL FEED — IMMEDIATELY BELOW HERO (CRISP WHITE SURFACE) */}
      <section
        className="journal-editorial-section on-white"
        id="news"
        aria-labelledby="news-heading"
      >
        <div className="container">
          <div className="editorial-section-header">
            <div>
              <h2 id="news-heading" className="section-heading-serif">
                {tr ? 'Yazılar ve Piyasa Notları' : 'Essays & Market Notes'}
              </h2>
              <div className="category-filter-row">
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
                    className="cat-link-pill"
                  >
                    {categoryNames[locale][cat]}
                  </Link>
                ))}
              </div>
            </div>
            <Link className="archive-inline-link" href={href(locale, 'articles')}>
              <span>{t.allArticles}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>

          {featured ? (
            <div className="editorial-asymmetric-grid">
              {/* Left 62%: Lead Feature Article */}
              <article className="editorial-lead-story">
                <Link
                  href={storyHref(featured)}
                  className="editorial-lead-media"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {featured.entry.coverImage ? (
                    <Image
                      src={featured.entry.coverImage}
                      alt={featured.entry.coverAlt || ''}
                      fill
                      sizes="(max-width: 900px) 100vw, 60vw"
                      className="editorial-lead-img"
                    />
                  ) : (
                    <div className="image-fallback" />
                  )}
                </Link>
                <div className="editorial-lead-body">
                  <div className="editorial-meta-line">
                    <span className="editorial-cat-label">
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
                    className="editorial-read-cta"
                    href={storyHref(featured)}
                  >
                    <span>
                      {tr ? 'Yazının Tamamını Oku' : 'Read Full Essay'}
                    </span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Right 38%: Scannable Recent Essays Rail */}
              <div className="editorial-briefing-rail">
                <div className="briefing-rail-header">
                  <span>{tr ? 'Son Yazılar' : 'Recent Essays'}</span>
                </div>
                <div className="briefing-list">
                  {railPosts.map((post) => (
                    <article key={post.slug} className="briefing-item">
                      <div className="editorial-meta-line compact">
                        <span className="editorial-cat-label">
                          {categoryNames[locale][post.entry.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {post.entry.estimatedReadingMinutes} {t.min}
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

          {/* Extra Reading Row if more essays exist */}
          {morePosts.length ? (
            <div className="more-essays-row">
              {morePosts.map((post) => (
                <article key={post.slug} className="more-essay-item">
                  <div className="editorial-meta-line compact">
                    <span className="editorial-cat-label">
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

      {/* 3. HAKKIMDA & EDİTORYAL YAKLAŞIM — PERSONAL AUTHOR BAND (WARM IVORY SURFACE) */}
      <section
        className="author-about-band"
        aria-labelledby="about-home-heading"
      >
        <div className="container author-about-grid">
          <div className="author-about-story">
            <h2 id="about-home-heading" className="section-heading-serif">
              {tr ? 'Hakkımda ve Yazı Odağım' : 'About Me & What I Write'}
            </h2>
            <blockquote className="author-pullquote">
              {tr
                ? '“Veriyi bağlamıyla okumak, farklı olasılıkları birlikte düşünmek ve büyük resmi gözden kaçırmamak.”'
                : '“Reading data in context, weighing competing possibilities and never losing sight of the broader picture.”'}
            </blockquote>
            <p className="author-bio-paragraph">
              {home?.editorialNote ||
                (tr
                  ? 'Bu sitede küresel ekonomideki büyük kırılmaları, merkez bankası politikalarını, kurumsal finans kararlarını ve okuduğum kitaplardan çıkan fikirleri sade ve anlaşılır bir dille paylaşıyorum.'
                  : 'On this site I share clear, independent essays on macroeconomic shifts, central bank regimes, corporate finance decisions and ideas drawn from books.')}
            </p>
            <div className="perspective-links">
              <Link className="button-navy" href={href(locale, 'about')}>
                {tr ? 'Hakkımda Sayfasına Git' : 'Read More About Me'}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                className="text-secondary-link"
                href={href(locale, 'contact')}
              >
                {tr ? 'Doğrudan İletişim' : 'Get in Touch'}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="author-topics-card">
            <h3>{tr ? 'Bu Yayında Neler Var?' : 'Themes I Cover'}</h3>
            <ul>
              {focusAreas.map((topic) => (
                <li key={topic}>
                  <Check
                    size={15}
                    className="practice-check"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* 4. DANIŞMANLIK & EĞİTİMLER — REFINED 2-COLUMN SUPPORTING BAND (WHITE SURFACE) */}
      <section
        className="work-learn-band"
        aria-labelledby="work-learn-heading"
      >
        <div className="container">
          <div className="work-learn-header">
            <h2 id="work-learn-heading" className="section-heading-serif">
              {tr ? 'Birlikte Çalışmak ve Öğrenmek' : 'Work & Learn Together'}
            </h2>
            <p className="section-lead-text">
              {tr
                ? 'Yazıların yanı sıra kurumlara finansal danışmanlık veriyor, yöneticiler ve yatırımcılar için uygulamalı eğitim programları düzenliyorum.'
                : 'Alongside writing, I advise enterprises on corporate finance and lead applied executive finance programmes.'}
            </p>
          </div>

          <div className="work-learn-grid">
            {/* Consulting Card */}
            <article className="work-learn-card light-card">
              <div className="wl-card-top">
                <Building2 size={20} className="gold-icon" aria-hidden="true" />
                <span>{tr ? 'Danışmanlık' : 'Advisory'}</span>
              </div>
              <h3>{tr ? 'Kurumsal Finans Hizmetleri' : 'Corporate Advisory'}</h3>
              <p>
                {home?.servicesIntro ||
                  (tr
                    ? 'Sermaye yapısı, kurumsal hazine, risk yönetimi ve yönetim kurulu karar süreçlerinde bağımsız danışmanlık.'
                    : 'Independent counsel on capital structure, corporate treasury, risk management and boardroom decisions.')}
              </p>
              <ul className="wl-list">
                {serviceTitles.slice(0, 3).map((title) => (
                  <li key={title}>
                    <Check
                      size={15}
                      className="practice-check"
                      aria-hidden="true"
                    />
                    <span>{title}</span>
                  </li>
                ))}
              </ul>
              <Link className="practice-action-link" href={href(locale, 'services')}>
                <span>{tr ? 'Hizmetleri İncele' : 'Explore Services'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>

            {/* Academy Card */}
            <article className="work-learn-card dark-card">
              <div className="wl-card-top">
                <GraduationCap
                  size={20}
                  className="gold-icon"
                  aria-hidden="true"
                />
                <span>{tr ? 'Akademi' : 'Academy'}</span>
              </div>
              <h3>{tr ? 'Finans Eğitimleri & Masterclass' : 'Executive Programmes'}</h3>
              <p>
                {home?.educationIntro ||
                  (tr
                    ? 'Gerçek piyasa verileri ve bilanço vakalarıyla makroekonomi, şirket değerleme ve kurum içi finans atölyeleri.'
                    : 'Applied masterclasses in macroeconomics, corporate valuation and custom in-house finance workshops.')}
              </p>
              <ul className="wl-list">
                {courseTitles.slice(0, 3).map((title) => (
                  <li key={title}>
                    <Check size={15} className="gold-icon" aria-hidden="true" />
                    <span>{title}</span>
                  </li>
                ))}
              </ul>
              <Link className="button-gold" href={href(locale, 'education')}>
                <span>{tr ? 'Eğitim Programlarını Gör' : 'View Programmes'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 5. MEDIA (IF AVAILABLE) */}
      {media[0] ? (
        <section
          className="executive-media-section container"
          aria-labelledby="media-heading"
        >
          <div className="editorial-section-header">
            <h2 id="media-heading" className="section-heading-serif">
              {t.media}
            </h2>
            <Link className="archive-inline-link" href={href(locale, 'media')}>
              <span>{t.allMedia}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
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
                  className="cover-image"
                />
              </div>
            ) : null}
            <h3>{media[0].entry.title}</h3>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </section>
      ) : null}

      {/* 6. NEWSLETTER DISPATCH */}
      {newsletter ? <Newsletter locale={locale} url={newsletter} /> : null}
    </div>
  );
}
