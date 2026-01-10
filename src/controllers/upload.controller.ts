import { Request, Response } from 'express';
import { Worker } from 'worker_threads';

export const post = (req: Request, res: Response) => {
    if (!req.files || (req.files as Express.Multer.File[]).length === 0) {
        return res.status(400).json({ error: 'No files uploaded' });
    }

    const file = (req.files as Express.Multer.File[])[0];

    const workerPath = new URL('../workers/fileProcessor.ts', import.meta.url);

    const worker = new Worker(workerPath, {
        workerData: {
            filePath: file.path,
            originalName: file.originalname,
        },
        execArgv: ['--import', 'tsx/esm'],
    });

    worker.on('message', (result) => {
        console.log('[Main Thread] Received from worker:', result);
    });

    worker.on('error', (err) => {
        console.error('[Main Thread] Worker failed:', err);
    });

    worker.on('exit', (code) => {
        if (code !== 0) console.log(`[Main Thread] Worker stopped with exit code ${code}`);
    });

    res.json({ message: 'File uploaded and processing started.' });
};
