import app from './src/app';
import dotenv from 'dotenv';

const environment = process.env.NODE_ENV || 'development';
dotenv.config({
    path: `.env.${environment}`,
});

const PORT = process.env.PORT || 3000;
if (import.meta.url === `file://${process.argv[1]}`) {
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}
