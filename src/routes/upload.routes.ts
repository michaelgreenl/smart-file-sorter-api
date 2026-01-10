import express from 'express';
import { post } from '../controllers/upload.controller.ts';
import { upload } from '../middleware/upload.middleware.ts';

const uploadRoutes = express.Router();

uploadRoutes.post('/', upload, post);

export default uploadRoutes;
