export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string
  author: string
  tags: string[]
  body: string
}

// The blog's local data. In a real app this might come from a database or a
// CMS, but a plain module is all you need to learn dynamic routes. Provided and
// read-only, so you can focus on the routing, not the content.
export const posts: Post[] = [
  {
    slug: "slow-mornings",
    title: "Notes on Slow Mornings",
    excerpt:
      "Why the first hour of the day belongs to the page, not the inbox.",
    date: "2024-01-12",
    author: "Mara Ellison",
    tags: ["writing", "habits"],
    body: "I used to open my laptop and let the day decide what I worked on. Now the first hour is the page and nothing else. The inbox can wait; the sentence cannot.",
  },
  {
    slug: "befriending-the-blank-page",
    title: "Befriending the Blank Page",
    excerpt: "The empty document is not your enemy. It is your invitation.",
    date: "2024-02-03",
    author: "Mara Ellison",
    tags: ["writing", "habits"],
    body: "Every piece starts the same way: a blank page and a small fear. The trick is to write one bad sentence on purpose. Once the page is no longer empty, the fear has nothing to hold on to.",
  },
  {
    slug: "reading-a-book-twice",
    title: "On Reading a Book Twice",
    excerpt: "The second read is where the book actually happens.",
    date: "2024-02-20",
    author: "Theo Park",
    tags: ["reading", "craft"],
    body: "The first time through, you are chasing the story. The second time, you can finally watch how it was built. The best books reward the reader who comes back.",
  },
  {
    slug: "the-art-of-cutting",
    title: "The Art of Cutting Words",
    excerpt: "Most good edits are deletions. Learn to love the strikethrough.",
    date: "2024-03-09",
    author: "Theo Park",
    tags: ["editing", "craft"],
    body: "A first draft is you telling yourself the story. The edit is you cutting everything that was only ever for you. When in doubt, take it out and read it again.",
  },
  {
    slug: "reading-in-the-margins",
    title: "Reading in the Margins",
    excerpt: "Notes in the margin turn a book into a conversation.",
    date: "2024-03-28",
    author: "Mara Ellison",
    tags: ["reading", "editing"],
    body: "A clean book is a book you read once and forgot. Underline the lines that stop you. Argue in the margins. The marks are a record of who you were when you read it.",
  },
]
