import { Request, Response } from 'express';
import { ApiResponse } from '../types/index.js';

export const post = (req: Request, res: Response) => {
    if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
        return res.status(400).json({ error: 'No files uploaded' });
    }

    console.log(req.files);
    res.json({ message: 'Files uploaded successfully!' });
};
