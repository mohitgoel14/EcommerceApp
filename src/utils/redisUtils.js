// redisUtil.js
const { createClient } = require('redis');
const logger = require('./logger');

let client;

async function connect() {
    if (!client) {
        client = createClient({
            url: process.env.REDIS_URL || 'redis://localhost:6379'
        });

        client.on('error', (err) => logger.error('Redis Client Error', {error: err.message}));

        await client.connect();
        logger.info('Connected to Redis');
    }
    return client;
}

async function get(key) {
    if (!client) throw new Error('Redis not connected. Call connect() first.');
    return await client.get(key);
}

async function set(key, value) {
    if (!client) throw new Error('Redis not connected. Call connect() first.');
    return await client.set(key, value);
}

async function setExpiry(key, ttlSeconds) {
    if (!client) throw new Error('Redis not connected. Call connect() first.');
    return await client.expire(key, ttlSeconds);
}

async function del(key) {
    if (!client) throw new Error('Redis not connected. Call connect() first.');
    return await client.del(key);
}

module.exports = {
    connect,
    get,
    set,
    setExpiry,
    del
};
