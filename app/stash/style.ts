/* The Stash look - Chapter 7's project theme: a tiny dev-snippets API you build
   with route handlers. A clean, cool "API reference" aesthetic. Provided and
   locked; you write the route handlers and the client search, and the markup
   uses the class names the lessons reference (wrap, hero, lead, endpoints,
   endpoint, method, get, post, path, snippets, snippet, snippet-head,
   snippet-title, lang, snippet-desc, code, search, search-input, results,
   result, empty). */
import styled, { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  :root {
    --bg: #f1f5f9; /* slate-100 */
    --panel: #ffffff;
    --ink: #0f172a; /* slate-900 */
  --muted: #64748b; /* slate-500 */
  --accent: #0891b2; /* cyan-600 */
  --accent-soft: #cffafe; /* cyan-100 */
  --post: #7c3aed; /* violet-600, for the POST badge */
  --post-soft: #ede9fe;
  --line: #e2e8f0; /* slate-200 */
  --code-bg: #0f172a;
  --code-ink: #e2e8f0;
  --sans: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --mono: ui-monospace, "SFMono-Regular", "Menlo", "Consolas", monospace;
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
  max-width: 880px;
  margin: 0 auto;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--line);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--mono);
  font-size: 1.2rem;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--ink);
  text-decoration: none;
}

.brand::before {
  content: "{ }";
  color: var(--accent);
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
  color: var(--accent);
}`

export const StashStyle = styled.div`
.wrap {
  max-width: 880px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
}

.hero {
  font-family: var(--mono);
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin: 0 0 0.5rem;
}

.lead {
  font-size: 1.05rem;
  color: var(--muted);
  margin: 0 0 2.5rem;
  max-width: 50ch;
}

h2 {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--muted);
  margin: 2.5rem 0 1rem;
}

/* Endpoint reference */
.endpoints {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.endpoint {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 0.75rem 1rem;
}

.method {
  font-family: var(--mono);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  background: var(--accent-soft);
  color: var(--accent);
}

.method.post {
  background: var(--post-soft);
  color: var(--post);
}

.path {
  font-family: var(--mono);
  font-size: 0.9rem;
  color: var(--ink);
}

.endpoint-desc {
  margin-left: auto;
  font-size: 0.85rem;
  color: var(--muted);
}

/* Snippet cards */
.snippets {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.snippet {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 1.1rem 1.25rem;
}

.snippet-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.snippet-title {
  font-size: 1rem;
  font-weight: 700;
  margin: 0;
}

.lang {
  font-family: var(--mono);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.15rem 0.45rem;
  border-radius: 999px;
  background: var(--bg);
  color: var(--muted);
  border: 1px solid var(--line);
}

.snippet-desc {
  margin: 0 0 0.75rem;
  font-size: 0.9rem;
  color: var(--muted);
}

.code {
  font-family: var(--mono);
  font-size: 0.82rem;
  line-height: 1.5;
  background: var(--code-bg);
  color: var(--code-ink);
  border-radius: 8px;
  padding: 0.9rem 1rem;
  margin: 0;
  overflow-x: auto;
  white-space: pre;
}

/* Client search (built in the final lesson) */
.search {
  margin-bottom: 1.5rem;
}

.search-input {
  width: 100%;
  font-family: var(--mono);
  font-size: 0.95rem;
  padding: 0.75rem 1rem;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--panel);
  color: var(--ink);
}

.search-input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
  border-color: transparent;
}

.results {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1rem;
}

.empty {
  color: var(--muted);
  font-size: 0.9rem;
  padding: 1rem 0;
}`
