import { Request } from 'express';
import multer, { FileFilterCallback } from 'multer';

export const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    const parts = file.originalname.split('_');
    const originalName = parts.length > 1 ? parts.slice(1).join('_') : file.originalname;

    if (originalName.startsWith('.')) {
        return cb(null, false);
    }

    if (file.mimetype === 'application/x-msdownload') {
        return cb(new Error('Executables are not allowed!'));
    }

    cb(null, true);
};
