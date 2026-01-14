import { PrismaClient } from '@prisma/client';
import { seedTasks } from './seedData';

const prisma = new PrismaClient();

async function main() {
  console.log('Начинаем заполнение базы данных...');

  await seedTasks(true);

  console.log('База данных успешно заполнена!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
