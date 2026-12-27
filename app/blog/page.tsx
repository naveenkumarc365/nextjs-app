import { posts, Post } from "../lib/posts"
import Link from "next/link"

export default function BlogPage() {
  return (
    <main>
      <h1>The Inkwell Blog</h1>
      <ul>
        {posts.map((post: Post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`}>
              <h2>{post.title}</h2>
            </Link>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}
