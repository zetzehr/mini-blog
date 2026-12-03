import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

export type Comment = { name: string; text: string; date: string };

const comments = db.collection<Comment & { slug: string }>("comments");

// LEER: cacheado y con etiqueta, para poder invalidarlo
export async function getComments(slug: string): Promise<Comment[]> {
  "use cache";
  cacheLife("max");
  cacheTag(`comments-${slug}`);

  console.log("💬 Leyendo comments:", slug);
  const docs = await comments.find({ slug }).sort({ date: 1 }).toArray();
  return docs.map(({ name, text, date }) => ({ name, text, date }));
}

// ESCRIBIR: añade un comentario a la lista del post
export async function addComment(slug: string, comment: Comment) {
  await comments.insertOne({ slug, ...comment });
}
