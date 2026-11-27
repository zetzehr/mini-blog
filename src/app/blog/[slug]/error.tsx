"use client";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <>
      <h4>Algo ha fallado</h4>
      {error instanceof Error && "digest" in error && (
        <p>Código: {String(error.digest)}</p>
      )}
      <button onClick={retry}>Reintentar</button>
    </>
  );
}
