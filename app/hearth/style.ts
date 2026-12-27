/* The Hearth look - Chapter 8's project theme: a little guestbook you sign with
   a Server Action. A warm, friendly "leave a note" aesthetic. Provided and
   locked; you write the Server Actions and the form, and the markup uses the
   class names the lessons reference (wrap, hero, lead, compose, compose-input,
   compose-text, sign-btn, error, entries, entry, entry-head, entry-name,
   entry-msg, delete-form, delete-btn, empty). */
import styled from "styled-components";
import { createGlobalStyle } from "styled-components"


export const GlobalStyles = createGlobalStyle`
:root {
  --paper: #f7f0e6; /* warm cream */
  --card: #fffdf9;
  --ink: #342c22; /* warm near-black */
  --muted: #8f8170; /* warm taupe */
  --accent: #c0562f; /* terracotta */
  --accent-ink: #a8461f;
  --accent-soft: #f4e2d6;
  --line: #ebdfce;
  --serif: Georgia, "Iowan Old Style", "Times New Roman", serif;
  --sans: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: var(--sans);
  background: var(--paper);
  color: var(--ink);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}`

export const HearthStyles = styled.div`
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  max-width: 720px;
  margin: 0 auto;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--line);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--serif);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--ink);
  text-decoration: none;
}

.brand::before {
  content: "\\2665";
  color: var(--accent);
  font-size: 1rem;
}

header nav a {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
  text-decoration: none;
}

header nav a:hover {
  color: var(--accent);
}

.wrap {
  max-width: 720px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
}

.hero {
  font-family: var(--serif);
  font-size: 2.1rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  margin: 0 0 0.4rem;
}

.lead {
  font-size: 1.05rem;
  color: var(--muted);
  margin: 0 0 2rem;
  max-width: 46ch;
}

/* The compose form */
.compose {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 1.25rem;
  margin-bottom: 2.5rem;
  box-shadow: 0 1px 0 rgba(52, 44, 34, 0.03);
}

.compose-input,
.compose-text {
  width: 100%;
  font-family: var(--sans);
  font-size: 0.98rem;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 9px;
  padding: 0.7rem 0.85rem;
  resize: vertical;
}

.compose-input::placeholder,
.compose-text::placeholder {
  color: #b6a995;
}

.compose-input:focus,
.compose-text:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
  border-color: transparent;
}

.sign-btn {
  align-self: flex-start;
  font-family: var(--sans);
  font-size: 0.92rem;
  font-weight: 600;
  color: #fff;
  background: var(--accent);
  border: none;
  border-radius: 9px;
  padding: 0.6rem 1.2rem;
  cursor: pointer;
}

.sign-btn:hover {
  background: var(--accent-ink);
}

.sign-btn:disabled {
  opacity: 0.6;
  cursor: progress;
}

.error {
  margin: 0;
  font-size: 0.88rem;
  color: var(--accent-ink);
  background: var(--accent-soft);
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
}

/* The signed notes */
.entries {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.entry {
  background: var(--card);
  border: 1px solid var(--line);
  border-left: 3px solid var(--accent);
  border-radius: 12px;
  padding: 1rem 1.15rem;
}

.entry-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.35rem;
}

.entry-name {
  font-family: var(--serif);
  font-size: 1.02rem;
  font-weight: 700;
  margin: 0;
}

.entry-msg {
  margin: 0;
  color: var(--ink);
}

.delete-form {
  margin: 0;
  line-height: 1;
}

.delete-btn {
  font-size: 1.1rem;
  line-height: 1;
  color: var(--muted);
  background: none;
  border: none;
  border-radius: 6px;
  padding: 0.1rem 0.4rem;
  cursor: pointer;
}

.delete-btn:hover {
  color: var(--accent);
  background: var(--accent-soft);
}

.empty {
  color: var(--muted);
  font-size: 0.95rem;
  padding: 1rem 0;
}`
