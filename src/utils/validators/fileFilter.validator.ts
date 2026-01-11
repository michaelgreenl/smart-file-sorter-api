import { Request } from 'express';
import multer, { FileFilterCallback } from 'multer';

export const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
    if (file.originalname.startsWith('.')) {
        return cb(null, false);
    }

    if (file.mimetype === 'application/x-msdownload') {
        return cb(new Error('Executables are not allowed!'));
    }

    cb(null, true);
};
