import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50 px-8 py-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                {/* Brand Logo & Name */}
                <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white hover:text-blue-400 transition">
                    <span className="text-2xl">⚡</span>
                    <span>CryptoPulse</span>
                </Link>

                {/* Navigation Links */}
                <div className="flex items-center gap-6">
                    <Link
                        href="/"
                        className="text-slate-300 hover:text-white font-medium transition"
                    >
                        Market
                    </Link>
                    <Link
                        href="/watchlist"
                        className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-1.5"
                    >
                        <span>⭐</span>
                        <span>Watchlist</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
}