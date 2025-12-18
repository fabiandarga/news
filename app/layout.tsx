import ThemeButton from "@/app/components/ThemeButton";
import Navbar from "./components/Navbar";
import "./globals.css";

import { ReactNode } from "react";

export const metadata = {
    title: "News-Portal",
    description: "Ein einfaches News-Portal mit Next.js",
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="de">
            <body className="bg-gray-50 min-h-screen">
                <header className="bg-purple-200 text-white p-4">
                    <div className="container mx-auto flex justify-between">
                        <h1 className="text-xl font-bold">News-Portal</h1>
                        <ThemeButton />
                    </div>
                </header>
                <Navbar />
                <div className="container mx-auto py-4">{children}</div>
                <footer className="bg-gray-200 p-4 mt-8">
                    <div className="container mx-auto text-center text-gray-600">
                        &copy; 2025 News-Portal - Next.js Seminar
                    </div>
                </footer>
            </body>
        </html>
    );
}