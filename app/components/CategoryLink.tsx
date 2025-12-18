'use client'
import { useRouter } from "next/navigation";

export default function CategoryLink({ category }: { category: string }) {
    const router = useRouter()
    return (
        <div
            className="inline-block mt-2 px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
            data-testid="category-link"
            onClick={(e) => {
                router.push(`/category/${category}`)
                e.stopPropagation()
                e.preventDefault()

            }}
        >
            {category}
        </div>
    )
}