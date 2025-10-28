// src/controllers/bookingsController.js
import { Booking } from "../models/booking.js";
import { Event } from "../models/event.js";

export const reserveSeat = async (req, res) => {
  try {
    const { event_id, user_id } = req.body;

    if (!event_id || !user_id) {
      return res.status(400).json({ message: "event_id and user_id are required" });
    }

    // Проверяем существование события
    const event = await Event.findByPk(event_id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // Проверяем, есть ли уже бронь у пользователя
    const existingBooking = await Booking.findOne({
      where: { event_id, user_id }
    });
    if (existingBooking) {
      return res.status(400).json({ message: "You have already booked this event" });
    }

    // Проверка, есть ли свободные места
    const bookedCount = await Booking.count({ where: { event_id } });
    if (bookedCount >= event.total_seats) {
      return res.status(400).json({ message: "No seats available" });
    }

    // Создаем бронь
    const booking = await Booking.create({ event_id, user_id });
    res.status(201).json({ message: "Seat reserved successfully", booking });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
};
