import { parentPort, workerData } from 'worker_threads';

const { filePath, originalName } = workerData;

async function processFile() {
    try {
        console.log(`[Worker] Started processing: ${originalName}`);

        // Fake delay
        await new Promise((resolve) => setTimeout(resolve, 2000));

        if (parentPort) {
            parentPort.postMessage({
                status: 'success',
                file: originalName,
                analysis: {
                    category: 'Unknown (Worker Test)',
                    hash: 'fake-hash-123',
                },
            });
        }
    } catch (error) {
        console.error('[Worker Error]', error);
        throw error;
    }
}

processFile();
