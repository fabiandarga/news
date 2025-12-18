"use client";
import StyledLink from "./StyledLink";

export default function Navbar() {
    return (
        <nav className="bg-gray-100 p-4 shadow-sm">
            <div className="container mx-auto flex gap-4">
                <StyledLink href="/">Startseite</StyledLink>
                <StyledLink href="/about">Über Uns</StyledLink>
                <StyledLink href="/contact">Kontakt</StyledLink>
            </div>
        </nav>
    );
}