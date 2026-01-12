import multer from 'multer';
import { fileFilter } from '../../utils/fileFilter.utils.js';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'temp/');
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    },
});

export const upload = multer({ storage, fileFilter }).array('documents');
