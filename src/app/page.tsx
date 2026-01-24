import Link from "next/link";

const cards = [
  {
    title: "Admin / Directiva",
    description:
      "Aprobaciones, cargos, pagos, reportes, comunicados y configuración.",
    href: "/dashboard/admin",
  },
  {
    title: "Entrenador / Instructor",
    description: "Grupos, asistencia y comunicados.",
    href: "/dashboard/coach",
  },
  {
    title: "Madre/Padre/Tutor",
    description: "Inscripción, pagos, atletas y comunicados.",
    href: "/dashboard/guardian",
  },
];

export default function HomePage() {
  return (
    <main className="space-y-10">
      <section className="rounded-3xl bg-navy px-8 py-10 text-white shadow-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-200">
          MVP listo para crecer
        </p>
        <h1 className="mt-4 text-3xl font-semibold md:text-4xl">
          Club Deportivo y Cultural Halcones
        </h1>
        <p className="mt-3 max-w-2xl text-base text-slate-200">
          Centraliza inscripción/reinscripción, pagos, asistencia y comunicados en
          un solo panel seguro con Supabase.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/login"
            className="rounded-full bg-sunset px-5 py-2 text-sm font-semibold text-navy"
          >
            Ir a Login
          </Link>
          <Link
            href="/dashboard"
            className="rounded-full border border-white/30 px-5 py-2 text-sm"
          >
            Ver panel demo
          </Link>
        </div>
      </section>
      <section className="grid gap-6 md:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">
              {card.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{card.description}</p>
            <Link
              href={card.href}
              className="mt-4 inline-flex text-sm font-semibold text-halcon"
            >
              Abrir panel →
            </Link>
          </div>
        ))}
      </section>
    </main>
  );
}
