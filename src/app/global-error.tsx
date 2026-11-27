"use client";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <>
      <html lang="es">
        <body>
          <h4>Algo ha fallado</h4>
          {error instanceof Error && "digest" in error && (
            <p>Código: {String(error.digest)}</p>
          )}
          <button onClick={retry}>Reintentar</button>
        </body>
      </html>
    </>
  );
}
