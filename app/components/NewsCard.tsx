import Link from "next/link";
import LikeButton from "./LikeButton";
import CategoryLink from "./CategoryLink";

interface NewsCardProps {
    id: number;
    title: string;
    excerpt: string;
    author: string;
    date: string;
    category: string;
}
export default function NewsCard({ id, title, excerpt, author, date, category }: NewsCardProps) {
    // Diese Komponente wird auf dem Server gerendert
    const formattedDate = new Date(date).toLocaleDateString("de-DE", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
    return (
        <Link href={`/news/${id}`} className="block">

        <article className="border p-4 rounded-lg shadow-sm bg-white hover:shadow-md transition-shadow">
            <h2 className="text-xl font-bold text-gray-800">{title}</h2>
             {category && <CategoryLink category={category} pushFunc={}/> }
                
            <p className="mt-3 text-gray-600">{excerpt}</p>

            <div className="mt-4 flex justify-between items-center">
                <div className="text-sm text-gray-500">
                    <span>{author}</span>
                    <span className="mx-1">•</span>
                    <span>{formattedDate}</span>
                </div>
                <LikeButton />
            </div>
        </article>
        </Link>
    );
}