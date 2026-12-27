// Hearth's guestbook lives in memory for your session. Sign it and your note
// shows up right away; restart the sandbox and the book starts fresh. A real app
// would swap this module for a database - the Server Action code around it would
// not change at all.

export type Entry = {
  id: string
  name: string
  message: string
  createdAt: number
}

let entries: Entry[] = [
  { id: "e1", name: "Ada", message: "First one in the book. Hello, everyone!", createdAt: 1 },
  { id: "e2", name: "Grace", message: "Such a cozy little corner of the web.", createdAt: 2 },
]
let counter = entries.length

// Newest first.
export function getEntries(): Entry[] {
  return [...entries].sort((a, b) => b.createdAt - a.createdAt)
}

export function addEntry({ name, message }: { name: string; message: string }): Entry {
  counter += 1
  const entry: Entry = { id: `e${counter}`, name, message, createdAt: counter }
  entries.push(entry)
  return entry
}

export function removeEntry(id: string): void {
  entries = entries.filter((entry) => entry.id !== id)
}
