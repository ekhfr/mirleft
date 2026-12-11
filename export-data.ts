import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function exportData() {
  const rooms = await prisma.room.findMany({ include: { beds: true } });
  const activities = await prisma.activity.findMany();
  
  console.log(JSON.stringify({ rooms, activities }, null, 2));
  await prisma.$disconnect();
}

exportData().catch(console.error);
