import CategoryLink from "@/app/components/CategoryLink";

import { fetchArticle } from "@/lib/api";
import Link from "next/link";

interface NewsDetailProps { 
    params: Promise<{id: string}>
}

// Diese Funktion wird auf dem Server ausgeführt
export default async function NewsDetail({ params }: NewsDetailProps) {
    const { id } = await params;
    const article = await fetchArticle(parseInt(id));

    // Falls keine Nachricht gefunden wurde
    if (!article) {
        return (
            <div className="p-8">
                <h1 className="text-2xl font-bold mb-4">Artikel nicht gefunden</h1>
                <Link href="/" className="text-blue-500 hover:underline">
                    ← Zurück zur Übersicht
                </Link>
            </div>
        );
    }

    // Formatiere das Datum
    const formattedDate = new Date(article.date).toLocaleDateString("de-DE", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });

    return (
        <article className="p-8 max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
            {/* Kategorie anzeigen */}
            <CategoryLink category={article.category} />

            <div className="mb-6 text-gray-500">
                <span>Von {article.author}</span>
                <span className="mx-1">•</span>
                <span>{formattedDate}</span>
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">{article.content}</p>

            <Link href="/" className="text-blue-500 hover:underline">
                ← Zurück zur Übersicht
            </Link>
        </article>
    );
}