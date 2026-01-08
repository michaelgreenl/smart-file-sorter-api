import { Router, Request, Response } from 'express';
import { ApiResponse } from '../types/index.js';

const router = Router();

router.get('/', (req: Request, res: Response) => {
    const response: ApiResponse = {
        success: true,
        data: {
            status: 'healthy',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
        },
    };
    res.json(response);
});

export const healthRoutes = router;
