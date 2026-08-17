import Link from 'next/link';

// Interface for detailed coin response from CoinGecko
interface CoinDetail {
    id: string;
    name: string;
    symbol: string;
    image: { large: string };
    market_data: {
        current_price: { usd: number };
        price_change_percentage_24h: number;
        high_24h: { usd: number };
        low_24h: { usd: number };
        market_cap: { usd: number };
    };
    description: { en: string };
}

// Fetch single coin details
async function getCoinDetail(id: string): Promise<CoinDetail> {
    const response = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`, {
        next: { revalidate: 60 },
    });

    if (!response.ok) {
        throw new Error('Failed to fetch coin details');
    }

    return response.json();
}

// Dynamic Page Component
export default async function CoinDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params; // Get the 'id' parameter from the URL route
    const coin = await getCoinDetail(id);

    return (
        <main className="min-h-screen bg-slate-900 text-white p-8 max-w-4xl mx-auto">
            {/* Back Button */}
            <Link href="/" className="inline-block mb-6 text-blue-400 hover:underline">
                ← Back to Dashboard
            </Link>

            {/* Header Info */}
            <div className="flex items-center gap-4 mb-8">
                <img src={coin.image.large} alt={coin.name} className="w-16 h-16" />
                <div>
                    <h1 className="text-4xl font-bold">{coin.name}</h1>
                    <p className="text-slate-400 uppercase font-semibold">{coin.symbol}</p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-sm">Current Price</p>
                    <p className="text-2xl font-bold">${coin.market_data.current_price.usd.toLocaleString()}</p>
                </div>

                <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-sm">24h Change</p>
                    <p className={`text-2xl font-bold ${coin.market_data.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {coin.market_data.price_change_percentage_24h.toFixed(2)}%
                    </p>
                </div>

                <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-sm">24h High</p>
                    <p className="text-xl font-bold">${coin.market_data.high_24h.usd.toLocaleString()}</p>
                </div>

                <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
                    <p className="text-slate-400 text-sm">24h Low</p>
                    <p className="text-xl font-bold">${coin.market_data.low_24h.usd.toLocaleString()}</p>
                </div>
            </div>

            {/* Description */}
            {coin.description.en && (
                <div className="p-6 bg-slate-800 rounded-lg border border-slate-700">
                    <h2 className="text-xl font-bold mb-3">About {coin.name}</h2>
                    <p className="text-slate-300 leading-relaxed text-sm line-clamp-6">
                        {coin.description.en.replace(/<[^>]*>?/gm, '')} {/* Strips raw HTML tags */}
                    </p>
                </div>
            )}
        </main>
    );
}