import dotenv from 'dotenv';
import express from 'express';
import { errorHandler } from './middlewares/errorHandler';

dotenv.config();

const app = express();
app.use(express.json());

app.use('/api/');

app.use(errorHandler);

export default app;
