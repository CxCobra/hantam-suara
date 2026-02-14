import { news } from "@/lib/news"
import { notFound } from "next/navigation"

export default function NewsDetail({
    params,
}: {
    params: {slug: string}
}) {
    return (
        <main className="max-w-4x1 mx-auto px-6 py- h-16">
            <h1 className="text-3xl font-bold mb-4">
                News: {params.slug}
            </h1>
            <p className="text-neutral-400">
                Coming Soon!
            </p>
        </main>
    )
}