import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { Env } from '@interfaces/IEnv';
// import '@database/connect';

require('dotenv').config()

describe('transactions', () => {
    const { HOST, PORT } = process.env as unknown as Env;
    const baseUrl = `http://${HOST || "localhost"}:${PORT || 3333}`;
    it('history all ', async () => {
        const response = await request(baseUrl).get('/api/v1/transaction/history/1')
        assert.equal(response.status, 200)
    })
})