import Link from "next/link"
import type { ReactNode } from "react"
import styles from "./coffeeStyles.module.css"
import NavLinks from "../ui/NavLinks"

export const metadata = {
  title: "Roastery",
  description: "Small-batch coffee, roasted to order.",
}

export default function CoffeeLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.coffeeSite}>
      <header>
        <Link href="/" className={styles.brand}>
          Roastery
        </Link>
        <NavLinks />
      </header>
      {children}
    </div>
  )
}
