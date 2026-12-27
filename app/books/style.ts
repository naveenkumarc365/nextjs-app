/* The Folio look - Chapter 6's project theme: a small reading room whose books
   are fetched live from the Open Library. Provided and locked; you write the
   special files (loading, error, not-found) and the markup uses the class names
   the lessons reference (shelf, book, book-cover, author, book-detail,
   detail-cover, description, subjects, notice, skeleton, line, back). */

import styled, { createGlobalStyle } from "styled-components";


export const GlobalStyles = createGlobalStyle`
:root {
  --paper: #f4f2ea; /* green-tinted ivory */
  --panel: #fbfaf5;
  --ink: #1d2a23; /* deep green-black */
  --muted: #5f6b60;
  --green: #2f5d50;
  --green-dark: #244a40;
  --rust: #a8513a;
  --line: #dde0d4;
  --serif: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
  --sans: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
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
}

header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  max-width: 960px;
  margin: 0 auto;
  padding: 1.5rem;
  border-bottom: 1px solid var(--line);
}

.brand {
  font-family: var(--serif);
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--green-dark);
  text-decoration: none;
}

header nav {
  display: flex;
  gap: 1.25rem;
}

header nav a {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
  text-decoration: none;
  padding-bottom: 2px;
  border-bottom: 2px solid transparent;
}

header nav a:hover {
  color: var(--green);
  border-bottom-color: var(--green);
}

main {
  max-width: 960px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
}

h1 {
  font-family: var(--serif);
  font-size: 2.2rem;
  letter-spacing: -0.01em;
  margin: 0 0 0.75rem;
}

.lede {
  color: var(--muted);
  font-size: 1.1rem;
  max-width: 56ch;
}

main p a {
  color: var(--rust);
  font-weight: 600;
}`

export const BooksStyles = styled.div`
/* The shelf grid: one card per book. */
.shelf {
  list-style: none;
  margin: 2rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1.5rem;
}

.shelf .book {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}

.shelf .book:hover {
  border-color: var(--green);
}

.shelf .book a {
  color: inherit;
  text-decoration: none;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.book-cover {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  background: #e7e3d6;
  display: block;
}

.shelf .book h2 {
  font-family: var(--serif);
  font-size: 1rem;
  line-height: 1.3;
  margin: 0.9rem 0.9rem 0.25rem;
}

.shelf .book .author {
  margin: 0 0.9rem 1rem;
  font-size: 0.85rem;
  color: var(--muted);
}

/* Detail page: one book with its cover and blurb. */
.book-detail {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
  gap: 2rem;
  margin-top: 1rem;
  align-items: start;
}

@media (max-width: 640px) {
  .book-detail {
    grid-template-columns: 1fr;
  }
}

.detail-cover {
  width: 100%;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: var(--panel);
  aspect-ratio: 2 / 3;
  object-fit: cover;
}

.detail-cover.placeholder {
  background: #e7e3d6;
}

.book-detail h1 {
  margin-top: 0;
}

.description {
  color: var(--ink);
  max-width: 60ch;
}

.subjects {
  list-style: none;
  padding: 0;
  margin: 1.25rem 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.subjects li {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--green-dark);
  background: #e8efe9;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.3rem 0.7rem;
}

.back {
  display: inline-block;
  margin-top: 1.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--rust);
  text-decoration: none;
}

.back:hover {
  text-decoration: underline;
}

/* Shared box for the error and not-found special files. */
.notice {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 2.5rem;
  text-align: center;
  max-width: 32rem;
  margin: 1rem auto 0;
}

.notice p {
  color: var(--muted);
}

.notice button {
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: var(--green);
  border: none;
  border-radius: 8px;
  padding: 0.6rem 1.2rem;
  margin-top: 0.5rem;
  cursor: pointer;
}

.notice button:hover {
  background: var(--green-dark);
}

/* Loading skeletons: a soft shimmer for the loading.tsx special files. */
.skeleton {
  position: relative;
  overflow: hidden;
  background: #e7e3d6;
  border-color: transparent;
}

.skeleton::after {
  content: "";
  position: absolute;
  inset: 0;
  transform: translateX(-100%);
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.6),
    transparent
  );
  animation: shimmer 1.4s infinite;
}

.shelf .book.skeleton {
  aspect-ratio: 2 / 3;
  border-radius: 10px;
}

.line {
  height: 1rem;
  border-radius: 6px;
  margin-bottom: 0.75rem;
}

.line.wide {
  height: 1.8rem;
  width: 70%;
}

@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
`
