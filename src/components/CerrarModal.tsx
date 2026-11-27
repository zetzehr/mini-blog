"use client";

import { useRouter } from "next/navigation";

export function CerrarModal() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="bg-red-500 text-white px-4 py-2 rounded"
    >
      Cerrar
    </button>
  );
}
