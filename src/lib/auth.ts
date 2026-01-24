import type { NextRequest } from "next/server";

export type UserRole = "ADMIN" | "COACH" | "GUARDIAN";

export const rolePaths: Record<UserRole, string[]> = {
  ADMIN: ["/dashboard/admin"],
  COACH: ["/dashboard/coach"],
  GUARDIAN: ["/dashboard/guardian"],
};

export function getRoleFromRequest(request: NextRequest): UserRole | null {
  const roleHeader = request.headers.get("x-role");
  if (roleHeader === "ADMIN" || roleHeader === "COACH" || roleHeader === "GUARDIAN") {
    return roleHeader;
  }

  const cookieRole = request.cookies.get("role")?.value;
  if (cookieRole === "ADMIN" || cookieRole === "COACH" || cookieRole === "GUARDIAN") {
    return cookieRole;
  }

  return null;
}

export function isPathAllowed(pathname: string, role: UserRole | null) {
  if (!role) return false;
  return rolePaths[role].some((path) => pathname.startsWith(path));
}
