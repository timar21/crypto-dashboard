import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function WatchlistPage() {
    // Query all watchlist items from PostgreSQL ordered by newest first
    const watchlist = await prisma.watchlist.findMany({
        orderBy: { createdAt: 'desc' },
    });

    return (
        <main className="max-w-6xl mx-auto w-full p-8">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Your Watchlist</h1>
                    <p className="text-slate-400 text-sm mt-1">
                        Persisted in your cloud PostgreSQL database
                    </p>
                </div>
                <span className="bg-slate-800 text-blue-400 border border-slate-700 px-3 py-1 rounded-full text-sm font-semibold">
                    {watchlist.length} {watchlist.length === 1 ? 'Coin' : 'Coins'} Saved
                </span>
            </div>

            {watchlist.length === 0 ? (
                <div className="text-center py-16 bg-slate-800/40 rounded-xl border border-slate-800">
                    <p className="text-4xl mb-3">⭐</p>
                    <h2 className="text-xl font-bold text-slate-200">Your watchlist is empty</h2>
                    <p className="text-slate-400 mt-1 mb-6 text-sm">
                        Save coins from the market overview to track them here.
                    </p>
                    <Link
                        href="/"
                        className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition"
                    >
                        Explore Market
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {watchlist.map((coin) => (
                        <div
                            key={coin.id}
                            className="p-4 bg-slate-800 rounded-lg border border-slate-700 flex flex-col justify-between"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <Link href={`/coin/${coin.coinId}`} className="flex items-center gap-3 group">
                                    <img src={coin.image} alt={coin.name} className="w-8 h-8" />
                                    <div>
                                        <h2 className="font-bold text-lg group-hover:text-blue-400 transition">{coin.name}</h2>
                                        <p className="text-slate-400 uppercase text-xs">{coin.symbol}</p>
                                    </div>
                                </Link>
                                <span className="text-amber-400 text-lg">★</span>
                            </div>

                            <div className="flex justify-between items-center pt-2 border-t border-slate-700/50">
                                <span className="text-slate-400 text-xs">Saved Price</span>
                                <span className="text-lg font-bold">${coin.price.toLocaleString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}