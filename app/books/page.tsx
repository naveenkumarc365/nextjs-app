import Link from "next/link"
import Image from "next/image"

const SEARCH_URL =
    "https://openlibrary.org/search.json?q=subject:fantasy&limit=18&fields=key,title,author_name,cover_i,first_publish_year"
const COVERS = "https://covers.openlibrary.org/b/id"

type Book = {
    key: string
    title: string
    author_name?: string[]
    cover_i?: number
    first_publish_year?: number
}

export default async function BooksPage({
    searchParams,
}: {
    searchParams: Promise<{ fail?: string }>
}) {
    // Visiting /books?fail=1 forces the load to fail so you can watch an error
    // boundary catch it. A normal visit to /books just loads the shelf.
    const { fail } = await searchParams
    if (fail) throw new Error("Failed to load the shelf")

    // A short, deliberate pause so the loading state is easy to see while you
    // learn. Real APIs are slow enough on their own; this just makes it reliable.
    // await new Promise((resolve) => setTimeout(resolve, 1200))

    const res = await fetch(SEARCH_URL, { next: { revalidate: 3600 } })
    if (!res.ok) throw new Error("Failed to load the shelf")
    const { docs } = await res.json()
    const books: Book[] = docs.filter((book: Book) => book.cover_i)

    return (
        <ul className="shelf">
            {books.map((book) => {
                const id = book.key.replace("/works/", "")
                return (
                    <li key={book.key} className="book">
                        <Link href={`/books/${id}`}>
                            <Image
                                className="book-cover"
                                src={`${COVERS}/${book.cover_i}-M.jpg`}
                                alt={book.title}
                                width={180}
                                height={250}
                            />
                            <h2>{book.title}</h2>
                            <p className="author">{book.author_name?.[0] ?? "Unknown author"}</p>
                        </Link>
                    </li>
                )
            })}
        </ul>
    )
}
