'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { toggleWatchlist } from '@/app/actions';

export interface CryptoCoin {
    id: string;
    name: string;
    symbol: string;
    current_price: number;
    image: string;
    price_change_percentage_24h: number;
}

interface CryptoDashboardProps {
    initialCoins: CryptoCoin[];
    savedCoinIds?: string[];
}

export default function CryptoDashboard({ initialCoins, savedCoinIds = [] }: CryptoDashboardProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isPending, startTransition] = useTransition();

    const filteredCoins = initialCoins.filter((coin) =>
        coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div>
            {/* Search Input Field */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search for a coin (e.g. Bitcoin, eth)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full max-w-md px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
            </div>

            {/* Coins Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCoins.length > 0 ? (
                    filteredCoins.map((coin) => {
                        const isSaved = savedCoinIds?.includes(coin.id) ?? false;

                        return (
                            <div
                                key={coin.id}
                                className="p-4 bg-slate-800 rounded-lg border border-slate-700 hover:border-slate-600 transition flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <Link href={`/coin/${coin.id}`} className="flex items-center gap-3 group">
                                            <img src={coin.image} alt={coin.name} className="w-8 h-8" />
                                            <div>
                                                <h2 className="font-bold text-lg group-hover:text-blue-400 transition">{coin.name}</h2>
                                                <p className="text-slate-400 uppercase text-xs">{coin.symbol}</p>
                                            </div>
                                        </Link>

                                        {/* Backend Action Trigger Button */}
                                        <button
                                            disabled={isPending}
                                            onClick={() =>
                                                startTransition(async () => {
                                                    await toggleWatchlist({
                                                        id: coin.id,
                                                        name: coin.name,
                                                        symbol: coin.symbol,
                                                        image: coin.image,
                                                        price: coin.current_price,
                                                    });
                                                })
                                            }
                                            title={isSaved ? "Remove from Watchlist" : "Save to Watchlist"}
                                            className={`p-2 rounded-lg text-lg transition ${isSaved
                                                    ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                                                    : 'bg-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-700'
                                                }`}
                                        >
                                            {isSaved ? '★' : '☆'}
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-4 flex justify-between items-center pt-2 border-t border-slate-700/50">
                                    <span className="text-xl font-bold">${coin.current_price.toLocaleString()}</span>
                                    <span
                                        className={`font-semibold text-sm ${coin.price_change_percentage_24h >= 0 ? 'text-green-400' : 'text-red-400'
                                            }`}
                                    >
                                        {coin.price_change_percentage_24h.toFixed(2)}%
                                    </span>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <p className="text-slate-400 col-span-full">No coins matched your search.</p>
                )}
            </div>
        </div>
    );
}