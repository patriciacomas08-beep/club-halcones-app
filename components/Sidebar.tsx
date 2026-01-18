import Link from "next/link";
import { Role } from "@prisma/client";
import { canManageUsers } from "@/lib/auth";

const navItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/athletes", label: "Atletas" },
  { href: "/payments", label: "Pagos" },
  { href: "/uniforms", label: "Uniformes" }
];

export function Sidebar({ role }: { role: Role }) {
  return (
    <aside className="flex h-full flex-col gap-6 border-r border-slate-200 bg-white p-6">
      <div>
        <p className="text-xs font-semibold uppercase text-halcones-yellow">Club Deportivo y Cultural</p>
        <h1 className="text-lg font-bold text-halcones-blue">Halcones</h1>
      </div>
      <nav className="flex flex-1 flex-col gap-2 text-sm">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded px-3 py-2 font-medium text-slate-700 hover:bg-halcones-blue/10"
          >
            {item.label}
          </Link>
        ))}
        {canManageUsers(role) ? (
          <Link
            href="/users"
            className="rounded px-3 py-2 font-medium text-slate-700 hover:bg-halcones-blue/10"
          >
            Usuarios
          </Link>
        ) : null}
      </nav>
      <form action="/api/auth/logout" method="post">
        <button className="btn-secondary w-full" type="submit">
          Cerrar sesión
        </button>
      </form>
    </aside>
  );
}
