import Link from "next/link"
import type { ReactNode } from "react"
import { BlogStyle, GlobalStyle } from "./styles"

export default function HearthLayout({ children }: { children: ReactNode }) {
    return (
        <BlogStyle>
            <GlobalStyle />
            <header>
                <Link href="/">Inkwell</Link>
                <nav>
                    <Link href="/">Home</Link>
                    <Link href="/blog">Blog</Link>
                </nav>
            </header>
            {children}
        </BlogStyle>
    )
}
