export default function LoginPage() {
  return (
    <section className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-semibold text-slate-900">
        Inicia sesión
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Autenticación con Supabase Auth (email + contraseña). Este MVP incluye
        la UI base y guía de integración en README.
      </p>
      <form className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-slate-700">
          Email
          <input
            type="email"
            placeholder="tutor@club.com"
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Contraseña
          <input
            type="password"
            placeholder="********"
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2"
          />
        </label>
        <button
          type="button"
          className="w-full rounded-xl bg-halcon px-4 py-2 text-sm font-semibold text-white"
        >
          Continuar
        </button>
      </form>
      <p className="mt-4 text-xs text-slate-500">
        ¿No tienes cuenta? Solicita acceso a la directiva.
      </p>
    </section>
  );
}
