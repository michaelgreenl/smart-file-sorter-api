import express from 'express';
import healthRoutes from './health.routes.js';
import uploadRoutes from './upload.routes.js';

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/upload', uploadRoutes);

export default router;
