import cookieParser from 'cookie-parser'
import express from "express"
import { authRoutes } from '../domains/auth/auth.routes';
import { errorHandler } from '../middlewares/errorHandler';
import clienteRoutes from '../domains/clients/clients.routes';
import serviceOrderRoutes from '../domains/service-orders/service-orders.routes';
import { authMiddleware } from '../middlewares/authMiddleware';

const app = express();
app.use(cookieParser());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/api/clients', authMiddleware, clienteRoutes);
app.use('/api/service-orders', authMiddleware, serviceOrderRoutes);

app.use(errorHandler);

export { app };