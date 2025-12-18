"use client"; // Fehlerboundaries müssen Client-Komponenten sein

import { useEffect } from "react";

export default function Error({ error, reset }) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error("Fehler aufgetreten:", error);
    }, [error]);

    return (
        <div className="p-8 text-center">
            <h1 className="text-2xl font-bold mb-4 text-red-600">Etwas ist schief gelaufen!</h1>
            <p className="mb-6">{error.message || "Es ist ein unerwarteter Fehler aufgetreten."}</p>
            <button
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                onClick={() => reset()} // Versucht, die Komponente neu zu rendern
            >
                Erneut versuchen
            </button>
        </div>
    );
}