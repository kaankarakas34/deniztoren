import {
  currencyCodes,
  marketSources,
  type MarketSnapshot,
  type Quote,
} from './market-folio';

const dayInMs = 86_400_000;
const isoDay = (date: Date) => date.toISOString().slice(0, 10);
const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

async function download(url: string, hours = 1) {
  const response = await fetch(url, {
    next: { revalidate: hours * 3600 },
    signal: AbortSignal.timeout(6500),
  });
  if (!response.ok)
    throw new Error(`Market feed returned HTTP ${response.status}`);
  return response.text();
}

function numeric(text: string | undefined) {
  if (!text?.trim()) return undefined;
  const value = Number(text.trim().replace(',', '.'));
  if (Number.isFinite(value)) return value;
}

function xmlText(xml: string, name: string) {
  return xml
    .match(new RegExp(`<${name}(?:\\s[^>]*)?>([^<]+)</${name}>`))?.[1]
    ?.trim();
}

function bulletin(xml: string) {
  const dateMatch = xml.match(
    /<Tarih_Date\b[^>]*\bTarih="(\d{2})\.(\d{2})\.(\d{4})"/,
  );
  if (!dateMatch)
    throw new Error('TCMB bulletin is missing its observation date');
  const [, day, month, year] = dateMatch;
  const prices = new Map<string, number>();
  for (const entry of xml.matchAll(
    /<Currency\b[^>]*\bCurrencyCode="([A-Z]{3})"[^>]*>([\s\S]*?)<\/Currency>/g,
  )) {
    const [, symbol, fields] = entry;
    const buy = numeric(xmlText(fields, 'ForexBuying'));
    const unit = numeric(xmlText(fields, 'Unit'));
    if (buy && unit && buy > 0 && unit > 0) prices.set(symbol, buy / unit);
  }
  return { date: [year, month, day].join('-'), prices };
}

async function getCurrencyQuotes() {
  const baseUrl = 'https://www.tcmb.gov.tr/kurlar/';
  const current = bulletin(await download(`${baseUrl}today.xml`));
  const midnight = Date.parse(`${current.date}T00:00:00Z`);
  async function historical(offset: number) {
    const date = new Date(midnight - offset * dayInMs);
    if (date.getUTCDay() % 6 === 0) return;
    const [year, month, day] = isoDay(date).split('-');
    const result = bulletin(
      await download(`${baseUrl + year + month}/${day}${month}${year}.xml`, 24),
    );
    if (result.date === isoDay(date) && result.prices.size > 0) return result;
  }

  const immediate = await historical(1).catch(() => undefined);
  const older = immediate
    ? []
    : await Promise.allSettled([2, 3, 4, 5, 6, 7].map(historical));
  const available = older.find(
    (item) => item.status === 'fulfilled' && item.value,
  );
  const previous =
    immediate ??
    (available?.status === 'fulfilled' ? available.value : undefined);
  const quotes: MarketSnapshot['currencies'] = {};
  for (const symbol of currencyCodes) {
    const value = current.prices.get(symbol);
    const prior = previous?.prices.get(symbol);
    if (value !== undefined) {
      quotes[symbol] = { date: current.date, value };
      if (prior && quotes[symbol])
        quotes[symbol].change = (value / prior - 1) * 100;
    }
  }
  return quotes;
}

function htmlCells(row: string) {
  return Array.from(row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi), ([, cell]) =>
    cell.replace(/<[^>]*>|&nbsp;|&#160;/gi, '').trim(),
  );
}

async function getInflation(): Promise<Quote | undefined> {
  const page = await download(marketSources.inflation, 12);
  const table = page
    .match(/<table\b[^>]*>[\s\S]*?<\/table>/gi)
    ?.find((candidate) => /TÜFE[^<]*Yıllık/i.test(candidate));
  if (!table) return;
  for (const [row] of table.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)) {
    const [period, yearlyRate] = htmlCells(row);
    const date = period?.match(/^(\d{2})-(\d{4})$/);
    const value = numeric(yearlyRate);
    if (date && value !== undefined)
      return { date: `${date[2]}-${date[1]}`, value };
  }
}

async function getPolicyRate(): Promise<Quote | undefined> {
  const csv = await download(
    'https://stats.bis.org/api/v1/data/WS_CBPOL/D.TR?lastNObservations=5&format=csv',
  );
  const [header, ...records] = csv.trim().split(/\r?\n/);
  const columns = header.replace(/^\uFEFF/, '').split(',');
  const dateIndex = columns.indexOf('TIME_PERIOD');
  const valueIndex = columns.indexOf('OBS_VALUE');
  if (dateIndex < 0 || valueIndex < 0) return;
  for (const line of records.reverse()) {
    const fields = line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/);
    const date = fields[dateIndex]?.replaceAll('"', '');
    const value = numeric(fields[valueIndex]?.replaceAll('"', ''));
    if (date && /^\d{4}-\d{2}-\d{2}$/.test(date) && value !== undefined)
      return { date, value };
  }
}

async function getTreasuryYield(): Promise<Quote | undefined> {
  const now = new Date();
  const monthKeys = [
    now,
    new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0)),
  ].map((date) => isoDay(date).slice(0, 7).replace('-', ''));
  const url =
    'https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=';
  for (const key of monthKeys) {
    const xml = await download(url + key).catch(() => '');
    const entries = Array.from(
      xml.matchAll(/<entry\b[^>]*>([\s\S]*?)<\/entry>/g),
    );
    for (const [, entry] of entries.reverse()) {
      const date = xmlText(entry, 'd:NEW_DATE')?.slice(0, 10);
      const value = numeric(xmlText(entry, 'd:BC_10YEAR'));
      if (date && /^\d{4}-\d{2}-\d{2}$/.test(date) && value !== undefined)
        return { date, value };
    }
  }
}

async function getBrent(): Promise<Quote | undefined> {
  const page = await download(marketSources.brent, 6);
  const rows = Array.from(page.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi));
  for (const [row] of rows.reverse()) {
    const [week, ...prices] = htmlCells(row);
    const start = week?.match(
      /^(\d{4})\s+([A-Z][a-z]{2})-\s*(\d{1,2})\s+to\s+/,
    );
    if (!start) continue;
    const month = months.indexOf(start[2]);
    if (month < 0) continue;
    const monday = Date.UTC(Number(start[1]), month, Number(start[3]));
    for (let day = Math.min(prices.length - 1, 4); day >= 0; day -= 1) {
      const value = numeric(prices[day]);
      if (value !== undefined)
        return { date: isoDay(new Date(monday + day * dayInMs)), value };
    }
  }
}

export async function getMarketSnapshot(): Promise<MarketSnapshot> {
  const [currencies, inflation, policy, treasury, brent] =
    await Promise.allSettled([
      getCurrencyQuotes(),
      getInflation(),
      getPolicyRate(),
      getTreasuryYield(),
      getBrent(),
    ]);
  return {
    currencies: currencies.status === 'fulfilled' ? currencies.value : {},
    indicators: {
      inflation: inflation.status === 'fulfilled' ? inflation.value : undefined,
      policy: policy.status === 'fulfilled' ? policy.value : undefined,
      treasury: treasury.status === 'fulfilled' ? treasury.value : undefined,
      brent: brent.status === 'fulfilled' ? brent.value : undefined,
    },
  };
}
