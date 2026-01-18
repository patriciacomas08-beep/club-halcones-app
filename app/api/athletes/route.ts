import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getApiUser, requireRole } from "@/lib/route-auth";
import { Role } from "@prisma/client";
import { randomUUID } from "crypto";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  const user = await getApiUser();
  if (!requireRole(user, [Role.ADMIN, Role.TESORERIA])) {
    return NextResponse.redirect(new URL("/athletes/new?error=Acceso%20denegado", request.url));
  }

  const formData = await request.formData();
  const nombreCompleto = String(formData.get("nombreCompleto") || "").trim();
  const cedula = String(formData.get("cedula") || "").trim();
  const telefono = String(formData.get("telefono") || "").trim();
  const direccion = String(formData.get("direccion") || "").trim();
  const nombreResponsable = String(formData.get("nombreResponsable") || "").trim();
  const telefonoResponsable = String(formData.get("telefonoResponsable") || "").trim();
  const tieneSeguroMedico = String(formData.get("tieneSeguroMedico") || "no") === "si";
  const proveedorSeguro = String(formData.get("proveedorSeguro") || "").trim();
  const estado = String(formData.get("estado") || "ACTIVO");
  const disciplines = formData.getAll("disciplines").map((item) => String(item));

  if (!nombreCompleto || !cedula || !telefono || !direccion) {
    return NextResponse.redirect(
      new URL("/athletes/new?error=Completa%20los%20campos%20obligatorios", request.url)
    );
  }

  let foto2x2Url: string | undefined;
  const file = formData.get("foto");
  if (file instanceof File && file.size > 0) {
    const fileName = `${randomUUID()}-${file.name}`.replace(/\s+/g, "-");
    const filePath = path.join(process.cwd(), "public", "uploads", fileName);
    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(filePath, buffer);
    foto2x2Url = `/uploads/${fileName}`;
  }

  await prisma.athlete.create({
    data: {
      nombreCompleto,
      cedula,
      telefono,
      direccion,
      nombreResponsable: nombreResponsable || null,
      telefonoResponsable: telefonoResponsable || null,
      tieneSeguroMedico,
      proveedorSeguro: proveedorSeguro || null,
      foto2x2Url,
      estado: estado === "INACTIVO" ? "INACTIVO" : "ACTIVO",
      disciplines: {
        create: disciplines.map((disciplineId) => ({ disciplineId }))
      }
    }
  });

  return NextResponse.redirect(new URL("/athletes/new?success=Atleta%20creado", request.url));
}
