import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getApiUser, requireRole } from "@/lib/route-auth";
import { Role } from "@prisma/client";

export async function POST(request: Request, { params }: { params: { id: string } }) {
  const user = await getApiUser();
  if (!requireRole(user, [Role.ADMIN, Role.TESORERIA])) {
    return NextResponse.redirect(
      new URL(`/athletes/${params.id}?error=Acceso%20denegado`, request.url)
    );
  }

  const formData = await request.formData();
  const telefono = String(formData.get("telefono") || "").trim();
  const direccion = String(formData.get("direccion") || "").trim();
  const estado = String(formData.get("estado") || "ACTIVO");
  const proveedorSeguro = String(formData.get("proveedorSeguro") || "").trim();

  if (!telefono || !direccion) {
    return NextResponse.redirect(
      new URL(`/athletes/${params.id}?error=Completa%20los%20campos%20obligatorios`, request.url)
    );
  }

  await prisma.athlete.update({
    where: { id: params.id },
    data: {
      telefono,
      direccion,
      estado: estado === "INACTIVO" ? "INACTIVO" : "ACTIVO",
      proveedorSeguro: proveedorSeguro || null
    }
  });

  return NextResponse.redirect(new URL(`/athletes/${params.id}?success=Atleta%20actualizado`, request.url));
}
