"use server"

import { revalidatePath } from "next/cache"
import { addEntry, removeEntry } from "../lib/guestbook"

// Wired through useActionState, the action is called with the previous state
// first, then the FormData. It returns the next state - an error message when
// the note is empty, or a cleared error once it saves.
export async function createEntry(
  prevState: { error: string | null },
  formData: FormData,
) {
  const name = String(formData.get("name") || "").trim()
  const message = String(formData.get("message") || "").trim()
  if (!message) {
    return { error: "Add a note before you sign." }
  }
  await new Promise((resolve) => setTimeout(resolve, 2000));
  addEntry({ name: name || "Anonymous", message })
  revalidatePath("/hearth")
  return { error: null }
}

export async function deleteEntry(
  formData: FormData,
) {
  const id = String(formData.get("id") || "").trim()
  await new Promise((resolve) => setTimeout(resolve, 2000));
  removeEntry(id);
  revalidatePath("/hearth")
}
