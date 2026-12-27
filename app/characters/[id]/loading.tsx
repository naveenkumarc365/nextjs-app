export default function Loading() {
    return (
        <main aria-busy="true" aria-label="Loading character">
            <article className="character">
                <div
                    className="animate-pulse rounded-lg bg-zinc-300"
                    style={{ width: 300, aspectRatio: "1" }}
                    aria-hidden="true"
                />
                <div aria-hidden="true">
                    <div className="h-8 w-2/3 animate-pulse rounded bg-zinc-300" />
                    <ul className="meta">
                        {Array.from({ length: 4 }, (_, index) => (
                            <li key={index}>
                                <div className="h-4 w-3/4 animate-pulse rounded bg-zinc-300" />
                            </li>
                        ))}
                    </ul>
                    <div className="back h-4 w-36 animate-pulse rounded bg-zinc-300" />
                </div>
            </article>
        </main>
    )
}
