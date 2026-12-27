import type { Metadata } from "next"
import Link from "next/link"
import styles from "./page.module.css"

export const metadata: Metadata = {
  title: "Next.js Learning Map",
  description: "A route-by-route reference for the Next.js lessons in this app.",
}

const lessons = [
  {
    title: "Routes and layouts",
    description:
      "See how folders create routes and nested layouts provide shared UI.",
    routes: [
      { href: "/coffees", label: "/coffees" },
      { href: "/books", label: "/books" },
    ],
  },
  {
    title: "Dynamic routes",
    description:
      "Use route parameters to render a page for a particular post, tag, book, or character.",
    routes: [
      { href: "/blog/slow-mornings", label: "/blog/[slug]" },
      { href: "/blog/tag/reading", label: "/blog/tag/[slug]" },
      { href: "/books/OL82563W", label: "/books/[id]" },
      { href: "/characters/1", label: "/characters/[id]" },
    ],
  },
  {
    title: "Server and Client Components",
    description:
      "Pages can fetch on the server and pass data to client components when interaction is needed.",
    routes: [
      { href: "/characters", label: "/characters" },
      { href: "/coffees", label: "/coffees" },
    ],
  },
  {
    title: "Fetch data on the server",
    description:
      "Fetch from server-rendered pages and choose how long responses should be revalidated.",
    routes: [
      { href: "/books", label: "/books" },
      { href: "/characters", label: "/characters" },
    ],
  },
  {
    title: "Loading and error states",
    description:
      "Special route files provide loading fallbacks, error boundaries, and not-found UI.",
    routes: [
      { href: "/books", label: "/books" },
      { href: "/books/OL82563W", label: "/books/[id]" },
      { href: "/blog/slow-mornings", label: "/blog/[slug]" },
      { href: "/characters/1", label: "/characters/[id]" },
    ],
  },
  {
    title: "API route handlers",
    description:
      "Return JSON from GET and POST handlers, then call those endpoints from the app.",
    routes: [
      { href: "/api/snippets", label: "/api/snippets" },
      { href: "/api/snippets/1", label: "/api/snippets/[id]" },
      { href: "/stash", label: "Try the Stash UI" },
    ],
  },
  {
    title: "Mutate data with Server Actions",
    description:
      "Submit forms to server-side functions, validate input, and revalidate the route.",
    routes: [{ href: "/hearth", label: "/hearth" }],
  },
]

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Next.js Learning Map</h1>
        <p className={styles.intro}>
          A route-by-route reference to the Next.js concepts practiced in this
          app. Choose a route to revisit its example.
        </p>

        <ol className={styles.lessons}>
          {lessons.map((lesson) => (
            <li className={styles.lesson} key={lesson.title}>
              <div>
                <h2>{lesson.title}</h2>
                <p>{lesson.description}</p>
              </div>
              <ul className={styles.routes}>
                {lesson.routes.map((route) => (
                  <li key={`${lesson.title}-${route.href}-${route.label}`}>
                    <Link href={route.href}>{route.label}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <section className={styles.projectNote}>
          <h2>Metadata and deployment</h2>
          <p>
            Metadata is defined in page and layout files. Deployment is
            project-wide rather than tied to a single route.
          </p>
        </section>
      </main>
    </div>
  )
}
