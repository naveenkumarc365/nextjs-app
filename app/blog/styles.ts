/* Inkwell look - Chapter 3's project theme: an editorial blog. Provided and
   locked; you write plain markup (main, headings, lists, article, links) and it
   styles itself through element and contextual selectors. Each chapter ships
   its own stylesheet. */
import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root {
    --paper: #faf6ef;
    --ink: #1a1714;
    --muted: #6b6258;
  --crimson: #b3122b;
  --crimson-dark: #8c0e21;
  --rule: #e6ddcd;
  --serif: Georgia, "Iowan Old Style", "Times New Roman", serif;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: var(--serif);
  background: var(--paper);
  color: var(--ink);
  line-height: 1.7;
  -webkit-font-smoothing: antialiased;
}

/* Site header from the root layout: brand on the left, nav on the right. */
header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1.5rem;
  max-width: 760px;
  margin: 0 auto;
  padding: 1.75rem 1.5rem 1.25rem;
  border-bottom: 1px solid var(--rule);
}

/* The brand is the header's direct link; nav links sit inside <nav>. */
header > a {
  font-size: 1.5rem;
  font-weight: 700;
  font-style: italic;
  letter-spacing: -0.01em;
  color: var(--ink);
  text-decoration: none;
}

header nav {
  display: flex;
  gap: 1.25rem;
}

header nav a {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
  text-decoration: none;
}

header nav a:hover {
  color: var(--crimson);
}`

export const BlogStyle = styled.div`
main {
  max-width: 680px;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;
}

main h1 {
  font-size: 2.4rem;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 0 0 1rem;
}

main > p {
  font-size: 1.1rem;
  color: var(--muted);
}

main p a,
main article a {
  color: var(--crimson);
  text-decoration: none;
  border-bottom: 1px solid rgba(179, 18, 43, 0.3);
}

main p a:hover,
main article a:hover {
  color: var(--crimson-dark);
  border-bottom-color: var(--crimson);
}

/* The blog index and tag pages render the post list as a <ul> of <li> items. */
main ul {
  list-style: none;
  margin: 2.5rem 0 0;
  padding: 0;
}

main li {
  padding: 1.75rem 0;
  border-top: 1px solid var(--rule);
}

main li h2 {
  font-size: 1.5rem;
  line-height: 1.2;
  margin: 0 0 0.4rem;
}

main li h2 a {
  color: var(--ink);
  text-decoration: none;
}

main li h2 a:hover {
  color: var(--crimson);
}

main li p {
  margin: 0;
  color: var(--muted);
}

/* A single post renders inside <article>. */
main article h1 {
  margin-bottom: 0.75rem;
}

main article > p {
  font-size: 1.15rem;
}

/* Tag links on a post sit in a <nav> below the body. */
main article nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 2.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--rule);
}

main article nav a {
  font-family: system-ui, -apple-system, sans-serif;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--crimson);
  text-decoration: none;
  padding: 0.25rem 0.7rem;
  border: 1px solid var(--rule);
  border-radius: 999px;
}

main article nav a:hover {
  background: var(--crimson);
  color: var(--paper);
  border-color: var(--crimson);
}`