import Link from "next/link"
import type { ReactNode } from "react"
import { GlobalStyles, HearthStyles } from "./style"

export const metadata = {
  title: "Hearth",
  description: "A little guestbook you sign with a Server Action.",
}

export default function HearthLayout({ children }: { children: ReactNode }) {
  return (
    <HearthStyles>
            <GlobalStyles />
        <header>
          <Link href="/" className="brand">
            Hearth
          </Link>
          <nav>
            <Link href="/">Guestbook</Link>
          </nav>
        </header>
        <main className="wrap">
          {children}
        </main>
    </HearthStyles>
  )
}
