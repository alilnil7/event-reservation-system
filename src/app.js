import express from 'express';
import dotenv from 'dotenv';
import { sequelize } from './db.js';
import bookingsRouter from "./routes/bookings.js";

dotenv.config();

const app = express();
app.use(express.json());

// ✅ путь с начальным слэшем
app.use('/api/bookings', bookingsRouter);

sequelize.sync({ alter: true }).then(() => {
  console.log("Database synced");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
