"use client"

import { useActionState } from "react"
import { createEntry } from "../hearth/action"

const initialState = { error: null }

// Wire this form to createEntry with useActionState:
//   1. Call useActionState(createEntry, initialState) for [state, formAction, pending].
//   2. Put formAction on the form: <form action={formAction}>.
//   3. Disable the button while pending, and show "Signing..." text.
//   4. Render state.error when it is set.

export function GuestbookForm() {
  const [state, formAction, pending] = useActionState(createEntry, initialState);
  
  return (
    <form className="compose" action={formAction}>
      <input className="compose-input" name="name" placeholder="Your name" />
      <textarea
        className="compose-text"
        name="message"
        placeholder="Leave a note..."
        rows={3}
      />
      <button className="sign-btn" type="submit" disabled={pending}>
        {pending ? "Signing" : "Sign the book"}
      </button>
      {state.error ? <p className="error">{state.error}</p> : null }
    </form>
  )
}
