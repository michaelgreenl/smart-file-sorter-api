import cors from './cors.config.ts';
import express from 'express';
import routes from '../routes';
import { errorHandler } from '../middleware/errorHandler.middleware.ts';

const config = [cors, express.json(), express.urlencoded({ extended: true }), routes, errorHandler];

export default config;
