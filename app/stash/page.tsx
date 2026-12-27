import SnippetSearch from "../ui/SnippetSearch"

// The final home page: an intro, the endpoint reference, and a live search that
// runs against the API you build in this chapter.
export default function Home() {
  return (
    <>
      <h1 className="hero">Stash</h1>
      <p className="lead">
        A tiny API for the code snippets you keep reaching for. In this chapter
        you build the endpoints below with route handlers, then search them from
        the browser.
      </p>

      <h2>Endpoints</h2>
      <ul className="endpoints">
        <li className="endpoint">
          <span className="method">GET</span>
          <span className="path">/api/snippets</span>
          <span className="endpoint-desc">every snippet</span>
        </li>
        <li className="endpoint">
          <span className="method">GET</span>
          <span className="path">/api/snippets/[id]</span>
          <span className="endpoint-desc">one snippet</span>
        </li>
        <li className="endpoint">
          <span className="method post">POST</span>
          <span className="path">/api/snippets</span>
          <span className="endpoint-desc">add a snippet</span>
        </li>
      </ul>

      <h2>Search</h2>
      <SnippetSearch />
    </>
  )
}
