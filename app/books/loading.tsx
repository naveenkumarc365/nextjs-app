export default function Loading() {
    return (
        <ul className="shelf">
            {
                Array.from({ length: 18 }).map((_, i) => <li key={i} className="book skeleton" />)
            }
        </ul>
    )
}