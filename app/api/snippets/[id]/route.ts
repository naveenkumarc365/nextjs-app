import { snippets } from "../../../lib/snippets";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const snippet = snippets.find((snippet) => snippet.id === id);

    if (!snippet) {
        return new Response(JSON.stringify({ message: "Snippet not found" }), { status: 404 });
    }

    return Response.json(snippet, { status: 200 });
}