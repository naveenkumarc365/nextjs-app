import type { ReactNode } from "react"
import { CharacterStyles, GlobalStyles } from "./styles"


export default function CharacterLayout({ children }: { children: ReactNode }) {
  return (
    <CharacterStyles as="main">
        <GlobalStyles />
        <h1>Characters</h1>
        <p className="lede">A roster pulled live from the Rick and Morty API.</p>
        {children}
    </CharacterStyles>
  )
}
