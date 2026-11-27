import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { cacheLife } from "next/cache";
import { connection } from "next/server";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: string;
};

// Carpeta donde están los .md
const POSTS_DIR = path.join(process.cwd(), "content/posts");

// Lee un .md y lo convierte en un Post
async function leerPost(archivo: string): Promise<Post> {
  const texto = await fs.readFile(path.join(POSTS_DIR, archivo), "utf-8");
  const { data, content } = matter(texto);

  return {
    slug: archivo.replace(/\.md$/, ""),
    title: data.title,
    description: data.description ?? "",
    date: new Date(data.date).toISOString().slice(0, 10),
    content,
  };
}

// CACHEADO: todos los posts, del más nuevo al más viejo
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");

  console.log("📂 Leyendo carpeta de posts");
  const archivos = await fs.readdir(POSTS_DIR);
  const posts = await Promise.all(
    archivos.filter((a) => a.endsWith(".md")).map(leerPost)
  );

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

// CACHEADO: un post por slug
export async function getPost(slug: string): Promise<Post | undefined> {
  "use cache";
  cacheLife("hours");

  console.log("📄 Leyendo post:", slug);
  try {
    return await leerPost(`${slug}.md`);
  } catch {
    return undefined; // el archivo no existe
  }
}

// DINÁMICO: distinto en cada visita
export async function getVisitas(): Promise<number> {
  await connection();
  return Math.floor(Math.random() * 1000);
}