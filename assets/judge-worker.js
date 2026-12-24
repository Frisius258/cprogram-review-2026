/* 静态判题 Worker：在浏览器内加载 clang-wasm 并编译、运行 C 程序。 */
importScripts('clang-wasm.global.js');

let compiler = null;
let compilerPromise = null;

function assetBaseUrl() {
  // GitHub Pages 对 28 MB 左右的编译器资源限速明显，公开站改用同仓库的 jsDelivr 镜像；
  // 本地服务和其他部署方式仍读取本站 clang/ 目录，避免外部依赖影响本地开发。
  if (self.location.hostname === 'frisius258.github.io') {
    return 'https://gcore.jsdelivr.net/gh/Frisius258/cprogram-review-2026@main/clang/';
  }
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
