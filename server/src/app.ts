import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

import authRoutes from './routes/auth.route';
import ridesBookingRoutes from './routes/ride-booking.routes';

import { errorHandler } from './middlewares/error.middleware';

dotenv.config();

const app = express();

app.use(
  cors({
    origin: '*',
  })
);
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/rides', ridesBookingRoutes);

app.use(errorHandler);

export default app;
