import { parentPort, workerData } from 'worker_threads';
import fs from 'fs/promises';
import crypto from 'crypto';
import type { WorkerData } from '../types/worker.types.js';

const { filePath, originalName, originalPath } = workerData as WorkerData;

async function processFile() {
    try {
        console.log(`[Worker] Hashing: ${originalName}`);

        const fileBuffer = await fs.readFile(filePath);

        const hash = crypto.createHash('sha256').update(fileBuffer).digest('hex');

        const mockCategories = ['Finance', 'Personal', 'Work', 'Images'];
        const randomCategory = mockCategories[Math.floor(Math.random() * mockCategories.length)];

        if (parentPort) {
            parentPort.postMessage({
                status: 'success',
                file: originalName,
                relativePath: originalPath,
                hash: hash,
                category: randomCategory,
                confidence: 0.95,
            });
        }
    } catch (error) {
        if (parentPort) {
            parentPort.postMessage({ status: 'error', file: originalName, error });
        }
    }
}

processFile();
