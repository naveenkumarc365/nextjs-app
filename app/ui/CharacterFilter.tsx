"use client"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

const STATUSES = ["All", "Alive", "Dead", "unknown"]

type Character = {
    id: number
    name: string
    status: string
    species: string
    image: string
}

export default function CharacterFilter({
    characters,
}: {
    characters: Character[]
}) {
    // 1. Add the "use client" directive as the very first line of this file.
    // 2. Track the chosen status in state with useState (start it at "All").
    // 3. In .filters, render a <button> for each name in STATUSES. Each button
    //    calls setStatus(name) on click and gets className="active" when it is
    //    the chosen one.
    // 4. Show all characters when "All" is chosen, otherwise only those whose
    //    status matches. Map the filtered list below, not `characters`.
    const [status, setStatus] = useState("All");

    const filteredCharacters = characters.filter((character) => status === "All" || character.status === status);

    // console.log(filteredCharacters);

    return (
        <>
            <div className="filters">{
                /* 3. one button per status */
                STATUSES.map(option =>
                    <button
                        onClick={() => setStatus(option)}
                        aria-pressed={status === option}
                        className={status === option ? "active" : undefined}
                    >
                        {option}
                    </button>
                )
            }
            </div>
            <ul className="characters">
                {filteredCharacters.map((character) => (
                    <li key={character.id} className="card">
                        <Link href={`/characters/${character.id}`}>
                            <Image
                                src={character.image}
                                alt={character.name}
                                width={300}
                                height={300}
                            />
                            <h2>{character.name}</h2>
                            <p className="species">{character.species}</p>
                        </Link>
                    </li>
                ))}
            </ul>
        </>
    )
}
