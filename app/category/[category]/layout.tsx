import { ReactNode } from "react";

interface CategoryLayoutProps {
    children: ReactNode;
    params: Promise<{ category: string }>
}
export default async function CategoryLayout({ children, params }: CategoryLayoutProps) {
    const { category } = await params
    return (
        <div>
            <div className="bg-sky-200 text-gray-700 p-4 mb-4">
                <div className="container mx-auto">
                    <h1 className="text-xl font-bold">Kategorie: {category}</h1>
                </div>
            </div>
            <div className="container mx-auto">{children}</div>
        </div>
    );
}