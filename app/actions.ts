'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

interface CoinData {
    id: string;
    name: string;
    symbol: string;
    image: string;
    price: number;
}

export async function toggleWatchlist(coin: CoinData) {
    try {
        // 1. Check if this coin is already in your PostgreSQL database
        const existing = await prisma.watchlist.findUnique({
            where: { coinId: coin.id },
        });

        if (existing) {
            // 2. If it is already in the database, delete it (remove from watchlist)
            await prisma.watchlist.delete({
                where: { coinId: coin.id },
            });
        } else {
            // 3. If it's not saved yet, insert a new record into PostgreSQL
            await prisma.watchlist.create({
                data: {
                    coinId: coin.id,
                    name: coin.name,
                    symbol: coin.symbol,
                    image: coin.image,
                    price: coin.price,
                },
            });
        }

        // 4. Tell Next.js to purge cached data on these paths so the UI updates immediately
        revalidatePath('/');
        revalidatePath('/watchlist');

        return { success: true };
    } catch (error) {
        console.error('Failed to toggle watchlist item:', error);
        return { success: false, error: 'Database update failed' };
    }
}