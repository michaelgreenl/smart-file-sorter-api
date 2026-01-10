import express from 'express';
import { checkHealth } from '../controllers/health.controller.ts';

const healthRoutes = express.Router();

healthRoutes.get('/', checkHealth);

export default healthRoutes;
