const { PrismaClient, PaymentType, PaymentMethod, UniformItem, UniformStatus, Role, AthleteStatus } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const passwordAdmin = await bcrypt.hash("Admin123!", 10);
  const passwordTesoreria = await bcrypt.hash("Tesoreria123!", 10);
  const passwordEntrenador = await bcrypt.hash("Entrenador123!", 10);

  const disciplines = [
    "baloncesto",
    "voleibol",
    "fútbol",
    "flag football",
    "rugby",
    "tenis",
    "gimnasia",
    "bastón ballet",
    "arte"
  ];

  for (const nombre of disciplines) {
    await prisma.discipline.upsert({
      where: { nombre },
      update: {},
      create: { nombre }
    });
  }

  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      nombre: "Administrador",
      email: "admin@halcones.local",
      passwordHash: passwordAdmin,
      rol: Role.ADMIN
    }
  });

  const tesoreria = await prisma.user.create({
    data: {
      nombre: "Tesorería",
      email: "tesoreria@halcones.local",
      passwordHash: passwordTesoreria,
      rol: Role.TESORERIA
    }
  });

  const entrenador = await prisma.user.create({
    data: {
      nombre: "Entrenador",
      email: "entrenador@halcones.local",
      passwordHash: passwordEntrenador,
      rol: Role.ENTRENADOR
    }
  });

  const [baloncesto, voleibol, futbol] = await prisma.discipline.findMany({
    where: { nombre: { in: ["baloncesto", "voleibol", "fútbol"] } }
  });

  await prisma.athlete.deleteMany();

  const atleta1 = await prisma.athlete.create({
    data: {
      nombreCompleto: "Carlos Pérez",
      cedula: "001-1234567-8",
      telefono: "809-555-0101",
      direccion: "Santo Domingo Este",
      tieneSeguroMedico: true,
      proveedorSeguro: "ARS Primera",
      estado: AthleteStatus.ACTIVO,
      disciplines: {
        create: [{ disciplineId: baloncesto.id }]
      }
    }
  });

  const atleta2 = await prisma.athlete.create({
    data: {
      nombreCompleto: "María Gómez",
      cedula: "002-2345678-9",
      telefono: "809-555-0202",
      direccion: "Santo Domingo Norte",
      nombreResponsable: "Laura Gómez",
      telefonoResponsable: "809-555-0303",
      tieneSeguroMedico: false,
      estado: AthleteStatus.ACTIVO,
      disciplines: {
        create: [{ disciplineId: voleibol.id }]
      }
    }
  });

  const atleta3 = await prisma.athlete.create({
    data: {
      nombreCompleto: "Jorge Santana",
      cedula: "003-3456789-0",
      telefono: "809-555-0404",
      direccion: "Santo Domingo Oeste",
      tieneSeguroMedico: true,
      proveedorSeguro: "ARS Futuro",
      estado: AthleteStatus.INACTIVO,
      disciplines: {
        create: [{ disciplineId: futbol.id }]
      }
    }
  });

  await prisma.payment.createMany({
    data: [
      {
        athleteId: atleta1.id,
        tipo: PaymentType.INSCRIPCION,
        monto: 500,
        metodo: PaymentMethod.EFECTIVO,
        pagadoEn: new Date(),
        creadoPor: admin.id
      },
      {
        athleteId: atleta1.id,
        tipo: PaymentType.MENSUALIDAD,
        periodo: new Date().toISOString().slice(0, 7),
        monto: 500,
        metodo: PaymentMethod.TRANSFERENCIA,
        referencia: "TRX-1001",
        pagadoEn: new Date(),
        creadoPor: tesoreria.id
      },
      {
        athleteId: atleta2.id,
        tipo: PaymentType.MENSUALIDAD,
        periodo: new Date().toISOString().slice(0, 7),
        monto: 500,
        metodo: PaymentMethod.EFECTIVO,
        pagadoEn: new Date(),
        creadoPor: tesoreria.id
      }
    ]
  });

  await prisma.uniform.createMany({
    data: [
      {
        athleteId: atleta1.id,
        item: UniformItem.UNIFORME_COMPLETO,
        talla: "M",
        estado: UniformStatus.PAGADO
      },
      {
        athleteId: atleta2.id,
        item: UniformItem.CHAQUETA,
        talla: "S",
        estado: UniformStatus.SOLICITADO
      }
    ]
  });

  console.log("Seed completado");
  console.log("Usuarios de ejemplo:");
  console.log("ADMIN: admin@halcones.local / Admin123!");
  console.log("TESORERIA: tesoreria@halcones.local / Tesoreria123!");
  console.log("ENTRENADOR: entrenador@halcones.local / Entrenador123!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
