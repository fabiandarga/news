// Wir verwenden die kostenlose JSONPlaceholder API für Testdaten
// https://jsonplaceholder.typicode.com

import { Article } from "@/types";

// Basis-URL der API
const API_BASE_URL = "https://my-json-server.typicode.com/fabiandarga/next-project-newsportal";

// Funktion zum Abrufen aller Beiträge (limitiert auf 10)
export async function fetchArticles(): Promise<Article[]> {
    try {
        const response = await fetch(`${API_BASE_URL}/data?_limit=10`);

        if (!response.ok) {
            throw new Error("Fehler beim Laden der Beiträge");
        }

        const articles = await response.json();

        return articles;
    } catch (error) {
        console.error("API Fehler:", error);
        return [];
    }
}

// Funktion zum Abrufen eines einzelnen Beitrags nach ID
export async function fetchArticle(id: number): Promise<Article|null> {
    try {
        const response = await fetch(`${API_BASE_URL}/data/${id}`);

        if (!response.ok) {
            throw new Error("Beitrag nicht gefunden");
        }

        const article = await response.json();

        return article;
    } catch (error) {
        console.error("API Fehler:", error);
        return null;
    }
}

// Funktion zum Abrufen von Beiträgen nach Kategorie
export async function fetchArticlesByCategory(category: string): Promise<Article[]> {
    const allArticles = await fetchArticles();
    return allArticles.filter((article) => article.category === category);
}

// Funktion zum Abrufen aller verfügbaren Kategorien
export async function fetchCategories(): Promise<string[]> {
    const articles = await fetchArticles();
    const categories = [...new Set(articles.map((article) => article.category))];
    return categories;
}