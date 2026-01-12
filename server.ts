import dotenv from 'dotenv';
import app from './src/app';
import { createServer } from 'http';
import { setio } from './src/socket';

const environment = process.env.NODE_ENV || 'development';
dotenv.config({
    path: `.env.${environment}`,
});

const httpServer = createServer(app);
const io = setio(httpServer);

app.set('socketio', io);

io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
    console.log('Server running on 3000');
});
