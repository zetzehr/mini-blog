import Link from "next/link";

export default function PostNotFound() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Este post no existe</h1>
      <p className="mt-2 text-gray-500">
        Puede que lo hayan borrado o que la URL esté mal.
      </p>
      <Link href="/blog" className="underline mt-4 inline-block">
        ← Volver al blog
      </Link>
    </main>
  );
}
