import { Server } from 'socket.io';
import cors from '../config/cors.config.ts';

export const setio = (httpServer) => new Server(httpServer, cors);
