import { requireUser } from "@/lib/auth";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <div className="hidden w-64 lg:block">
        <Sidebar role={user.rol} />
      </div>
      <div className="flex flex-1 flex-col">
        <Topbar name={user.nombre} role={user.rol} />
        <main className="flex-1 space-y-6 p-6">{children}</main>
      </div>
    </div>
  );
}
