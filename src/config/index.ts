import expressConfig from '../config/express.config.js';
import routes from '../api/routes/index.js';
import { errorHandler } from '../api/middleware/errorHandler.middleware.js';

const config = [...expressConfig, routes, errorHandler];

export default config;
