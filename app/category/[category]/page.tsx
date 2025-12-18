import { fetchArticlesByCategory } from "@/lib/api";

import NewsCard from "@/app/components/NewsCard";
import Link from "next/link";
interface CategoryPageProps {
    params: Promise<{ category: string }>
}
export default async function CategoryPage({ params }: CategoryPageProps) {
    // Hole die Kategorie aus den URL-Parametern
    const { category } = await params;

    // Filtere Nachrichten nach Kategorie
    const filteredArticles = await fetchArticlesByCategory(category);

    return (
        <main className="p-8">
            <div className="mb-6">
                <Link href="/" className="text-blue-500 hover:underline" data-testid="back-btn">
                    ← Zurück zur Übersicht
                </Link>
            </div>

            {filteredArticles.length === 0 ? (
                <p>Keine Nachrichten in dieser Kategorie gefunden.</p>
            ) : (
                <div className="grid gap-6">
                    {filteredArticles.map((news) => (
                        <NewsCard
                            key={news.id}
                            id={news.id}
                            title={news.title}
                            excerpt={news.excerpt}
                            author={news.author}
                            date={news.date}
                            category={news.category}
                        />
                    ))}
                </div>
            )}
        </main>
    );
}