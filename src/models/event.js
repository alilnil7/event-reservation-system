// src/models/event.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Event = sequelize.define('Event', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    total_seats: { type: DataTypes.INTEGER, allowNull: false },
});
