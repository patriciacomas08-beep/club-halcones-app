import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getApiUser, requireRole } from "@/lib/route-auth";
import { getPaymentAmount } from "@/lib/finance";
import { PaymentMethod, PaymentType, Role } from "@prisma/client";

export async function POST(request: Request) {
  const user = await getApiUser();
  if (!requireRole(user, [Role.ADMIN, Role.TESORERIA])) {
    return NextResponse.redirect(new URL("/payments/new?error=Acceso%20denegado", request.url));
  }

  const formData = await request.formData();
  const athleteId = String(formData.get("athleteId") || "");
  const tipo = String(formData.get("tipo") || "");
  const periodo = String(formData.get("periodo") || "").trim();
  const metodo = String(formData.get("metodo") || "");
  const referencia = String(formData.get("referencia") || "").trim();
  const notas = String(formData.get("notas") || "").trim();

  if (!athleteId || !tipo || !metodo) {
    return NextResponse.redirect(
      new URL("/payments/new?error=Completa%20los%20campos%20obligatorios", request.url)
    );
  }

  if (tipo === "MENSUALIDAD" && !/^\d{4}-\d{2}$/.test(periodo)) {
    return NextResponse.redirect(new URL("/payments/new?error=Periodo%20obligatorio", request.url));
  }

  if (tipo === "MENSUALIDAD") {
    const existing = await prisma.payment.findFirst({
      where: { athleteId, tipo: PaymentType.MENSUALIDAD, periodo }
    });
    if (existing) {
      return NextResponse.redirect(
        new URL("/payments/new?error=Mensualidad%20duplicada%20para%20ese%20mes", request.url)
      );
    }
  }

  const paymentType = PaymentType[tipo as keyof typeof PaymentType];
  const paymentMethod = PaymentMethod[metodo as keyof typeof PaymentMethod];

  await prisma.payment.create({
    data: {
      athleteId,
      tipo: paymentType,
      periodo: tipo === "MENSUALIDAD" ? periodo : null,
      monto: getPaymentAmount(paymentType),
      metodo: paymentMethod,
      referencia: referencia || null,
      notas: notas || null,
      pagadoEn: new Date(),
      creadoPor: user.id
    }
  });

  return NextResponse.redirect(new URL("/payments/new?success=Pago%20registrado", request.url));
}
