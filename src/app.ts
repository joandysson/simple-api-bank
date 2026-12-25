import express from 'express';
import routers from '@routers/index';
import errorHandler from './app/errors/handler';
import cors from 'cors';

const app = express();
app.use(cors({ exposedHeaders: ['*'] }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/v1', routers);
app.use(errorHandler);

export default app;
