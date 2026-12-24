/* 本地电子书服务器 + C 语言判题
   运行：node ebook/server.mjs
   访问：http://127.0.0.1:4173
   判题只用本机 gcc，监听 127.0.0.1，不对外网开放。 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = __dirname;
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '127.0.0.1';
const JUDGE_DIR = path.join(ROOT, '.judge');
const DATA_DIR = path.join(ROOT, 'judge-data');

fs.mkdirSync(JUDGE_DIR, { recursive: true });

let judgeData = null;
try {
  const problems = [];
  for (const name of fs.readdirSync(DATA_DIR).sort()) {
    if (!name.endsWith('.json.gz')) continue;
    const obj = JSON.parse(gunzipSync(fs.readFileSync(path.join(DATA_DIR, name))).toString('utf8'));
    if (Array.isArray(obj.problems)) problems.push(...obj.problems);
  }
  if (!problems.length) throw new Error('judge-data 为空');
  judgeData = { version: 1, problems };
} catch (e) {
  console.error('[judge] cannot read judge-data:', e.message);
}

function hasGcc() {
  try {
    const r = spawnSync('gcc', ['--version'], { stdio: 'ignore', timeout: 5000 });
    return r.status === 0;
  } catch {
    return false;
  }
}
const GCC_OK = hasGcc();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.gz': 'application/gzip',
  '.wasm': 'application/wasm',
  '.c': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, {
    'Content-Type': type,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

function readBody(req, limit = 300 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('request body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function normalize(s) {
  return String(s)
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/g, ''))
    .join('\n')
    .replace(/\n+$/g, '');
}

function runProcess(command, args, { cwd, inputFile, timeout = 1000, stdoutFile, stderrFile }) {
  const inFd = fs.openSync(inputFile, 'r');
  const outFd = fs.openSync(stdoutFile, 'w');
  const errFd = fs.openSync(stderrFile, 'w');
  let result;
  try {
    result = spawnSync(command, args, {
      cwd,
      stdio: [inFd, outFd, errFd],
      timeout,
      killSignal: 'SIGKILL',
      windowsHide: true
    });
  } finally {
    try { fs.closeSync(inFd); } catch {}
    try { fs.closeSync(outFd); } catch {}
    try { fs.closeSync(errFd); } catch {}
  }
  return {
    status: result.status,
    signal: result.signal,
    errorCode: result.error ? result.error.code : null,
    errorMessage: result.error ? result.error.message : null
  };
}

function ensureProblem() {
  if (!judgeData || !Array.isArray(judgeData.problems)) {
    throw new Error('judge data unavailable');
  }
}

function judge(problemId, code, mode) {
  ensureProblem();
  if (!/^[a-z0-9_-]{1,30}$/i.test(problemId)) throw new Error('bad problem id');
  if (typeof code !== 'string' || !code.trim()) throw new Error('empty code');
  if (code.length > 120000) throw new Error('code too long');
  const problem = judgeData.problems.find((p) => p.id === problemId);
  if (!problem) throw new Error('unknown problem');

  const work = fs.mkdtempSync(path.join(JUDGE_DIR, `${problemId}-`));
  const src = path.join(work, 'main.c');
  const exe = path.join(work, process.platform === 'win32' ? 'main.exe' : 'main');
  fs.writeFileSync(src, code);

  const compileOut = path.join(work, 'compile.out');
  const compileErr = path.join(work, 'compile.err');
  fs.writeFileSync(path.join(work, 'empty.in'), '');
  const compileStatus = runProcess('gcc', ['-std=c11', '-O2', '-Wall', '-Wextra', '-o', exe, src], {
    cwd: work,
    inputFile: path.join(work, 'empty.in'),
    timeout: 15000,
    stdoutFile: compileOut,
    stderrFile: compileErr
  }).status;

  if (compileStatus !== 0) {
    let errText = '';
    try { errText = fs.readFileSync(compileErr, 'utf8'); } catch {}
    try { errText += fs.readFileSync(compileOut, 'utf8'); } catch {}
    return {
      ok: false,
      compileError: true,
      compileOutput: errText.slice(0, 6000),
      passed: 0,
      total: 0,
      verdicts: []
    };
  }

  const tests = (mode === 'sample' ? problem.tests.filter((t) => t.sample) : problem.tests);
  const verdicts = [];
  let passed = 0;

  tests.forEach((test, idx) => {
    const testDir = path.join(work, `t${idx}`);
    fs.mkdirSync(testDir, { recursive: true });
    for (const [name, content] of Object.entries(test.files || {})) {
      fs.writeFileSync(path.join(testDir, name), content);
    }
    const inputFile = path.join(testDir, '__stdin.txt');
    fs.writeFileSync(inputFile, test.input || '');
    const outFile = path.join(testDir, '__stdout.txt');
    const errFile = path.join(testDir, '__stderr.txt');

    const start = process.hrtime.bigint();
    const run = runProcess(exe, [], {
      cwd: testDir,
      inputFile,
      timeout: problem.timeLimitMs || 1000,
      stdoutFile: outFile,
      stderrFile: errFile
    });
    const timeMs = Number(process.hrtime.bigint() - start) / 1e6;
    let actual = '';
    let stderr = '';
    try { actual = fs.readFileSync(outFile, 'utf8'); } catch {}
    try { stderr = fs.readFileSync(errFile, 'utf8'); } catch {}

    let pass = run.status === 0 && !run.errorCode;
    if (pass) {
      pass = normalize(actual) === normalize(test.output);
    }
    if (pass && test.checkFiles) {
      for (const [name, expected] of Object.entries(test.checkFiles)) {
        try {
          const got = fs.readFileSync(path.join(testDir, name), 'utf8');
          if (normalize(got) !== normalize(expected)) { pass = false; break; }
        } catch {
          pass = false;
          break;
        }
      }
    }
    if (pass) passed++;
    const verdict = {
      index: idx,
      sample: !!test.sample,
      pass,
      exitCode: run.status,
      timeMs: Math.round(timeMs * 10) / 10,
      timedOut: run.errorCode === 'ETIMEDOUT'
    };
    if (!pass && /out of memory|cannot enlarge memory|maximum memory|memory grow|allocation failed|bad_alloc|cannot allocate memory/i.test(stderr)) verdict.mle = true;
    if (test.sample || !pass) {
      verdict.input = test.input || '';
      verdict.expected = test.output;
      verdict.actual = actual;
      if (stderr) verdict.stderr = stderr.slice(0, 2000);
    }
    if (test.checkFiles) {
      for (const [name, expected] of Object.entries(test.checkFiles)) {
        let got = '';
        try { got = fs.readFileSync(path.join(testDir, name), 'utf8'); } catch {}
        verdict.files = verdict.files || {};
        verdict.files[name] = {
          pass: normalize(got) === normalize(expected),
          expected: test.sample || !pass ? expected : undefined,
          actual: test.sample || !pass ? got : undefined
        };
      }
    }
    verdicts.push(verdict);
  });

  try { fs.rmSync(work, { recursive: true, force: true }); } catch { /* sandbox may deny delete */ }
  return {
    ok: true,
    compileError: false,
    passed,
    total: tests.length,
    verdicts
  };
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || HOST}`);
    const pathname = decodeURIComponent(url.pathname);

    if (pathname === '/api/health' && req.method === 'GET') {
      return send(res, 200, JSON.stringify({
        ok: true,
        gcc: GCC_OK,
        port: PORT,
        node: process.version,
        problems: judgeData ? judgeData.problems.map((p) => ({ id: p.id, tests: p.tests.length })) : []
      }));
    }

    if (pathname === '/api/judge' && req.method === 'POST') {
      if (!GCC_OK) {
        return send(res, 503, JSON.stringify({ ok: false, error: '未找到 gcc，无法判题' }));
      }
      let payload;
      try {
        payload = JSON.parse(await readBody(req));
      } catch (e) {
        return send(res, 400, JSON.stringify({ ok: false, error: '请求格式错误：' + e.message }));
      }
      try {
        const result = judge(String(payload.problemId || ''), String(payload.code || ''), payload.mode === 'sample' ? 'sample' : 'submit');
        return send(res, 200, JSON.stringify(result));
      } catch (e) {
        return send(res, 400, JSON.stringify({ ok: false, error: e.message }));
      }
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return send(res, 405, JSON.stringify({ ok: false, error: 'method not allowed' }));
    }

    let rel = pathname === '/' ? '/index.html' : pathname;
    const target = path.resolve(ROOT, '.' + rel);
    if (!target.startsWith(ROOT + path.sep) && target !== ROOT) {
      return send(res, 403, 'forbidden', 'text/plain; charset=utf-8');
    }
    let stat;
    try { stat = fs.statSync(target); } catch { return send(res, 404, 'not found', 'text/plain; charset=utf-8'); }
    if (stat.isDirectory()) {
      const idx = path.join(target, 'index.html');
      if (fs.existsSync(idx)) return serveFile(res, idx, req.method === 'HEAD');
      return send(res, 404, 'not found', 'text/plain; charset=utf-8');
    }
    return serveFile(res, target, req.method === 'HEAD');
  } catch (e) {
    console.error('[server]', e);
    return send(res, 500, JSON.stringify({ ok: false, error: 'internal error' }));
  }
});

function serveFile(res, file, headOnly = false) {
  const ext = path.extname(file).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  const body = fs.readFileSync(file);
  res.writeHead(200, {
    'Content-Type': type,
    'Content-Length': body.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(headOnly ? undefined : body);
}

server.listen(PORT, HOST, () => {
  console.log(`电子书已启动: http://${HOST}:${PORT}`);
  console.log(`判题服务: ${GCC_OK ? 'gcc 可用' : '未找到 gcc（判题不可用）'}`);
  if (!judgeData) console.log('警告: judge-data 不可用，判题不可用');
});

process.on('SIGINT', () => {
  console.log('\n正在关闭...');
  server.close(() => process.exit(0));
});
