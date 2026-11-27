"use client";

import { useState, useTransition } from "react";
import { likePost } from "@/lib/actions";

type Props = {
  slug: string;
  initialLikes: number;
};

export function LikeButton({ slug, initialLikes }: Props) {
  const [likes, setLikes] = useState(initialLikes);
  const [isPending, startTransition] = useTransition();

  function handleClick() {
    // Actualización optimista: sube el número ANTES de que responda el servidor
    setLikes((l) => l + 1);

    startTransition(async () => {
      const total = await likePost(slug); // ← llama al servidor
      setLikes(total); // ← corrige con el valor real
    });
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPending}
      className="mt-6 px-4 py-2 rounded bg-pink-500 text-white disabled:opacity-60"
    >
      ❤️ {likes}
    </button>
  );
}
