import cookieParser from 'cookie-parser'
import express from "express"
import { authRoutes } from '../domains/auth/auth.routes';
import { errorHandler } from '../middlewares/errorHandler';
import clienteRoutes from '../domains/clients/clients.routes';
import serviceOrderRoutes from '../domains/service-orders/service-orders.routes';
import { authMiddleware } from '../middlewares/authMiddleware';
import cors from 'cors'

const app = express();
app.use(cors({
origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:8080',],
credentials: true,                // OBRIGATÓRIO para enviar/receber cookies
}))
app.use(cookieParser());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/api/clients', authMiddleware, clienteRoutes);
app.use('/api/service-orders', authMiddleware, serviceOrderRoutes);

app.use(errorHandler);

export { app };