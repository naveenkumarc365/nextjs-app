"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import styles from "../coffees/coffeeStyles.module.css"

const links = [
  { href: "/", label: "Home" },
  { href: "/coffees", label: "Coffees" },
]

export default function NavLinks() {
  // These links work, but they look the same on every page. Make the link for
  // the current page active:
  // 1. Mark this file as a Client Component (usePathname is a hook).
  // 2. Read the current path with usePathname from "next/navigation".
  // 3. On each Link, set aria-current to "page" when its href matches the path.
  const pathname = usePathname();
  return (
    <nav>
      {links.map((link) => (
        <Link 
          key={link.href} 
          href={link.href}
          className={styles.navLink}
          aria-current={pathname === link.href ? "page" : undefined}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
