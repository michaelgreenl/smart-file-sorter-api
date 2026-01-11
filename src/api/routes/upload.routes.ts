import express from 'express';
import { upload } from '../controllers/upload.controller.ts';
import { upload as uploadMiddleware } from '../middleware/upload.middleware.ts';

const uploadRoutes = express.Router();

uploadRoutes.post('/', uploadMiddleware, upload);

export default uploadRoutes;
