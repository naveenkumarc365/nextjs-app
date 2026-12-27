"use client"

import { useState, useEffect } from "react"
import type { Snippet } from "../lib/snippets"
import SnippetCard from "./SnippetCard"

export default function SnippetSearch() {
    const [query, setQuery] = useState("")
    const [results, setResults] = useState<Snippet[]>([])

    // 1. Import useEffect from "react" (add it to the import above).
    // 2. Add a useEffect that re-runs whenever `query` changes. Inside it, fetch
    //    `/api/snippets?q=${encodeURIComponent(query)}`, await/parse the JSON,
    //    and store the array with setResults. On first render `query` is "", so
    //    the fetch returns every snippet.

    useEffect(() => {
        try {
            fetch(`/api/snippets?q=${encodeURIComponent(query)}`)
                .then(res => res.json())
                .then(results => {
                    console.log(results)
                    if (results.message === "No snippets found") {
                        setResults([])
                    } else {
                        setResults(results)
                    }
                })
        } catch (error) {
            console.error("Error fetching snippets:", error)
        }
    }, [query])

    return (
        <div>
            <div className="search">
                <input
                    className="search-input"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search snippets..."
                />
            </div>
            {results.length === 0 ? (
                <p className="empty">No snippets match that search.</p>
            ) : (
                <ul className="results">
                    {results.map((snippet) => (
                        <SnippetCard key={snippet.id} snippet={snippet} />
                    ))}
                </ul>
            )}
        </div>
    )
}
