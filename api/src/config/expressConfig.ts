import cookieParser from 'cookie-parser'
import express from "express"
import { authRoutes } from '../domains/auth/auth.routes';

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use('/auth', authRoutes);

export { app };