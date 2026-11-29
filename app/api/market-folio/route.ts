import { getMarketSnapshot } from '@/lib/market-feeds';

export async function GET() {
  const snapshot = await getMarketSnapshot();
  const hasQuotes =
    Object.keys(snapshot.currencies).length > 0 ||
    Object.values(snapshot.indicators).some(Boolean);
  return Response.json(snapshot, {
    status: hasQuotes ? 200 : 503,
    headers: {
      'Cache-Control': hasQuotes
        ? 'public, max-age=60, s-maxage=300, stale-while-revalidate=900'
        : 'no-store',
    },
  });
}
