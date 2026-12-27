export type Snippet = {
  id: string
  title: string
  language: string
  description: string
  code: string
}

// Stash's data. In a real app this might live in a database, but a plain module
// is all you need to learn route handlers. Provided and read-only, so you can
// focus on the API, not the content.
export const snippets: Snippet[] = [
  {
    id: "1",
    title: "Debounce a function",
    language: "javascript",
    description: "Wait until calls stop coming in before running.",
    code: "const debounce = (fn, ms) => {\n  let t\n  return (...args) => {\n    clearTimeout(t)\n    t = setTimeout(() => fn(...args), ms)\n  }\n}",
  },
  {
    id: "2",
    title: "Clamp a number",
    language: "javascript",
    description: "Keep a value between a low and high bound.",
    code: "const clamp = (n, lo, hi) => Math.min(Math.max(n, lo), hi)",
  },
  {
    id: "3",
    title: "Unique values",
    language: "typescript",
    description: "Drop duplicates from an array.",
    code: "const uniq = <T,>(xs: T[]): T[] => [...new Set(xs)]",
  },
  {
    id: "4",
    title: "Group by key",
    language: "typescript",
    description: "Bucket a list into a record keyed by a field.",
    code: "const groupBy = <T,>(xs: T[], key: (x: T) => string) =>\n  xs.reduce<Record<string, T[]>>((acc, x) => {\n    ;(acc[key(x)] ??= []).push(x)\n    return acc\n  }, {})",
  },
  {
    id: "5",
    title: "Flatten a nested list",
    language: "python",
    description: "Turn a list of lists into one flat list.",
    code: "flat = [x for row in rows for x in row]",
  },
  {
    id: "6",
    title: "Read a file",
    language: "python",
    description: "Read a whole text file into a string.",
    code: "with open('notes.txt') as f:\n    text = f.read()",
  },
  {
    id: "7",
    title: "Center a box",
    language: "css",
    description: "Center children with grid in one line.",
    code: ".center {\n  display: grid;\n  place-items: center;\n}",
  },
  {
    id: "8",
    title: "Find what's on a port",
    language: "bash",
    description: "List the process listening on a port.",
    code: "lsof -nP -iTCP:3000 -sTCP:LISTEN",
  },
  {
    id: "9",
    title: "Random hex color",
    language: "javascript",
    description: "Make a random 6-digit hex color.",
    code: "const hex = () => '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0')",
  },
]
