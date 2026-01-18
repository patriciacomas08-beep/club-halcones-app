import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Role } from "@prisma/client";

export const SESSION_COOKIE = "halcones_session";

export async function getSessionUser() {
  const cookieStore = cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true }
  });

  if (!session || session.expiresAt < new Date()) return null;
  return session.user;
}

export async function requireUser() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login");
  }
  return user;
}

export function canEditPayments(role: Role) {
  return role === Role.ADMIN || role === Role.TESORERIA;
}

export function canManageUsers(role: Role) {
  return role === Role.ADMIN;
}

export function canManageAthletes(role: Role) {
  return role !== Role.ENTRENADOR;
}

export function formatRole(role: Role) {
  switch (role) {
    case Role.ADMIN:
      return "Administrador";
    case Role.TESORERIA:
      return "Tesorería";
    case Role.ENTRENADOR:
      return "Entrenador";
  }
}
