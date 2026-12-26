import { describe, it, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import 'reflect-metadata';
import request from 'supertest';
import app from '../../app';
import { DataSource } from 'typeorm';
import Account from '../../app/models/Account';
import Transaction from '../../app/models/Transaction';
import { AppDataSource } from '../../database/data-source';

describe('API and TypeORM compatibility after dependency upgrade', () => {
    afterEach(() => mock.restoreAll());

    it('serves existing health route without a database', async () => {
        const response = await request(app).get('/api/v1/');
        assert.equal(response.status, 200);
        assert.equal(response.text, 'Api bank api V1.0.0');
    });

    it('routes rejected async validation to error middleware', async () => {
        const response = await request(app).put('/api/v1/account/deposit').send({});
        assert.equal(response.status, 400);
    });

    it('uses findOneBy with numeric path id on balance', async () => {
        const lookup = mock.method(Account, 'findOneBy', async () => ({ balance: 42 } as Account));
        const response = await request(app).get('/api/v1/account/balance/7');
        assert.deepEqual(lookup.mock.calls[0].arguments, [{ id: 7 }]);
        assert.equal(response.status, 200);
        assert.deepEqual(response.body, { balance: 42 });
    });

    it('filters history by account id', async () => {
        const lookup = mock.method(Transaction, 'findBy', async () => []);
        const response = await request(app).get('/api/v1/transaction/history/7');
        assert.deepEqual(lookup.mock.calls[0].arguments, [{ accountId: 7 }]);
        assert.equal(response.status, 200);
        assert.deepEqual(response.body, []);
    });

    it('builds ORM entity metadata with all relations', async () => {
        const metadataSource = new DataSource({ type: 'mysql', database: 'metadata_only', entities: AppDataSource.options.entities });
        await (metadataSource as unknown as { buildMetadatas(): Promise<void> }).buildMetadatas();
        assert.deepEqual(metadataSource.getMetadata(Account).relations.map(relation => relation.propertyName).sort(), ['people', 'transaction']);
        assert.ok(metadataSource.getMetadata(Transaction).relations.some(relation => relation.propertyName === 'account'));
    });
});
