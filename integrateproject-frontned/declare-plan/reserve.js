const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// CURRENT ACTIVE PERIOD
async function findCurrentReservationPeriod(now = new Date()) {
  return prisma.reservationPeriods.findFirst({
    where: {
      isActive: true,
      startDateTime: { lte: now },
      endDateTime: { gte: now },
    },
  });
}

// NEXT ACTIVE PERIOD
async function findNextReservationPeriod(now = new Date()) {
  return prisma.reservationPeriods.findFirst({
    where: {
      isActive: true,
      startDateTime: { gt: now },
    },
    orderBy: {
      startDateTime: "asc",
    },
  });
}

// ALL ACTIVE PERIODS (optional)
async function findAllActiveReservationPeriods() {
  return prisma.reservationPeriods.findMany({
    where: { isActive: true },
    orderBy: { startDateTime: "asc" },
  });
}

module.exports = {
  findCurrentReservationPeriod,
  findNextReservationPeriod,
  findAllActiveReservationPeriods,
};
