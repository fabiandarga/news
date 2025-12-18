export default function Loading() {
    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-8">
                <div className="h-8 w-64 bg-gray-200 rounded animate-pulse"></div>
                <div className="h-10 w-24 bg-gray-200 rounded animate-pulse"></div>
            </div>

            <div className="mb-6">
                <div className="h-6 w-40 bg-gray-200 rounded animate-pulse mb-2"></div>
                <div className="flex gap-2 flex-wrap">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-8 w-20 bg-gray-200 rounded-full animate-pulse"></div>
                    ))}
                </div>
            </div>

            <div className="grid gap-6">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="border p-4 rounded-lg">
                        <div className="h-7 w-3/4 bg-gray-200 rounded animate-pulse mb-4"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
                        <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse"></div>
                        <div className="mt-4 flex justify-between items-center">
                            <div className="h-4 w-32 bg-gray-200 rounded animate-pulse"></div>
                            <div className="h-8 w-8 bg-gray-200 rounded animate-pulse"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}