import { Post, posts } from "../../../lib/posts";

type BlogTagPageProps = {
    params: Promise<{ slug: string }>
}

export default async function BlogTagPage({ params }: BlogTagPageProps) {
    const { slug } = await params;
    const filteredPosts = posts.filter((post: Post) => post.tags.includes(slug));
    
    if (filteredPosts.length === 0) {
        return (
            <main>
                <h1>No posts found for tag: {slug}</h1>
            </main>
        );
    }

    return (
        <main>
            <h1>Posts for tag: {slug}</h1>
            <ul>
                {filteredPosts.map((post) => (
                    <li key={post.slug}>
                        <h2>{post.title}</h2>
                        <p>{post.excerpt}</p>
                    </li>
                ))}
            </ul>
        </main>
    );
}