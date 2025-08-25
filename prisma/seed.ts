import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const event = await prisma.event.upsert({
    where: { id: '00000000-0000-0000-0000-000000000001' },
    update: {},
    create: {
      id: '00000000-0000-0000-0000-000000000001',
      name: 'Demo Conference',
      startDate: new Date(),
      endDate: new Date(Date.now() + 3 * 24 * 3600 * 1000),
      branding: { theme: 'blue' },
      pointRules: { profile_complete: 50 },
    },
  });
  console.log('Seeded event', event);
}

main().finally(() => prisma.$disconnect());
