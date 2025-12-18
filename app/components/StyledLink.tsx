import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";


interface StyledLinkProps {
    href: string;
    children: ReactNode;
}

export default function StyledLink({href, children}: StyledLinkProps){
    const pathname = usePathname();

    const baseClass = "font-medium transition-colors";
    const linkClass = pathname === href ? `${baseClass} text-blue-600 font-bold` : `${baseClass} hover:text-blue-600`;

    return <Link href={href} className={linkClass}>
            {children}
        </Link>
}