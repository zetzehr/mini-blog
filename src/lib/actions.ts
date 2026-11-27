"use server";

import { updateTag } from "next/cache";
import { addLike } from "./likes";
import { getPost } from "./posts";
import { addComment } from "./comments";

export async function likePost(slug: string): Promise<number> {
  // 1. Validar: es un endpoint público, no te fíes de lo que llega
  const post = await getPost(slug);
  if (!post) throw new Error("El post no existe");

  // 2. Guardar
  const total = await addLike(slug);

  // 3. Invalidar la caché de los likes de ESTE post
  updateTag(`likes-${slug}`);

  return total;
}

export type CommentState = { error?: string; ok?: boolean };

export async function createComment(
  slug: string,
  prevState: CommentState,
  formData: FormData,
): Promise<CommentState> {
  let name = formData.get("name");
  let text = formData.get("text");

  if (typeof name !== "string" || typeof text !== "string") {
    return { error: "Los datos del formulario no son válidos" };
  }

  name = name.trim();
  text = text.trim();

  if (!name || !text) {
    return { error: "El nombre y el comentario son obligatorios" };
  }

  const post = await getPost(slug);
  if (!post) return { error: "El post no existe" };

  await addComment(slug, {
    name,
    text,
    date: new Date().toISOString(),
  });
  updateTag(`comments-${slug}`);
  return { ok: true };
}
