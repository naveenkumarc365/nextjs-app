export default function Loading() {
    return (
        <main aria-busy="true" aria-label="Loading blog post">
            <h1>Loading article...</h1>
            <article aria-hidden="true">
                <div className="h-5 w-full animate-pulse rounded bg-stone-200" />
                <div className="mt-3 h-5 w-11/12 animate-pulse rounded bg-stone-200" />
                <div className="mt-3 h-5 w-4/5 animate-pulse rounded bg-stone-200" />
            </article>
        </main>
    )
}
