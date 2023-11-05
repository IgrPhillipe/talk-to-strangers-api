import express, { Express } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import http from 'http';
import routes from './routes';
import { errorHandler, requestHandler } from './middlewares';
import { initiateSocket } from './services/socket';

const app: Express = express();
const server = http.createServer(app);

export const socketInstance = initiateSocket(server);

app.use(express.json());
app.use(
  cors({
    origin: ['*'],
  }),
);
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

app.use(errorHandler);
app.use(requestHandler);

export default server;
