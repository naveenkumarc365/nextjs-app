import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"

const WORKS = "https://openlibrary.org/works"
const COVERS = "https://covers.openlibrary.org/b/id"

type Work = {
  title: string
  description?: string | { value: string }
  covers?: number[]
  subjects?: string[]
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  // A short, deliberate pause so the detail page's loading state is easy to see.
//   await new Promise((resolve) => setTimeout(resolve, 1000))

  const res = await fetch(`${WORKS}/${id}.json`, { next: { revalidate: 3600 }})

  if(!res.ok) {
    notFound();
  }

  const work: Work = await res.json()

  const description =
    typeof work.description === "string"
      ? work.description
      : work.description?.value

  return (
      <article className="book-detail">
        {work.covers?.[0] ? (
          <Image
            className="detail-cover"
            src={`${COVERS}/${work.covers[0]}-L.jpg`}
            alt={work.title}
            width={320}
            height={480}
          />
        ) : (
          <div className="detail-cover placeholder" />
        )}
        <div>
          <h1>{work.title}</h1>
          {description ? <p className="description">{description}</p> : null}
          {work.subjects ? (
            <ul className="subjects">
              {work.subjects.slice(0, 6).map((subject) => (
                <li key={subject}>{subject}</li>
              ))}
            </ul>
          ) : null}
          <Link href="/books" className="back">
            Back to the shelf
          </Link>
        </div>
      </article>
  )
}
