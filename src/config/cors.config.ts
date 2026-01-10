import cors from 'cors';

const { FRONTEND_URL } = process.env;

const corsOpts = {
    origin: FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'X-Requested-With'],
};

export default cors(corsOpts);
