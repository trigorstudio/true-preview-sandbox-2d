import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { cp, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { loadData, renderContributions } from './common.js';

test('the garden serves both merged illustrations and discovers new files without a data edit', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'true-garden-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  for (const name of ['data.json', 'server.mjs', 'contributions']) {
    await cp(new URL(name, import.meta.url), join(dir, name), { recursive: true });
  }
  const server = spawn(process.execPath, ['server.mjs'], { cwd: dir, env: { ...process.env, PORT: '0', HOST: '127.0.0.1' } });
  t.after(() => server.kill());
  const [ready] = await once(server.stdout, 'data');
  const port = Number(String(ready).match(/:(\d+)/)?.[1]);
  assert.ok(port);
  const url = `http://127.0.0.1:${port}/api/data`;
  const response = await fetch(url);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const current = await response.json();
  assert.deepEqual(current.contributions.map(c => c.slug), ['balancoire-f928', 'petit-chat-caresse-7764']);
  const html = '<script>throw Error("not run")</script><div>New</div>';
  await writeFile(join(dir, 'contributions', 'future.html'), html);
  await writeFile(join(dir, 'contributions', 'future.css'), 'div{color:green}');
  const updated = await (await fetch(url)).json();
  assert.deepEqual(updated.data, current.data);
  assert.ok(updated.contributions.some(c => c.slug === 'future' && c.html === html));

  const frames = [];
  t.mock.method(globalThis, 'fetch', (path, options) => {
    assert.equal(path, './api/data');
    assert.equal(options.cache, 'no-store');
    return Response.json(updated);
  });
  const doc = {
    createElement(tag) {
      const el = { style: {}, attrs: {}, append() {}, setAttribute(k, v) { this.attrs[k] = v; } };
      if (tag === 'iframe') frames.push(el);
      return el;
    },
  };
  const world = { style: {}, before() {} };
  renderContributions(world, (await loadData()).contributions, doc);
  assert.equal(world.style.isolation, 'isolate');
  assert.equal(frames.length, 3);
  assert.ok(frames.some(f => f.srcdoc.includes('chat-corps')));
  assert.ok(frames.some(f => f.srcdoc.includes('bal-assise')));
  for (const frame of frames) {
    assert.equal(frame.attrs.sandbox, '');
    assert.match(frame.srcdoc, /default-src 'none'/);
  }
});

test('the garden falls back to local data if the contribution endpoint fails', async t => {
  t.mock.method(globalThis, 'fetch', path => path === './api/data'
    ? new Response(null, { status: 500 })
    : Response.json({ cells: [] }));
  assert.deepEqual(await loadData(), { data: { cells: [] }, contributions: [] });
});
