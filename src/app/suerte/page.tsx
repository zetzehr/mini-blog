import { Suspense } from "react";
import { connection } from "next/server";

async function getNumero() {
  await connection();
  return Math.floor(Math.random() * 100);
}

export default function SuertePage() {
  return (
    <Suspense fallback={<p className="p-8">Calculando...</p>}>
      <Numero />
    </Suspense>
  );
}

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function Numero() {
  const cookieStore = await cookies();
  if (!cookieStore.has("vip")) redirect("/blog");
  const numero = await getNumero();

  return <p className="p-8 text-2xl">Tu número: {numero}</p>;
}
