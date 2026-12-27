import Image from "next/image"
import Link from "next/link"
import CharacterFilter from "../ui/CharacterFilter"

const CHARACTERS_URL = process.env.RICK_MORTY_API_URL ?? "https://rickandmortyapi.com/api/character";

type Character = {
    id: number
    name: string
    status: string
    species: string
    image: string
}

export default async function CharactersPage() {
    // 1. Make this component `async` (add `async` before `function` above).
    // 2. Fetch CHARACTERS_URL on the server and read its JSON. The API replies
    //    with an object shaped like { info, results: [ ...characters ] }.
    // 3. Render `results` instead of the empty list below.
    const res = await fetch(CHARACTERS_URL, { next: { revalidate: 3600 } });
    const { results } = await res.json();

    const characters: Character[] = results;

    return <CharacterFilter characters={characters} />
}
