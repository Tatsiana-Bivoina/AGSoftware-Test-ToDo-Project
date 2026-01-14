import prisma from '../prisma';
import { seedTasks } from '../scripts/seedData';

export async function initializeDatabase(): Promise<void> {
  try {
    const autoSeed = process.env.AUTO_SEED;
    const nodeEnv = process.env.NODE_ENV || 'development';

    const shouldAutoSeed =
      autoSeed === 'true' ||
      (autoSeed !== 'false' && nodeEnv === 'development');

    if (!shouldAutoSeed) {
      console.log('Автоматическая инициализация БД отключена');
      return;
    }

    const taskCount = await prisma.task.count();

    if (taskCount === 0) {
      console.log('База данных пуста. Заполняем тестовыми данными...');
      await seedTasks(false);
      console.log('База данных успешно заполнена!');
    } else {
      console.log(
        `В базе данных уже есть ${taskCount} задач. Пропускаем заполнение.`,
      );
    }
  } catch (error) {
    console.error('Ошибка при инициализации базы данных:', error);
  }
}
