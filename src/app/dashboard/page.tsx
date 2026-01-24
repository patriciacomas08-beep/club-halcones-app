import Link from "next/link";

const roles = [
  {
    title: "Panel Admin",
    href: "/dashboard/admin",
  },
  {
    title: "Panel Entrenador",
    href: "/dashboard/coach",
  },
  {
    title: "Panel Tutor",
    href: "/dashboard/guardian",
  },
];

export default function DashboardHome() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Paneles por rol</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {roles.map((role) => (
          <Link
            key={role.title}
            href={role.href}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-halcon"
          >
            <h2 className="text-lg font-semibold text-slate-900">
              {role.title}
            </h2>
            <p className="mt-2 text-sm text-slate-500">Ver módulos</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
