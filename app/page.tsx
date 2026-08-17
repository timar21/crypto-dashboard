import CryptoDashboard, { CryptoCoin } from '@/components/CryptoDashboard';
import { prisma } from '@/lib/prisma';

async function getCryptoData(): Promise<CryptoCoin[]> {
  const response = await fetch(
    'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false',
    { next: { revalidate: 60 } }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch crypto data');
  }

  return response.json();
}

export default async function Home() {
  const coins = await getCryptoData();

  // Query database for saved coins
  let savedCoinIds: string[] = [];
  try {
    const savedItems = await prisma.watchlist.findMany({
      select: { coinId: true },
    });
    savedCoinIds = savedItems.map((item) => item.coinId);
  } catch (error) {
    console.error('Failed to load watchlist from DB:', error);
  }

  return (
    <main className="max-w-6xl mx-auto w-full p-8">
      <h1 className="text-3xl font-bold mb-6">Market Overview</h1>
      <CryptoDashboard initialCoins={coins} savedCoinIds={savedCoinIds} />
    </main>
  );
}