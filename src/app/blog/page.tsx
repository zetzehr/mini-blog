import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import Form from "next/form";
import { getPosts, getVisitas } from "@/lib/posts";
import autor from "@/assets/autor.jpg";

export default function BlogPage(props: PageProps<"/blog">) {
  return (
    <main className="p-8">
      {/* ESTÁTICO: texto fijo, va al esqueleto */}
      <h1 className="text-3xl font-bold mb-6">Blog</h1>
      <Image
        src={autor}
        alt="Foto del autor"
        placeholder="blur"
        className="w-24 h-24 rounded-full"
      />
      <Form action="/blog" className="mb-6 flex gap-2">
        <input
          name="q"
          placeholder="Buscar posts..."
          className="border rounded px-2 py-1"
        />
        <button type="submit" className="border rounded px-3 py-1">
          Buscar
        </button>
      </Form>
      <Suspense
        fallback={
          <p className="mb-6 text-sm text-gray-400">Cargando visitas...</p>
        }
      >
        <Visitas />
      </Suspense>
      <Suspense
        fallback={<p className="text-sm text-gray-400">Cargando posts...</p>}
      >
        <ListaPosts searchParams={props.searchParams} />
      </Suspense>
    </main>
  );
}

async function Visitas() {
  const visitas = await getVisitas();
  return <p className="mb-6 text-sm">👀 {visitas} personas leyendo ahora</p>;
}

async function ListaPosts({
  searchParams,
}: {
  searchParams: PageProps<"/blog">["searchParams"];
}) {
  const { q } = await searchParams;
  const busqueda = Array.isArray(q) ? q[0] : q;

  const posts = await getPosts();
  const filtrados = busqueda
    ? posts.filter((post) =>
        post.title.toLowerCase().includes(busqueda.toLowerCase()),
      )
    : posts;
  return (
    <ul className="space-y-4">
      {filtrados.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className="text-xl underline">
            {post.title}
          </Link>
          <p className="text-sm text-gray-500">{post.date}</p>
        </li>
      ))}
    </ul>
  );
}
