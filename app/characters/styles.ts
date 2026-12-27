/* Rickipedia look - Chapter 5's project theme: a small character guide for the
   Rick and Morty universe. Provided and locked; you write the markup and the
   class names the lessons use (featured, portrait, meta) style themselves. */
import styled from "styled-components";
import { createGlobalStyle } from "styled-components"

export const GlobalStyles = createGlobalStyle`
/* Rickipedia look - Chapter 5's project theme: a small character guide for the
   Rick and Morty universe. Provided and locked; you write the markup and the
   class names the lessons use (characters, card, species) style themselves. */

:root {
  --bg: #0f1117;
  --panel: #171a23;
  --ink: #e6e9ef;
  --muted: #9aa3b2;
  --portal: #97ce4c;
  --line: #262b38;
  --sans: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: var(--sans);
  background: var(--bg);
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
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: 0.01em;
  color: var(--portal);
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
}

header nav a:hover {
  color: var(--portal);
}

main {
  max-width: 960px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
}

h1 {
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
  color: var(--portal);
  font-weight: 600;
}
`


export const CharacterStyles = styled.div`
/* Status filter: a row of pill buttons above the list. */
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.filters button {
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--muted);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.4rem 0.9rem;
  cursor: pointer;
}

.filters button:hover {
  border-color: var(--portal);
  color: var(--ink);
}

.filters button.active {
  background: var(--portal);
  border-color: var(--portal);
  color: #0f1117;
}
/* The character grid: one card per character. */
.characters {
  list-style: none;
  margin: 2rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
}

.characters .card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}

.characters .card:hover {
  border-color: var(--portal);
}

/* Cards become links in the list-to-detail lesson; keep them looking like cards. */
.characters .card a {
  color: inherit;
  text-decoration: none;
  display: block;
}

.characters .card img {
  width: 100%;
  height: auto;
  display: block;
}

.characters .card h2 {
  font-size: 1.05rem;
  line-height: 1.3;
  margin: 0.9rem 0.9rem 0.25rem;
}

.characters .card .species {
  margin: 0 0.9rem 1rem;
  font-size: 0.85rem;
  color: var(--muted);
}

/* Detail page: one character with portrait and facts. */
.character {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 2rem;
  margin-top: 1rem;
}

@media (max-width: 640px) {
  .character {
    grid-template-columns: 1fr;
  }
}

.character img {
  width: 100%;
  height: auto;
  border-radius: 10px;
  border: 1px solid var(--line);
  display: block;
}

.character h1 {
  margin-top: 0;
}

.character .meta {
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
  color: var(--muted);
}

.character .meta li {
  margin-bottom: 0.4rem;
}

.character .meta strong {
  color: var(--ink);
  font-weight: 600;
}

.back {
  display: inline-block;
  margin-top: 1.5rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--portal);
  text-decoration: none;
}

.back:hover {
  text-decoration: underline;
}

`
