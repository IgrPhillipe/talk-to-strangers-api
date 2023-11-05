import express, { Express } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import http from 'http';
import morgan from 'morgan';
import routes from './routes';
import { errorHandler, requestHandler } from './middlewares';

const app: Express = express();
const server = http.createServer(app);

app.use(express.json());
app.use(
  cors({
    origin: ['*'],
  }),
);
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use(routes);
app.use(morgan('dev'));

app.use(errorHandler);
app.use(requestHandler);

export default server;
