'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { textFor } from '@/lib/copy';
import { href, type Locale } from '@/lib/site';

export function Wordmark({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  return (
    <Link
      className={compact ? 'wordmark wordmark-compact' : 'wordmark heritage-wordmark'}
      href={href(locale)}
      aria-label={
        locale === 'tr' ? 'Deniz Tören — Ana sayfa' : 'Deniz Tören — Home'
      }
    >
      <span className="wordmark-title">Deniz Tören</span>
    </Link>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const t = textFor(locale);
  const tr = locale === 'tr';
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  function close() {
    dialog.current?.close();
    setOpen(false);
    menuButton.current?.focus();
  }

  const primaryNavigation = [
    {
      label: t.nav.home,
      url: href(locale),
    },
    {
      label: t.nav.articles,
      url: href(locale, 'articles'),
    },
    { label: t.nav.about, url: href(locale, 'about') },
    {
      label: tr ? 'Yetkinliklerim' : 'Competencies',
      url: `${href(locale, 'about')}#${tr ? 'yetkinliklerim' : 'competencies'}`,
    },
    {
      label: t.nav.contact,
      url: href(locale, 'contact'),
    },
  ];

  const languages = (
    <nav className="languages" aria-label={t.language}>
      {(['tr', 'en'] as const).map((lang) =>
        lang === locale ? (
          <span key={lang} aria-current="page">
            {lang.toUpperCase()}
          </span>
        ) : (
          <a
            key={lang}
            href={`/api/locale?path=${encodeURIComponent(pathname)}&locale=${lang}`}
            hrefLang={lang}
            lang={lang}
          >
            {lang.toUpperCase()}
          </a>
        ),
      )}
    </nav>
  );

  return (
    <>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <header className="site-header heritage-masthead">
        <div className="container">
          {/* Top Utility Strip */}
          <div className="masthead-utility">
            <span className="masthead-edition">
              {tr
                ? 'Kurumsal Finansman · Strateji · Analiz'
                : 'Corporate Finance · Strategy · Analysis'}
            </span>
            <div className="masthead-utility-actions">
              <Link
                className="icon-button"
                href={href(locale, 'search')}
                aria-label={t.search}
              >
                <Search size={18} aria-hidden="true" />
              </Link>
              <div className="desktop-language">{languages}</div>
              <Link className="masthead-contact-link" href={href(locale, 'contact')}>
                {t.nav.contact}
              </Link>
              <button
                ref={menuButton}
                type="button"
                className="icon-button mobile-menu-button"
                aria-label={t.menu}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => {
                  dialog.current?.showModal();
                  setOpen(true);
                }}
              >
                <Menu size={22} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Centered Editorial Wordmark */}
          <div className="masthead-brand">
            <Wordmark locale={locale} />
            <p className="masthead-kicker">
              {tr ? 'FİNANS · STRATEJİ · DEĞER' : 'FINANCE · STRATEGY · VALUE'}
            </p>
          </div>

          {/* Double Editorial Rule */}
          <div className="masthead-double-rule" aria-hidden="true" />

          {/* Desktop Navigation Bar */}
          <nav
            className="desktop-nav heritage-nav"
            aria-label={tr ? 'Ana menü' : 'Main navigation'}
          >
            {primaryNavigation.map((item) => {
              const NavigationItem = item.url.includes('#') ? 'a' : Link;
              return (
                <NavigationItem
                  key={item.url}
                  href={item.url}
                  aria-current={pathname === item.url ? 'page' : undefined}
                >
                  {item.label}
                </NavigationItem>
              );
            })}
          </nav>
        </div>
      </header>

      <dialog
        id="mobile-menu"
        ref={dialog}
        className="mobile-drawer"
        aria-label={t.menu}
        onClose={() => {
          setOpen(false);
          menuButton.current?.focus();
        }}
      >
        <div className="drawer-top">
          <Wordmark locale={locale} compact />
          <button
            type="button"
            className="icon-button"
            onClick={close}
            aria-label={t.close}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label={t.menu}>
          {primaryNavigation.map((item) => {
            const NavigationItem = item.url.includes('#') ? 'a' : Link;
            return (
              <NavigationItem
                key={item.url}
                href={item.url}
                aria-current={pathname === item.url ? 'page' : undefined}
                onClick={close}
              >
                {item.label}
              </NavigationItem>
            );
          })}
        </nav>
        <div className="drawer-bottom">
          <Link
            className="drawer-cta-button"
            href={href(locale, 'search')}
            onClick={close}
          >
            {t.search}
          </Link>
          {languages}
        </div>
      </dialog>
    </>
  );
}
