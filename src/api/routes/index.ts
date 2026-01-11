import express from 'express';
import healthRoutes from './health.routes';
import uploadRoutes from './upload.routes';

const router = express.Router();

router.use('/health', healthRoutes);
router.use('/upload', uploadRoutes);

module.exports = router;
