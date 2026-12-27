export default function Loading() {
    return (
        <main aria-busy="true" aria-label="Loading posts">
            <h1>Loading posts...</h1>
            <ul aria-hidden="true">
                {Array.from({ length: 3 }, (_, index) => (
                    <li key={index}>
                        <div className="h-6 w-2/3 animate-pulse rounded bg-stone-200" />
                        <div className="mt-3 h-4 w-full animate-pulse rounded bg-stone-200" />
                        <div className="mt-2 h-4 w-4/5 animate-pulse rounded bg-stone-200" />
                    </li>
                ))}
            </ul>
        </main>
    )
}
