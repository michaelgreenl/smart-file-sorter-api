import config from './config';
import express from 'express';

const app = express();

app.use(config);

export default app;
