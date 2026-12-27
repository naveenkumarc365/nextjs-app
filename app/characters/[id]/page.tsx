import Image from "next/image";
import Link from "next/link";

const CHARACTERS_URL = process.env.RICK_MORTY_API_URL ?? "https://rickandmortyapi.com/api/character";


export default async function CharacterPage({ params, }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const res = await fetch(`${CHARACTERS_URL}/${id}`, { next: { revalidate: 3600 } });
    const character = await res.json();

    // console.log(character);

    return (
        <main>
            <article className="character">
                <Image
                    src={character.image}
                    alt={character.name}
                    width={300}
                    height={300}
                />
                <div>
                    <h1>{character.name}</h1>
                    <ul className="meta">
                        <li>
                            <strong>Status:</strong> {character.status}
                        </li>
                        <li>
                            <strong>Species:</strong> {character.species}
                        </li>
                        <li>
                            <strong>Gender:</strong> {character.gender}
                        </li>
                        <li>
                            <strong>Origin:</strong> {character.origin.name}
                        </li>
                    </ul>
                    <Link href="/characters" className="back">
                        Back to characters
                    </Link>
                </div>
            </article>
        </main>
    )
}