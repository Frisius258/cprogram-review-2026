/* 静态判题 Worker：在浏览器内加载 clang-wasm 并编译、运行 C 程序。 */
importScripts('clang-wasm.global.js');

let compiler = null;
let compilerPromise = null;

function assetBaseUrl() {
  return new URL('../clang/', self.location.href).href;
}

function ensureCompiler() {
  if (compiler) return Promise.resolve(compiler);
  if (!compilerPromise) {
    compilerPromise = self.clangWasm.createCompiler('c', {
      baseUrl: assetBaseUrl(),
      std: 'gnu11',
      onProgress: (value) => self.postMessage({ type: 'progress', value })
    }).then((c) => {
      compiler = c;
      return c;
    }).catch((err) => {
      compilerPromise = null;
      throw err;
    });
  }
  return compilerPromise;
}

self.addEventListener('message', async (event) => {
  const msg = event.data || {};
  try {
    if (msg.type === 'init') {
      await ensureCompiler();
      self.postMessage({ type: 'ready' });
      return;
    }
    if (msg.type === 'run') {
      const c = await ensureCompiler();
      const result = await c.run(msg.code, msg.input || '');
      self.postMessage({ type: 'result', id: msg.id, result });
    }
  } catch (err) {
    self.postMessage({ type: 'error', id: msg.id, error: String(err && err.message || err) });
  }
});
