import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";

export type Comment = { name: string; text: string; date: string };

const COMMENTS_FILE = path.join(process.cwd(), "content/comments.json");

async function leerTodos(): Promise<Record<string, Comment[]>> {
  try {
    const texto = await fs.readFile(COMMENTS_FILE, "utf-8");
    return JSON.parse(texto);
  } catch {
    return {}; // si el archivo no existe, empezamos de cero
  }
}

// LEER: cacheado y con etiqueta, para poder invalidarlo
export async function getComments(slug: string): Promise<Comment[]> {
  "use cache";
  cacheLife("max");
  cacheTag(`comments-${slug}`);

  console.log("💬 Leyendo comments:", slug);
  const todos = await leerTodos();
  return todos[slug] ?? [];
}

// ESCRIBIR: añade un comentario a la lista del post
export async function addComment(slug: string, comment: Comment) {
  const todos = await leerTodos(); // 1. leer todo el JSON
  if (todos[slug] === undefined) todos[slug] = []; // 2. asegurar que el post tiene lista
  todos[slug].push(comment); // 3. añadir el comentario
  await fs.writeFile(COMMENTS_FILE, JSON.stringify(todos, null, 2)); // 4. guardar
}
