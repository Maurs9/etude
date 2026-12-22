import { createHash } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import { expect, it } from 'vitest';
import { workerSource } from '../../scripts/generate-sw.mjs';

it('settles outstanding installs before deleting a failed precache and skips queued assets', async () => {
  const events = [];
  const requests = [];
  const hash = createHash('sha256').update('ok').digest('hex');
  const names = ['failure', 'slow1', 'slow2', 'slow3', 'slow4', 'slow5', 'queued'];
  let install;
  let settled;
  const waits = [];
  const cache = { match: async () => undefined, put: async url => events.push(new URL(url).pathname) };

  runInNewContext(workerSource(names.map(url => ({ url, hash }))), {
    URL, Request, Response, crypto,
    self: {
      registration: { scope: 'https://app.test/' },
      addEventListener: (name, listener) => { if (name === 'install') install = listener; },
    },
    caches: { open: async () => cache, keys: async () => [], delete: async () => events.push('deleted') },
    fetch: request => {
      const name = new URL(request.url).pathname.slice(1);
      requests.push(name);
      if (name === 'failure') return new Response('', { status: 503 });
      return new Promise(resolve => waits.push(() => resolve(new Response('ok'))));
    },
  });
  install({ waitUntil: promise => { settled = expect(promise).rejects.toThrow('Precache request failed'); } });
  await new Promise(resolve => setImmediate(resolve));
  expect(waits).toHaveLength(5);
  expect(events).toEqual([]);
  waits.forEach(release => release());
  await settled;
  expect(events.at(-1)).toBe('deleted');
  expect(events).toHaveLength(6);
  expect(requests).not.toContain('queued');
});

it('answers a navigation to another published page with that page, not the app', async () => {
  const stored = new Map([
    ['https://app.test/etude.html', 'app'],
    ['https://app.test/privacy.html', 'privacy'],
  ]);
  const cache = { match: async url => stored.has(url) ? new Response(stored.get(url)) : undefined };
  let fetchListener;
  runInNewContext(workerSource([...stored.keys()].map(url => ({ url: url.slice('https://app.test/'.length), hash: 'unused' }))), {
    URL, Request, Response, crypto, setTimeout,
    self: {
      registration: { scope: 'https://app.test/' },
      addEventListener: (name, listener) => { if (name === 'fetch') fetchListener = listener; },
    },
    caches: { open: async () => cache, keys: async () => [] },
    fetch: async () => { throw new Error('offline'); },
  });
  const navigate = url => {
    let answer;
    fetchListener({ request: { method: 'GET', mode: 'navigate', destination: 'document', url }, respondWith: promise => { answer = promise; } });
    return answer.then(response => response.text());
  };
  expect(await navigate('https://app.test/privacy.html')).toBe('privacy');
  expect(await navigate('https://app.test/privacy.html?lang=ro')).toBe('privacy');
  expect(await navigate('https://app.test/etude.html?mode=today')).toBe('app');
  expect(await navigate('https://app.test/')).toBe('app');
});

it('installs with the language in use, keeps one picked early, and fills in the others when asked', async () => {
  const hash = createHash('sha256').update('ok').digest('hex');
  const names = ['etude.html', 'assets/ui-en-AAAAAAAA.js', 'assets/ui-ro-BB_BBBB-.js', 'assets/ui-pt-BR-CCCCCCCC.js', 'assets/learn-fr-DDDDDDDD.js', 'assets/learn-ro-EEEEEEEE.js', 'assets/learn-GGGGGGGG.js'];
  const install = async (language, navigator = {}) => {
    const listeners = {}, requests = [], caches = new Map();
    const open = async name => {
      if (!caches.has(name)) caches.set(name, new Map());
      const map = caches.get(name);
      return { match: async url => map.get(String(url))?.clone(), put: async (url, response) => { map.set(String(url), response); } };
    };
    if (language) await (await open('etude-active')).put('https://app.test/__etude_language__', new Response(language));
    runInNewContext(workerSource(names.map(url => ({ url, hash }))), {
      URL, Request, Response, crypto,
      self: { navigator, skipWaiting: async () => {}, registration: { scope: 'https://app.test/' }, addEventListener: (name, listener) => { listeners[name] = listener; } },
      caches: { open, keys: async () => [...caches.keys()], delete: async name => caches.delete(name) },
      fetch: async request => { requests.push(new URL(request.url).pathname.slice(1)); return new Response('ok'); },
    });
    const run = async (name, event = {}) => {
      const waits = [];
      listeners[name]({ ...event, waitUntil: promise => waits.push(promise), respondWith: promise => waits.push(promise) });
      while (waits.length) await waits.shift();
    };
    await run('install');
    return { requests, run };
  };

  const ro = await install('ro');
  expect(ro.requests.sort()).toEqual(['assets/learn-GGGGGGGG.js', 'assets/learn-ro-EEEEEEEE.js', 'assets/ui-en-AAAAAAAA.js', 'assets/ui-ro-BB_BBBB-.js', 'etude.html']);
  ro.requests.length = 0;
  const pick = { request: { method: 'GET', mode: 'cors', destination: 'script', url: 'https://app.test/assets/ui-pt-BR-CCCCCCCC.js' } };
  await ro.run('fetch', pick);
  await ro.run('fetch', pick);
  expect(ro.requests).toEqual(['assets/ui-pt-BR-CCCCCCCC.js']); // the second time it comes from the cache
  await ro.run('message', { data: { type: 'etude-fill-languages' } });
  await ro.run('message', { data: { type: 'etude-fill-languages' } });
  expect(ro.requests).toEqual(['assets/ui-pt-BR-CCCCCCCC.js', 'assets/learn-fr-DDDDDDDD.js']);

  expect((await install(null)).requests.sort()).toEqual([...names].sort()); // no language known: every file
  const saver = await install('ro', { connection: { saveData: true } });
  await saver.run('message', { data: { type: 'etude-fill-languages' } });
  expect(saver.requests).toHaveLength(5);
});
