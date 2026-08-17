export default function Loading() {
    return (
        <main className="min-h-screen bg-slate-900 text-white p-8">
            {/* Title Placeholder */}
            <div className="h-9 w-64 bg-slate-800 rounded-lg animate-pulse mb-6"></div>

            {/* Search Bar Placeholder */}
            <div className="h-10 w-full max-w-md bg-slate-800 rounded-lg animate-pulse mb-6"></div>

            {/* Skeleton Grid (6 fake cards) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                        key={i}
                        className="p-4 bg-slate-800/50 rounded-lg border border-slate-800 animate-pulse h-32"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-slate-700 rounded-full"></div>
                            <div className="space-y-2">
                                <div className="h-4 w-24 bg-slate-700 rounded"></div>
                                <div className="h-3 w-12 bg-slate-700 rounded"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </main>
    );
}