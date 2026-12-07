const assert = require('node:assert/strict');
const test = require('node:test');

test('resolves per-queue configuration and worker concurrency', () => {
  const service = new (require('..'))({config: {get: () => ({test: {worker: {concurrency: 3}}})}});
  assert.equal(service.getWorkerConfig('test').concurrency, 3);
  assert.equal(service.getQueueConfig('test').redis.port, 6379);
});

test('consumer scaffold generates a loadable worker resource', t => {
  const fs = require('node:fs');
  const path = require('node:path');
  const {execFileSync} = require('node:child_process');
  const dir = fs.mkdtempSync('/tmp/backkit-bee-');
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  execFileSync(process.execPath, ['configure.js'], {
    cwd: path.join(__dirname, '..'),
    env: {...process.env, INIT_CWD: dir, NO_INTERACTIVE: 'true', NO_AUTOCONF: ''}
  });
  const resource = require(path.join(dir, 'res', 'bee', 'default.js'));
  let name;
  resource({bee: {worker(queue) { name = queue; }}});
  assert.equal(name, 'default');
});
