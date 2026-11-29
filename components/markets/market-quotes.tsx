'use client';

import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  currencyCodes,
  indicatorKeys,
  marketSources,
  type MarketSnapshot,
} from '@/lib/market-folio';
import { formatDate, type Locale } from '@/lib/site';

const indicatorCopy = {
  inflation: { tr: 'Türkiye TÜFE', en: 'Türkiye CPI', source: 'TCMB' },
  policy: { tr: 'TCMB politika faizi', en: 'CBRT policy rate', source: 'BIS' },
  treasury: {
    tr: 'ABD 10 yıllık tahvil',
    en: 'US 10-year Treasury',
    source: 'U.S. Treasury',
  },
  brent: { tr: 'Brent spot', en: 'Brent spot', source: 'EIA' },
};

const currencyNames = {
  tr: { USD: 'ABD doları', EUR: 'Euro', GBP: 'Sterlin' },
  en: { USD: 'US dollar', EUR: 'Euro', GBP: 'Pound sterling' },
};

export function MarketQuotes({ locale }: { locale: Locale }) {
  const tr = locale === 'tr';
  const language = tr ? 'tr-TR' : 'en-GB';
  const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();
    async function load() {
      try {
        const response = await fetch('/api/market-folio', {
          signal: request.signal,
          cache: attempt ? 'reload' : 'default',
        });
        if (!response.ok) throw new Error('Market quotes unavailable');
        const data: MarketSnapshot = await response.json();
        if (!request.signal.aborted) setSnapshot(data);
      } catch {
        if (!request.signal.aborted) setFailed(true);
      }
    }
    void load();
    return () => request.abort();
  }, [attempt]);

  const fixed = new Intl.NumberFormat(language, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const percent = new Intl.NumberFormat(language, {
    style: 'percent',
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
  const changeFormat = new Intl.NumberFormat(language, {
    style: 'percent',
    signDisplay: 'exceptZero',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const monthFormat = new Intl.DateTimeFormat(language, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const quoteDate = currencyCodes
    .map((currency) => snapshot?.currencies[currency]?.date)
    .find(Boolean);
  const missing = tr ? 'Veri alınamadı' : 'Data unavailable';

  return (
    <div className="market-folio-current" aria-busy={!snapshot && !failed}>
      <section aria-labelledby="market-currency-title">
        <div className="market-folio-subhead">
          <h3 id="market-currency-title">
            {tr ? 'Döviz kurları' : 'Exchange rates'}
          </h3>
          {quoteDate ? (
            <time dateTime={quoteDate}>{formatDate(quoteDate, locale)}</time>
          ) : null}
        </div>

        <dl className="market-folio-fx">
          {currencyCodes.map((currency) => {
            const quote = snapshot?.currencies[currency];
            return (
              <div key={currency} className="market-folio-fx-cell">
                <dt>
                  <span>{currency}/TRY</span>
                  <small>{currencyNames[locale][currency]}</small>
                </dt>
                <dd className="market-folio-price">
                  {quote ? (
                    fixed.format(quote.value)
                  ) : (
                    <span role="img" aria-label={missing}>
                      —
                    </span>
                  )}
                </dd>
                <dd
                  className="market-folio-change"
                  data-direction={
                    quote?.change === undefined ||
                    Math.abs(quote.change) < 0.005
                      ? 'flat'
                      : quote.change > 0
                        ? 'up'
                        : 'down'
                  }
                >
                  {quote?.change === undefined
                    ? ' '
                    : changeFormat.format(quote.change / 100)}
                </dd>
              </div>
            );
          })}
        </dl>
        {!snapshot && !failed ? (
          <p className="market-folio-source" role="status">
            {tr ? 'Veriler yükleniyor…' : 'Loading market data…'}
          </p>
        ) : null}
        {failed ? (
          <p className="market-folio-source" role="status">
            {missing}{' '}
            <button
              type="button"
              className="market-folio-retry"
              onClick={() => {
                setFailed(false);
                setAttempt((count) => count + 1);
              }}
            >
              {tr ? 'Tekrar dene' : 'Try again'}
            </button>
          </p>
        ) : null}
        <p className="market-folio-source">
          <a href={marketSources.fx}>TCMB</a>
          {tr
            ? ' gösterge alış kurları. Değişim önceki açıklamaya göre.'
            : ' indicative buying rates. Change from the previous release.'}
        </p>
      </section>

      <section
        className="market-folio-indicators"
        aria-labelledby="market-indicator-title"
      >
        <div className="market-folio-subhead">
          <h3 id="market-indicator-title">
            {tr ? 'Ekonomi göstergeleri' : 'Economic indicators'}
          </h3>
        </div>
        <dl className="market-folio-table">
          {indicatorKeys.map((key) => {
            const copy = indicatorCopy[key];
            const quote = snapshot?.indicators[key];
            const date =
              quote &&
              (key === 'inflation'
                ? monthFormat.format(new Date(`${quote.date}-01T12:00:00Z`))
                : formatDate(quote.date, locale));
            return (
              <div key={key} className="market-folio-indicator">
                <dt>
                  {copy[locale]}
                  <small>
                    {key === 'inflation'
                      ? tr
                        ? 'Yıllık değişim'
                        : 'Year-on-year'
                      : null}
                  </small>
                </dt>
                <dd className="market-folio-indicator-value">
                  {quote ? (
                    key === 'brent' ? (
                      fixed.format(quote.value)
                    ) : (
                      percent.format(quote.value / 100)
                    )
                  ) : (
                    <span role="img" aria-label={missing}>
                      —
                    </span>
                  )}
                  {quote && key === 'brent' ? (
                    <small> USD/{tr ? 'varil' : 'bbl'}</small>
                  ) : null}
                </dd>
                <dd className="market-folio-source">
                  <a href={marketSources[key]}>
                    {key === 'inflation' && !tr ? 'CBRT' : copy.source}
                  </a>
                  {date && quote ? (
                    <time dateTime={quote.date}>{date}</time>
                  ) : null}
                </dd>
              </div>
            );
          })}
        </dl>
        <a className="market-folio-index" href={marketSources.bist}>
          <span>
            <strong>BIST 100</strong>
            <small>
              {tr
                ? 'TradingView’da endeksi gör'
                : 'View the index on TradingView'}
            </small>
          </span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </section>
    </div>
  );
}
