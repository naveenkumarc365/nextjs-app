import { snippets } from "../../lib/snippets";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.toLowerCase();
    const filteredSnippets = query ? snippets.filter((snippet) => snippet.title.toLocaleLowerCase().includes(query)) : snippets;

    if (!filteredSnippets.length) {
        return new Response(JSON.stringify({ message: "No snippets found" }), { status: 404 });
    }
    return Response.json(filteredSnippets, { status: 200 });
}

export async function POST(request: Request) {
    const body = await request.json();

    if (!body.title) {
        throw new Response(JSON.stringify({ message: "Title is required" }), { status: 400 });
    }

    const newSnippet = { id: crypto.randomUUID(), ...body };
    snippets.push(newSnippet);

    return Response.json(newSnippet, { status: 201 });
}