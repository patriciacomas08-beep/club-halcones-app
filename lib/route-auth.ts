import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE } from "@/lib/auth";
import { Role } from "@prisma/client";

export async function getApiUser() {
  const token = cookies().get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await prisma.session.findUnique({
    where: { token },
    include: { user: true }
  });
  if (!session || session.expiresAt < new Date()) return null;
  return session.user;
}

export function requireRole(user: { rol: Role } | null, roles: Role[]) {
  if (!user) return false;
  return roles.includes(user.rol);
}
