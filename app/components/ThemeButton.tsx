"use client";
// Wichtig: 'use client' muss in der ersten Zeile stehen!

// React importieren und den useState Hook
import { useState } from "react";

export default function ThemeButton() {
    // useState kann nur in Client Components verwendet werden
    const [isDark, setIsDark] = useState(false);

    // Event Handler für Klick-Events
    const toggleTheme = () => {
        setIsDark(!isDark);
        // In einer echten App würden wir hier auch die Klasse im body-Element ändern
        console.log(`Theme geändert zu: ${isDark ? "Hell" : "Dunkel"}`);
    };

    return (
        <button
            onClick={toggleTheme}
            data-testid="theme-btn"
            className={`px-4 py-2 rounded-md transition-colors ${
                isDark ? "bg-gray-800 text-white" : "bg-blue-500 text-gray-200"
            }`}
        >
            {isDark ? "Hell" : "Dunkel"}
        </button>
    );
}