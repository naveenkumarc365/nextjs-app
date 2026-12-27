import Link from "next/link"
import type { ReactNode } from "react"
import { GlobalStyles, BooksStyles } from "./style"

export const metadata = {
    title: "Folio",
    description: "A small reading room drawn live from the Open Library.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <GlobalStyles />
            <header>
                <Link href="/" className="brand">
                    Folio
                </Link>
                <nav>
                    <Link href="/">Home</Link>
                    <Link href="/books">Books</Link>
                </nav>
            </header>
            <BooksStyles>
                <main>
                    <h1>The Shelf</h1>
                    <p className="lede">A handful of fantasy, drawn live from the Open Library.</p>
                    {children}
                </main>
            </BooksStyles>
        </>
    )
}
