import express from 'express';
import { upload } from '../controllers/upload.controller.js';
import { upload as uploadMiddleware } from '../middleware/upload.middleware.js';

const uploadRoutes = express.Router();

uploadRoutes.post('/', uploadMiddleware, upload);

export default uploadRoutes;
