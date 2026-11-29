'use client';

import { useState } from 'react';
import series from '@/lib/data/seemhn-turkey-monthly-fx.json';
import type { Locale } from '@/lib/site';

const years = Object.keys(series) as (keyof typeof series)[];

export function LiraArchive({ locale }: { locale: Locale }) {
  const [year, setYear] = useState<keyof typeof series>('1927');
  const [month, setMonth] = useState(11);
  const tr = locale === 'tr';
  const language = tr ? 'tr-TR' : 'en-GB';
  const monthName = new Intl.DateTimeFormat(language, {
    month: 'long',
    timeZone: 'UTC',
  });
  const valueFormat = new Intl.NumberFormat(language, {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  });
  const values = series[year];
  const [dollar, sterling] = values[month];
  const monthOptions = values.map((_, index) => ({
    name: monthName.format(new Date(Date.UTC(2000, index, 1))),
    index,
  }));
  const currencyScale =
    Math.ceil(Math.max(...values.map(([usd]) => usd)) * 10) / 10;
  const pointX = (index: number) => 12 + index * 27;
  const pointY = (rate: number) => 51 - (rate / currencyScale) * 44;

  return (
    <div className="lira-archive">
      <div className="lira-archive-controls">
        <label>
          <span>{tr ? 'Yıl' : 'Year'}</span>
          <select
            value={year}
            onChange={(event) =>
              setYear(event.target.value as keyof typeof series)
            }
          >
            {years.map((option) => (
              <option value={option} key={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>{tr ? 'Ay' : 'Month'}</span>
          <select
            value={month}
            onChange={(event) => setMonth(Number(event.target.value))}
          >
            {monthOptions.map(({ name, index }) => (
              <option value={index} key={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
      <dl className="lira-archive-values" aria-live="polite" aria-atomic="true">
        <div>
          <dt>{tr ? '1 lira, ABD doları' : '1 lira in US dollars'}</dt>
          <dd>
            {valueFormat.format(dollar)} <small>USD</small>
          </dd>
        </div>
        <div>
          <dt>{tr ? '1 lira, sterlin' : '1 lira in sterling'}</dt>
          <dd>
            {valueFormat.format(sterling)} <small>GBP</small>
          </dd>
        </div>
      </dl>
      <figure className="lira-archive-chart">
        <figcaption>
          {tr ? 'Bir liranın dolar karşılığı' : 'One lira in US dollars'}{' '}
          <span>{year}</span>
        </figcaption>
        <svg
          viewBox="0 0 321 58"
          preserveAspectRatio="none"
          role="img"
          aria-label={
            tr
              ? `${year} yılı aylık dolar serisi`
              : `Monthly dollar values for ${year}`
          }
        >
          <path
            d="M12 7H309 M12 29H309 M12 51H309"
            className="lira-chart-grid"
          />
          <line
            x1={pointX(month)}
            x2={pointX(month)}
            y1="7"
            y2="51"
            className="lira-chart-guide"
          />
          <polyline
            points={values
              .map(([usd], index) => `${pointX(index)},${pointY(usd)}`)
              .join(' ')}
            className="lira-chart-series"
          />
          <circle
            cx={pointX(month)}
            cy={pointY(dollar)}
            r="3.5"
            className="lira-chart-point"
          />
        </svg>
        <div className="lira-chart-months" aria-hidden="true">
          <span>{monthName.format(new Date(Date.UTC(2000, 0, 1)))}</span>
          <span>{monthName.format(new Date(Date.UTC(2000, 11, 1)))}</span>
        </div>
      </figure>
    </div>
  );
}
