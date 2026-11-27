import fs from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";

const LIKES_FILE = path.join(process.cwd(), "content/likes.json");

async function leerTodos(): Promise<Record<string, number>> {
  try {
    const texto = await fs.readFile(LIKES_FILE, "utf-8");
    return JSON.parse(texto);
  } catch {
    return {}; // si el archivo no existe, empezamos de cero
  }
}

// LEER: cacheado y con etiqueta, para poder invalidarlo
export async function getLikes(slug: string): Promise<number> {
  "use cache";
  cacheLife("max");
  cacheTag(`likes-${slug}`);

  console.log("❤️ Leyendo likes:", slug);
  const todos = await leerTodos();
  return todos[slug] ?? 0;
}

// ESCRIBIR: suma un like y devuelve el total
export async function addLike(slug: string): Promise<number> {
  const todos = await leerTodos();
  todos[slug] = (todos[slug] ?? 0) + 1;
  await fs.writeFile(LIKES_FILE, JSON.stringify(todos, null, 2));
  return todos[slug];
}