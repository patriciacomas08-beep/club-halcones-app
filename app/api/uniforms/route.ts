import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getApiUser, requireRole } from "@/lib/route-auth";
import { Role, UniformStatus } from "@prisma/client";

export async function POST(request: Request) {
  const user = await getApiUser();
  if (!requireRole(user, [Role.ADMIN, Role.TESORERIA])) {
    return NextResponse.redirect(new URL("/uniforms?error=Acceso%20denegado", request.url));
  }

  const formData = await request.formData();
  const id = String(formData.get("id") || "");
  const estado = String(formData.get("estado") || "");

  if (!id || !estado) {
    return NextResponse.redirect(new URL("/uniforms?error=Datos%20incompletos", request.url));
  }

  const status = UniformStatus[estado as keyof typeof UniformStatus];

  await prisma.uniform.update({
    where: { id },
    data: { estado: status }
  });

  return NextResponse.redirect(new URL("/uniforms?success=Actualizado", request.url));
}
