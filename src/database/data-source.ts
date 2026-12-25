import 'reflect-metadata';
import 'dotenv/config';
import { DataSource } from 'typeorm';
import { join } from 'path';
import Account from '../app/models/Account';
import People from '../app/models/People';
import Transaction from '../app/models/Transaction';

const driver = process.env.TYPEORM_CONNECTION || 'mysql';
if (driver !== 'mysql' && driver !== 'mariadb') {
    throw new Error('TYPEORM_CONNECTION must be mysql or mariadb');
}

export const AppDataSource = new DataSource({
    type: driver,
    host: process.env.TYPEORM_HOST,
    port: Number(process.env.TYPEORM_PORT || 3306),
    username: process.env.TYPEORM_USERNAME,
    password: process.env.TYPEORM_PASSWORD,
    database: process.env.TYPEORM_DATABASE,
    synchronize: process.env.TYPEORM_SYNCHRONIZE === 'true',
    logging: process.env.TYPEORM_LOGGING === 'true',
    entities: [Account, People, Transaction],
    migrations: [join(__dirname, 'migrations', '*.{js,ts}')],
});
