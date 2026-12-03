import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";

const likes = db.collection<{ slug: string; total: number }>("likes");

// LEER: cacheado y con etiqueta, para poder invalidarlo
export async function getLikes(slug: string): Promise<number> {
  "use cache";
  cacheLife("max");
  cacheTag(`likes-${slug}`);

  console.log("❤️ Leyendo likes:", slug);
  const doc = await likes.findOne({ slug });
  return doc?.total ?? 0;
}

// ESCRIBIR: suma un like y devuelve el total
export async function addLike(slug: string): Promise<number> {
  const doc = await likes.findOneAndUpdate(
    { slug }, // 1. busca el post
    { $inc: { total: 1 } }, // 2. súmale 1
    { upsert: true, returnDocument: "after" }, // 3. opciones
  );
  return doc?.total ?? 0;
}
