import { AppDataSource } from './data-source';

export async function connectDatabase() {
    if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize();
    }
    return AppDataSource;
}
