import prisma from '../prisma';

export async function seedTasks(force: boolean = false): Promise<void> {
  if (force) {
    await prisma.task.deleteMany();
  }

  const tasks = [
    {
      title: 'Изучить TypeScript',
      description: 'Изучить основы TypeScript и его применение в React',
      completed: false,
    },
    {
      title: 'Создать REST API',
      description: 'Реализовать REST API для управления задачами',
      completed: true,
    },
    {
      title: 'Настроить Material UI',
      description: 'Интегрировать Material UI в проект',
      completed: false,
    },
    {
      title: 'Добавить пагинацию',
      description: 'Реализовать пагинацию для списка задач',
      completed: false,
    },
    {
      title: 'Реализовать поиск',
      description: 'Добавить функционал поиска по названию задачи',
      completed: false,
    },
    {
      title: 'Сделать адаптивный дизайн',
      description: 'Обеспечить корректное отображение на мобильных устройствах',
      completed: false,
    },
    {
      title: 'Написать тесты',
      description: 'Добавить unit и integration тесты',
      completed: false,
    },
    {
      title: 'Оптимизировать производительность',
      description: 'Провести оптимизацию запросов к базе данных',
      completed: false,
    },
  ];

  for (const task of tasks) {
    await prisma.task.create({
      data: task,
    });
  }
}
