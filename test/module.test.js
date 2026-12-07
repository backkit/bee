const assert = require('node:assert/strict');
const test = require('node:test');

test('resolves per-queue configuration and worker concurrency', () => {
  const service = new (require('..'))({config: {get: () => ({test: {worker: {concurrency: 3}}})}});
  assert.equal(service.getWorkerConfig('test').concurrency, 3);
  assert.equal(service.getQueueConfig('test').redis.port, 6379);
});
