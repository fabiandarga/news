export interface Article {
    id: number;
    title: string;
    excerpt: string;
    content: string;
    author: string;
    date: string;
    category: string;
}

export type CreateArticle = Omit<Article, "id" | "excerpt">