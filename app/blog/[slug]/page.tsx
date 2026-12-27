import { posts, Post } from "../../lib/posts"

type BlogPostPageProps = {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const post = posts.find((post: Post) => post.slug === slug);

    if(!post) {
        return {
            title: "Post not found",
            description: "The requested blog post could not be found."
        }
    }

    return {
        title: post.title,
        description: post.excerpt
    } 
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const post = posts.find((post: Post) => post.slug === slug);

    if(!post) {
        return (
            <main>
                <h1>Post not found</h1>
            </main>
        )
    }

    return (
        <main>
            <article>
                <h1>{post?.title}</h1>
                <p>{post?.body}</p>
            </article>
        </main>
    )
}