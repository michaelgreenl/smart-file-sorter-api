import dotenv from 'dotenv';

dotenv.config({
    path: `.env.${process.env.NODE_ENV || 'development'}`,
});

import app from './src/app';
import { createServer } from 'http';
import initializeIO from './src/socket';

const httpServer = createServer(app);
const io = initializeIO(httpServer);

app.set('socketio', io);

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
