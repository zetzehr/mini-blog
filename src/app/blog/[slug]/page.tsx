import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import { getPost, getPosts, getVisitas } from "@/lib/posts";
import { getLikes } from "@/lib/likes";
import { LikeButton } from "@/components/LikeButton";
import { getComments } from "@/lib/comments";
import { CommentForm } from "@/components/CommentForm";
import { sharedOpenGraph } from "@/app/shared-metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post no encontrado" };

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      ...sharedOpenGraph,
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (slug === "roto" && (await getVisitas()) < 500)
    throw new Error("Fallo temporal");
  if (!post) notFound();
  const likes = await getLikes(slug);
  const comments = await getComments(slug);
  return (
    <main className="p-8 max-w-2xl">
      <Link href="/blog" className="underline">
        ← Volver
      </Link>
      <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
      <p className="text-sm text-gray-500">{post.date}</p>
      <Image
        src={`https://picsum.photos/seed/${slug}/1200/600`}
        alt={"prueba de imagen"}
        preload
        width={1200}
        height={600}
        className="mt-4 rounded w-full h-auto"
        sizes="(max-width: 768px) 100vw, 672px"
      />

      <article className="prose mt-6">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </article>

      <LikeButton slug={slug} initialLikes={likes} />
      {comments.length === 0 ? (
        <h5>No hay comentarios</h5>
      ) : (
        comments.map((data) => (
          <div key={data.name + data.date}>
            <p>{data.name}</p>
            <p>{data.text}</p>
            <p>{data.date}</p>
          </div>
        ))
      )}
      <CommentForm slug={slug} />
    </main>
  );
}
