// src/models/booking.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';
import { Event } from './event.js';

export const Booking = sequelize.define('Booking', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    event_id: { 
        type: DataTypes.INTEGER, 
        allowNull: false, 
        references: { model: Event, key: 'id' } // Внешний ключ к Event
    },
    user_id: { type: DataTypes.STRING, allowNull: false },
    created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW, allowNull: false },
});

Event.hasMany(Booking, { foreignKey: 'event_id' });
Booking.belongsTo(Event, { foreignKey: 'event_id' });

