import { Payment, PaymentType, Uniform, UniformItem, UniformStatus } from "@prisma/client";

const INSCRIPCION = 500;
const MENSUALIDAD = 500;
const UNIFORME_COMPLETO = 1400;
const CHAQUETA = 700;

export function getCurrentPeriod() {
  return new Date().toISOString().slice(0, 7);
}

export function calculateMonthlyDebt({
  payments,
  currentPeriod
}: {
  payments: Payment[];
  currentPeriod: string;
}) {
  const paid = payments.some(
    (payment) => payment.tipo === PaymentType.MENSUALIDAD && payment.periodo === currentPeriod
  );
  return paid ? 0 : MENSUALIDAD;
}

export function calculateDebt({
  payments,
  uniforms,
  periodsDue
}: {
  payments: Payment[];
  uniforms: Uniform[];
  periodsDue: number;
}) {
  const hasInscripcion = payments.some((payment) => payment.tipo === PaymentType.INSCRIPCION);
  const pendingInscripcion = hasInscripcion ? 0 : INSCRIPCION;

  const pendingMonthly = periodsDue * MENSUALIDAD;

  const paidUniformItems = new Set(
    uniforms
      .filter((uniform) => uniform.estado !== UniformStatus.SOLICITADO)
      .map((uniform) => uniform.item)
  );

  const pendingUniforms = [
    { item: UniformItem.UNIFORME_COMPLETO, monto: UNIFORME_COMPLETO },
    { item: UniformItem.CHAQUETA, monto: CHAQUETA }
  ].reduce((total, uniform) => {
    if (!paidUniformItems.has(uniform.item)) {
      return total + uniform.monto;
    }
    return total;
  }, 0);

  const total = pendingInscripcion + pendingMonthly + pendingUniforms;

  return {
    pendingInscripcion,
    pendingMonthly,
    pendingUniforms,
    total
  };
}

export function getPaymentAmount(type: PaymentType) {
  switch (type) {
    case PaymentType.INSCRIPCION:
      return INSCRIPCION;
    case PaymentType.MENSUALIDAD:
      return MENSUALIDAD;
    case PaymentType.UNIFORME_COMPLETO:
      return UNIFORME_COMPLETO;
    case PaymentType.CHAQUETA:
      return CHAQUETA;
    default:
      return 0;
  }
}
