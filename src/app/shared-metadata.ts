import type { Metadata } from "next";

// Campos de Open Graph comunes a todo el sitio.
// Next combina layout y página solo en el primer nivel: si una página define
// `openGraph`, sustituye al del layout. Por eso hacemos spread de esto en ambos.
export const sharedOpenGraph = {
  siteName: "Mini Blog",
  locale: "es_ES",
} satisfies Metadata["openGraph"];
