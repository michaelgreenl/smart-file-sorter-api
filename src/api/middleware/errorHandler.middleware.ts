import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '../../types/index.js';

export const errorHandler = (err: any, req: Request, res: Response, _next: NextFunction) => {
    console.error(err.stack);

    const response: ApiResponse = {
        success: false,
        error: err.message || 'Internal Server Error',
    };

    res.status(err.status || 500).json(response);
};
