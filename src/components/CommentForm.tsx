"use client";

import { useActionState } from "react";
import { createComment, type CommentState } from "@/lib/actions";

const initialState: CommentState = {};

export function CommentForm({ slug }: { slug: string }) {
  const [state, formAction, pending] = useActionState(
    createComment.bind(null, slug),
    initialState,
  );
  return (
    <form action={formAction}>
      <input required name="name" />
      <textarea required name="text" />
      {state.error && (
        <p aria-live="polite" className="text-red-500">
          {state.error}
        </p>
      )}
      {state.ok && (
        <p aria-live="polite" className="text-green-500">
          Comentario añadido con éxito
        </p>
      )}
      <button disabled={pending} type="submit">
        {pending ? "Enviando..." : "Comentar"}
      </button>
    </form>
  );
}
