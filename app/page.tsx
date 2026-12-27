import Link from "next/link"

export default function Home() {
  return (
    <main>
      <h1>Inkwell</h1>
      <p>
        Short essays on writing, reading, and the quiet craft of putting one
        word after another.
      </p>
      <p>
        Head over to the <Link href="/blog">blog</Link> to read the latest.
      </p>
    </main>
  )
}
