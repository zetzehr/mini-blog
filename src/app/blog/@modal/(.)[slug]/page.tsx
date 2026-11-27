import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { getPost, getPosts } from "@/lib/posts";
import { CerrarModal } from "@/components/CerrarModal";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function PostModal(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white text-black rounded p-6 max-w-lg max-h-[80vh] overflow-auto">
        <CerrarModal />
        <h2 className="text-2xl font-bold mb-4">{post.title}</h2>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  );
}
