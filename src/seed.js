// src/seed.js
import { sequelize } from './db.js';
import { Event } from './models/event.js';

async function seed() {
  try {
    // 1. Синхронизируем таблицы (создаёт events и bookings, если ещё нет)
    await sequelize.sync({ alter: true });

    // 2. Добавляем тестовое событие
    const [event, created] = await Event.findOrCreate({
      where: { name: 'Concert' },
      defaults: { total_seats: 5 }, // всего 5 мест
    });

    console.log('Event created or found:', event.toJSON());

  } catch (err) {
    console.error(err);
  } finally {
    // 3. Закрываем соединение с базой
    await sequelize.close();
    process.exit();
  }
}

seed();
