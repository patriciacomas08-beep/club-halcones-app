import { formatRole } from "@/lib/auth";
import { Role } from "@prisma/client";

export function Topbar({ name, role }: { name: string; role: Role }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Panel administrativo</h2>
        <p className="text-sm text-slate-500">Control de atletas, pagos y uniformes</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-semibold text-slate-800">{name}</p>
        <p className="text-xs text-slate-500">{formatRole(role)}</p>
      </div>
    </div>
  );
}
