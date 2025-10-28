import express from "express";
import { reserveSeat } from "../controllers/bookingsController.js";

const router = express.Router();

router.post("/reserve", reserveSeat);

export default router; // <- обязательный default export
