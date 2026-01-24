export type PaymentStatus = "PENDIENTE" | "APROBADO" | "RECHAZADO";
export type PaymentMethod = "TRANSFERENCIA" | "EFECTIVO";
export type AthleteStatus = "PREINSCRITO" | "APROBADO" | "ACTIVO" | "SUSPENDIDO";
export type FinancialStatus = "AL_DIA" | "PENDIENTE" | "VENCIDO";

export interface Charge {
  id: string;
  athleteId: string;
  concept: string;
  amount: number;
  dueDate: string;
}

export interface Payment {
  id: string;
  chargeId: string | null;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  reference: string | null;
  proofUrl: string | null;
}
