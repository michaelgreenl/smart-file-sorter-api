export interface WorkerData {
    filePath: string;
    originalName: string;
    originalPath: string;
}

export type WorkerMessage =
    | { status: 'success'; file: string; relativePath: string; hash: string; category: string; confidence: number }
    | { status: 'error'; file: string; error: any };
