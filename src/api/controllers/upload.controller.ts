import { Request, Response } from 'express';
import { Worker } from 'worker_threads';
import { URL } from 'url';
import type { WorkerData, WorkerMessage } from '../../types/worker.types.js';

interface UploadRequestBody {
    fileMetadata?: string;
    socketId: string;
}

const runWorker = (file: Express.Multer.File, req: Request<{}, {}, UploadRequestBody>) => {
    return new Promise<WorkerMessage>((resolve, reject) => {
        const workerPath = new URL('../../workers/fileProcessor.workers.ts', import.meta.url);

        const workerData: WorkerData = {
            filePath: file.path,
            originalName: file.originalname,
            originalPath: (file as any).originalPath,
        };

        const worker = new Worker(workerPath, {
            workerData,
            execArgv: ['--import', 'tsx/esm'],
        });

        const socketId = req.body.socketId;
        const io = req.app.get('socketio');

        worker.on('message', (result: WorkerMessage) => {
            console.log(`[Main Thread] Finished: ${result.file}`);
            if (result.status === 'success') {
                io.to(socketId).emit('file-processed', result);
                resolve(result);
            } else {
                reject(new Error(result.error));
            }
        });

        worker.on('error', reject);

        worker.on('exit', (code) => {
            if (code !== 0) reject(new Error(`Worker stopped with exit code ${code}`));
        });
    });
};

export const upload = async (req: Request<{}, {}, UploadRequestBody>, res: Response) => {
    if (!req.files || !Array.isArray(req.files) || req.files.length === 0) {
        return res.status(400).json({ error: 'No files or invalid upload format' });
    }

    const metadata = JSON.parse(req.body.fileMetadata || '{}');

    let files = (req.files as Express.Multer.File[])
        .map((file) => {
            const info = metadata[file.originalname];

            if (!info) return null;

            return {
                ...file,
                originalPath: info.originalPath,
                originalname: info.name,
            };
        })
        .filter((f): f is Express.Multer.File & { originalPath: string } => f !== null);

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
