import Link from "next/link"

export default function NotFound() {
    return (
        <div className="notice">
            <p>Sorry, we couldn't find that book.</p>
            <Link href="/books">Back to the shelf</Link>
        </div>
    )
}