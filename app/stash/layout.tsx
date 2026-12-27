import Link from "next/link"
import type { ReactNode } from "react"
import { StashStyle, GlobalStyle } from "./style"

export const metadata = {
    title: "Stash",
    description: "A tiny dev-snippets API you build with route handlers.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <header>
                <Link href="/" className="brand">
                    Stash
                </Link>
                <nav>
                    <Link href="/">Home</Link>
                </nav>
            </header>
            <StashStyle>
                <GlobalStyle />
                <main className="wrap">
                    {children}
                </main>
            </StashStyle>
        </>
    )
}
