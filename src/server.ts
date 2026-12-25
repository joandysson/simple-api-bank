import 'reflect-metadata';
import 'dotenv/config';
import app from './app';
import { connectDatabase } from '@database/connect';

async function start() {
    await connectDatabase();
    const host = process.env.HOST || 'localhost';
    const port = Number(process.env.PORT || 3333);
    app.listen(port, () => console.log('api', `server ${host}:${port}`));
}

start().catch(error => {
    console.error('Connection database error', error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});
