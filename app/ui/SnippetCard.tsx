import type { Snippet } from "../lib/snippets"

export default function SnippetCard({ snippet }: { snippet: Snippet }) {
  return (
    <li className="snippet">
      <div className="snippet-head">
        <h3 className="snippet-title">{snippet.title}</h3>
        <span className="lang">{snippet.language}</span>
      </div>
      <p className="snippet-desc">{snippet.description}</p>
      <pre className="code">{snippet.code}</pre>
    </li>
  )
}
