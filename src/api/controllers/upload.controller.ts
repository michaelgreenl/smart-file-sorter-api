import { Request, Response } from 'express';
import { Worker } from 'worker_threads';
import { URL } from 'url';

const runWorker = (file: any, req: Request) => {
    return new Promise((resolve, reject) => {
        const workerPath = new URL('../../workers/fileProcessor.workers.ts', import.meta.url);
        const worker = new Worker(workerPath, {
            workerData: {
                filePath: file.path,
                originalName: file.originalname,
                originalPath: file.originalPath,
            },
            execArgv: ['--import', 'tsx/esm'],
        });

        const socketId = req.body.socketId;
        const io = req.app.get('socketio');

        worker.on('message', (result) => {
            console.log(`[Main Thread] Finished: ${result.file}`);
            io.to(socketId).emit('file-processed', result);
            resolve(result);
        });

        worker.on('error', reject);

        worker.on('exit', (code) => {
            if (code !== 0) reject(new Error(`Worker stopped with exit code ${code}`));
        });
    });
};

export const upload = async (req: Request, res: Response) => {
    console.log('here');
    if (!req.files || req.files.length === 0) return res.status(400).json({ error: 'No files' });

    const metadata = JSON.parse(req.body.fileMetadata || '{}');

    let files = (req.files as Express.Multer.File[])
        .map((file, index) => {
            const info = metadata[file.originalname];

            if (!info) return null;

            return {
                ...file,
                originalPath: info.originalPath,
                originalname: info.name,
            };
        })
        .filter((f) => f !== null);

    res.json({ message: `Queued ${files.length} files for processing.` });

    const CONCURRENCY = 5;
    const queue = [...files];

    const processQueue = async () => {
        while (queue.length > 0) {
            const file = queue.shift();
            if (file) {
                try {
                    await runWorker(file, req);
                } catch (err) {
                    console.error(`Failed to process ${file.originalname}`, err);
                }
            }
        }
    };

    const workers = Array(Math.min(files.length, CONCURRENCY))
        .fill(null)
        .map(() => processQueue());

    await Promise.all(workers);
    console.log('All files processed');
};
