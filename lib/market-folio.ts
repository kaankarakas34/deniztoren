export const currencyCodes = ['USD', 'EUR', 'GBP'] as const;
export const indicatorKeys = [
  'inflation',
  'policy',
  'treasury',
  'brent',
] as const;

export const marketSources = {
  fx: 'https://www.tcmb.gov.tr/kurlar/kurlar_tr.html',
  inflation:
    'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB%2BTR/Main%2BMenu/Istatistikler/Enflasyon%2BVerileri',
  policy: 'https://data.bis.org/topics/CBPOL/BIS%2CWS_CBPOL%2C1.0/M.TR',
  treasury: 'https://home.treasury.gov/treasury-daily-interest-rate-xml-feed',
  brent: 'https://www.eia.gov/dnav/pet/hist/rbrted.htm',
  bist: 'https://www.tradingview.com/symbols/BIST-XU100/',
  archive:
    'https://www.nbs.rs/en/drugi-nivo-navigacije/publikacije-i-istrazivanja/seemhn/seemhn-dctf/seemhn-dctf-download/index.html',
  banknotes:
    'https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB%2BTR/Main%2BMenu/Banknotlar/Cumhuriyet%2BDonemi%2BBanknotlari',
};

export type Quote = { date: string; value: number };
export type MarketSnapshot = {
  currencies: Partial<
    Record<(typeof currencyCodes)[number], Quote & { change?: number }>
  >;
  indicators: Partial<Record<(typeof indicatorKeys)[number], Quote>>;
};
