import NewsCard from "@/app/components/NewsCard";
import Link from "next/link";
import { fetchArticles, fetchCategories } from "@/lib/api";

export default async function Home() {
    const categories = await fetchCategories();
    const articles = await fetchArticles();

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-6">Mein News-Portal</h1>

             <div className="mb-6">
                <h2 className="text-lg font-semibold mb-2">Kategorien:</h2>
                <div className="flex gap-2 flex-wrap">
                    {categories.map((category) => (
                        <Link
                            key={category}
                            href={`/category/${category}`}
                            className="px-3 py-1 bg-gray-200 rounded-full text-sm hover:bg-gray-300 transition-colors"
                        >
                            {category}
                        </Link>
                    ))}
                </div>
            </div>

            <div className="grid gap-6">
                {articles.map((news) => (
                    <NewsCard
                        key={news.id}
                        id={news.id}
                        category={news.category}
                        title={news.title} 
                        excerpt={news.excerpt} 
                        author={news.author} 
                        date={news.date} />
                ))}
            </div>
        </main>
    );
}