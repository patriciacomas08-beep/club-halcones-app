import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage({
  searchParams
}: {
  searchParams: { error?: string };
}) {
  const user = await getSessionUser();
  if (user) {
    redirect("/dashboard");
  }

  const hasUsers = (await prisma.user.count()) > 0;

  return (
    <main className="flex min-h-screen items-center justify-center bg-halcones-blue/5 p-6">
      <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow">
        <div className="mb-6 text-center">
          <p className="text-xs font-semibold uppercase text-halcones-yellow">Club Halcones</p>
          <h1 className="text-2xl font-bold text-halcones-blue">Ingreso al panel</h1>
          <p className="text-sm text-slate-500">Acceso seguro para administración interna</p>
        </div>
        {!hasUsers ? (
          <div className="mb-4 rounded border border-amber-200 bg-amber-50 p-3 text-sm text-amber-700">
            Ejecuta <strong>npx prisma db seed</strong> para crear usuarios de ejemplo.
          </div>
        ) : null}
        {searchParams.error ? (
          <div className="mb-4 rounded border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">
            {searchParams.error}
          </div>
        ) : null}
        <form className="space-y-4" action="/api/auth/login" method="post">
          <div>
            <label className="label" htmlFor="email">
              Email
            </label>
            <input className="input" id="email" name="email" type="email" required />
          </div>
          <div>
            <label className="label" htmlFor="password">
              Contraseña
            </label>
            <input className="input" id="password" name="password" type="password" required />
          </div>
          <button className="btn-primary w-full" type="submit">
            Ingresar
          </button>
        </form>
        <div className="mt-6 text-xs text-slate-500">
          <p>Credenciales de ejemplo (seed):</p>
          <ul className="mt-2 space-y-1">
            <li>Admin: admin@halcones.local / Admin123!</li>
            <li>Tesorería: tesoreria@halcones.local / Tesoreria123!</li>
            <li>Entrenador: entrenador@halcones.local / Entrenador123!</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
