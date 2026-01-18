import { prisma } from "@/lib/prisma";
import { requireUser, canManageUsers } from "@/lib/auth";

export default async function UsersPage() {
  const user = await requireUser();
  const canView = canManageUsers(user.rol);

  if (!canView) {
    return (
      <div className="rounded border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
        Solo el rol ADMIN puede acceder a la gestión de usuarios.
      </div>
    );
  }

  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Usuarios</h2>
        <p className="text-sm text-slate-500">Control de accesos por rol</p>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-200 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-2 py-2">Nombre</th>
              <th className="px-2 py-2">Email</th>
              <th className="px-2 py-2">Rol</th>
            </tr>
          </thead>
          <tbody>
            {users.map((userItem) => (
              <tr key={userItem.id} className="border-b border-slate-100">
                <td className="px-2 py-3 font-medium text-slate-800">{userItem.nombre}</td>
                <td className="px-2 py-3">{userItem.email}</td>
                <td className="px-2 py-3">{userItem.rol.toLowerCase()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
