'use strict';
// LAN proxy: serves https://magentatv.pl to a Tizen 5.0 TV (Chromium 63).
// - transpiles all JavaScript down to Chrome 63 with esbuild (cached on disk)
// - drops <script type="module"> and removes "nomodule" so the SystemJS legacy path runs
// - strips CSP / frame / CORP headers and the Secure/Domain cookie attributes

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const zlib = require('zlib');
const esbuild = require('esbuild');

const PORT = parseInt(process.env.PORT || '8080', 10);
const UPSTREAM_HOST = process.env.UPSTREAM || 'magentatv.pl';
const TARGET = process.env.TARGET || 'chrome63';
const CACHE_DIR = path.join(__dirname, '.cache');
fs.mkdirSync(CACHE_DIR, { recursive: true });

const STRIP_RESPONSE_HEADERS = new Set([
  'content-security-policy', 'content-security-policy-report-only',
  'x-frame-options', 'cross-origin-opener-policy', 'cross-origin-resource-policy',
  'cross-origin-embedder-policy', 'strict-transport-security', 'content-length',
  'content-encoding', 'transfer-encoding', 'etag', 'last-modified', 'connection'
]);

function log(...a) { console.log(new Date().toISOString().slice(11, 19), ...a); }

function decode(buf, enc) {
  enc = (enc || '').toLowerCase();
  if (enc === 'gzip') return zlib.gunzipSync(buf);
  if (enc === 'br') return zlib.brotliDecompressSync(buf);
  if (enc === 'deflate') return zlib.inflateSync(buf);
  return buf;
}

// Chromium 63 has no \p{...} (added in Chrome 64). Replace the two properties the site uses
// with explicit code point ranges (official White_Space and Pattern_Syntax sets).
const U = (n) => '\\u' + n.toString(16).toUpperCase().padStart(4, '0');
const range = (a, b) => (b === undefined || a === b) ? U(a) : U(a) + '-' + U(b);
const WHITE_SPACE = [[9, 13], [32], [0x85], [0xA0], [0x1680], [0x2000, 0x200A], [0x2028], [0x2029], [0x202F], [0x205F], [0x3000]];
const PATTERN_SYNTAX = [[0x21, 0x2F], [0x3A, 0x40], [0x5B, 0x5E], [0x60], [0x7B, 0x7E], [0xA1, 0xA7], [0xA9], [0xAB, 0xAC], [0xAE], [0xB0, 0xB1], [0xB6], [0xBB], [0xBF], [0xD7], [0xF7], [0x2010, 0x2027], [0x2030, 0x203E], [0x2041, 0x2053], [0x2055, 0x205E], [0x2190, 0x245F], [0x2500, 0x2775], [0x2794, 0x2BFF], [0x2E00, 0x2E7F], [0x3001, 0x3003], [0x3008, 0x3020], [0x3030], [0xFD3E], [0xFD3F], [0xFE45], [0xFE46]];
const classOf = (list) => list.map((r) => range(r[0], r[1])).join('');
function fixUnicodeProps(code) {
  const props = { White_Space: classOf(WHITE_SPACE), Pattern_Syntax: classOf(PATTERN_SYNTAX) };
  let out = code;
  for (const [name, cls] of Object.entries(props)) {
    // inside JS string literals the backslashes are doubled: \\p{Name}
    out = out.split('\\\\p{' + name + '}').join(cls.replace(/\\/g, '\\\\'));
    // inside regex literals: \p{Name}
    out = out.split('\\p{' + name + '}').join(cls);
  }
  return out;
}

const FIX_VERSION = 'v2-unicode-props';

// Web Workers run in their own global scope and do not get the page polyfills.
function withWorkerPolyfills(code, url) {
  if (!/worker/i.test(url.split('?')[0])) return code;
  const poly = fs.readFileSync(path.join(__dirname, 'polyfills.js'), 'utf8');
  log('worker polyfills prepended to', url.split('?')[0]);
  return poly + '\n;\n' + code;
}

function transpileJs(code, label) {
  const key = crypto.createHash('sha1').update(TARGET + FIX_VERSION + '\n' + code).digest('hex');
  const file = path.join(CACHE_DIR, key + '.js');
  if (fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  try {
    const out = fixUnicodeProps(esbuild.transformSync(code, { target: TARGET, loader: 'js', legalComments: 'none', logLevel: 'silent' }).code);
    fs.writeFileSync(file, out);
    log('transpiled', label, code.length, '->', out.length);
    return out;
  } catch (e) {
    log('TRANSPILE FAILED', label, String(e.message).split('\n')[0]);
    return code; // fall back to original
  }
}

function rewriteHtml(html, base) {
  // runtime polyfills must run before anything else
  html = html.replace(/<head([^>]*)>/i, '<head$1><script src="/__polyfills.js"></script>');
  // modern bundle cannot run on Chromium 63: drop module scripts and modulepreload
  html = html.replace(/<script\b[^>]*\btype="module"[^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, '');
  // force the legacy (SystemJS) path to run
  html = html.replace(/<script\b([^>]*?)\s+nomodule\b([^>]*)>/gi, '<script$1$2>');
  // Dynatrace agent is blocked by CSP upstream and not needed
  html = html.replace(/<script\b[^>]*src="[^"]*ruxitagentjs[^"]*"[^>]*><\/script>/gi, '');
  // CSP via meta
  html = html.replace(/<meta\b[^>]*http-equiv=["']content-security-policy["'][^>]*>/gi, '');
  // transpile inline scripts too (ld+json and src scripts are left alone)
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m, attrs, body) => {
    if (/\bsrc=/.test(attrs) || /type="application\/(ld\+)?json"/i.test(attrs) || !body.trim()) return m;
    return '<script' + attrs + '>' + transpileJs(body, 'inline-script') + '</script>';
  });
  // absolute upstream references -> proxy
  html = html.split('https://' + UPSTREAM_HOST).join(base);
  html = html.split('https://www.' + UPSTREAM_HOST).join(base);
  return html;
}

function rewriteCookie(c) {
  return c.replace(/;\s*Domain=[^;]*/i, '').replace(/;\s*Secure/i, '').replace(/;\s*SameSite=None/i, '; SameSite=Lax');
}

// ---------- cross-origin API proxying: /__p/<http|https>/<host>/<path> ----------
const PRIVATE_HOST = /^(localhost$|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[?::1\]?$)/i;
const cookieJar = new Map(); // host -> Map(name -> value)
const REQ_DROP = new Set(['host', 'origin', 'referer', 'cookie', 'connection', 'accept-encoding', 'x-forwarded-for', 'x-forwarded-proto', 'x-forwarded-host', 'sec-fetch-site', 'sec-fetch-mode', 'sec-fetch-dest']);

function storeCookies(host, setCookie) {
  if (!setCookie) return;
  let jar = cookieJar.get(host);
  if (!jar) { jar = new Map(); cookieJar.set(host, jar); }
  [].concat(setCookie).forEach((c) => {
    const parts = c.split(';');
    const eq = parts[0].indexOf('=');
    if (eq < 1) return;
    const name = parts[0].slice(0, eq).trim(), value = parts[0].slice(eq + 1).trim();
    const attrs = parts.slice(1).join(';');
    const maxAge = /max-age=(-?\d+)/i.exec(attrs);
    const expired = (maxAge && parseInt(maxAge[1], 10) <= 0) || value === '';
    if (expired) jar.delete(name); else jar.set(name, value);
  });
}

function cookieHeader(host) {
  const jar = cookieJar.get(host);
  if (!jar || !jar.size) return '';
  return Array.from(jar.entries()).map((kv) => kv[0] + '=' + kv[1]).join('; ');
}

function proxiedUrl(base, absolute) {
  try {
    const u = new URL(absolute);
    if (u.host === UPSTREAM_HOST || u.host === 'www.' + UPSTREAM_HOST) return base + u.pathname + u.search;
    return base + '/__p/' + u.protocol.slice(0, -1) + '/' + u.host + u.pathname + u.search;
  } catch (e) { return absolute; }
}

function handleExternal(req, res, base) {
  const m = /^\/__p\/(https?)\/([^/]+)(\/[^]*)?$/.exec(req.url);
  if (!m) { res.writeHead(400); res.end('bad proxy path'); return; }
  const proto = m[1], host = m[2], pathAndQuery = m[3] || '/';
  const hostname = host.replace(/:\d+$/, '');
  if (PRIVATE_HOST.test(hostname)) { res.writeHead(403); res.end('blocked host'); return; }
  const headers = {};
  for (const [k, v] of Object.entries(req.headers)) { if (!REQ_DROP.has(k) && !k.startsWith('sec-')) headers[k] = v; }
  headers.host = host;
  headers.origin = 'https://' + UPSTREAM_HOST;
  headers.referer = 'https://' + UPSTREAM_HOST + '/';
  const ck = cookieHeader(host);
  if (ck) headers.cookie = ck;
  const mod = proto === 'http' ? http : https;
  const up = mod.request({ host: hostname, port: /:(\d+)$/.exec(host) ? parseInt(/:(\d+)$/.exec(host)[1], 10) : (proto === 'http' ? 80 : 443), method: req.method, path: pathAndQuery, headers }, (ur) => {
    storeCookies(host, ur.headers['set-cookie']);
    const out = {};
    for (const [k, v] of Object.entries(ur.headers)) {
      if (['set-cookie', 'content-security-policy', 'x-frame-options', 'cross-origin-resource-policy', 'cross-origin-opener-policy', 'strict-transport-security', 'access-control-allow-origin', 'access-control-allow-credentials', 'connection', 'transfer-encoding'].indexOf(k) !== -1) continue;
      out[k] = v;
    }
    if (out.location) { try { out.location = proxiedUrl(base, new URL(out.location, proto + '://' + host + pathAndQuery).href); } catch (e) {} }
    out['access-control-allow-origin'] = '*';
    if (ur.statusCode >= 400) {
      // log error bodies and the request header names we sent, to diagnose upstream rejections
      const chunks = [];
      ur.on('data', (c) => chunks.push(c));
      ur.on('end', () => {
        const buf = Buffer.concat(chunks);
        let text = '';
        try { text = decode(buf, ur.headers['content-encoding']).toString('utf8').slice(0, 400); } catch (e) { text = '<undecodable>'; }
        log('API ERROR', ur.statusCode, req.method, host + pathAndQuery.slice(0, 110));
        log('  sent headers:', Object.keys(headers).join(','));
        log('  body:', text || '<empty>');
        res.writeHead(ur.statusCode, out);
        res.end(buf);
      });
      return;
    }
    res.writeHead(ur.statusCode, out);
    ur.pipe(res);
    log('API', req.method, ur.statusCode, host + pathAndQuery.slice(0, 70));
  });
  up.on('error', (e) => { log('API UPSTREAM ERROR', host, e.message); if (!res.headersSent) { res.writeHead(502); } res.end('upstream error: ' + e.message); });
  req.pipe(up);
}

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/__p/')) {
    return handleExternal(req, res, 'http://' + (req.headers.host || ('localhost:' + PORT)));
  }
  if (req.url.split('?')[0] === '/__polyfills.js') {
    res.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store' });
    res.end(fs.readFileSync(path.join(__dirname, 'polyfills.js')));
    return;
  }
  if (req.url === '/__ping') {
    res.writeHead(200, { 'content-type': 'text/plain', 'access-control-allow-origin': '*', 'cache-control': 'no-store' });
    res.end('ok');
    return;
  }
  const base = 'http://' + (req.headers.host || ('localhost:' + PORT));
  const headers = Object.assign({}, req.headers);
  headers.host = UPSTREAM_HOST;
  headers['accept-encoding'] = 'gzip, deflate';
  if (headers.origin) headers.origin = 'https://' + UPSTREAM_HOST;
  if (headers.referer) headers.referer = headers.referer.replace(base, 'https://' + UPSTREAM_HOST);

  const up = https.request({ host: UPSTREAM_HOST, port: 443, method: req.method, path: req.url, headers }, (ur) => {
    const type = String(ur.headers['content-type'] || '');
    const isHtml = /text\/html/i.test(type);
    const isJs = /javascript|ecmascript/i.test(type) || /\.js(\?|$)/.test(req.url);
    const outHeaders = {};
    for (const [k, v] of Object.entries(ur.headers)) {
      if (STRIP_RESPONSE_HEADERS.has(k)) continue;
      if (k === 'set-cookie') { outHeaders[k] = [].concat(v).map(rewriteCookie); continue; }
      if (k === 'location') { outHeaders[k] = String(v).replace('https://www.' + UPSTREAM_HOST, base).replace('https://' + UPSTREAM_HOST, base); continue; }
      outHeaders[k] = v;
    }
    outHeaders['access-control-allow-origin'] = '*';

    if (!(isHtml || isJs) || ur.statusCode === 304 || req.method === 'HEAD') {
      res.writeHead(ur.statusCode, Object.assign({}, outHeaders, ur.headers['content-encoding'] ? { 'content-encoding': ur.headers['content-encoding'] } : {}, ur.headers['content-length'] ? { 'content-length': ur.headers['content-length'] } : {}));
      ur.pipe(res);
      return;
    }
    const chunks = [];
    ur.on('data', (c) => chunks.push(c));
    ur.on('end', () => {
      try {
        let body = decode(Buffer.concat(chunks), ur.headers['content-encoding']).toString('utf8');
        body = isHtml ? rewriteHtml(body, base) : withWorkerPolyfills(transpileJs(body, req.url.split('?')[0]), req.url);
        const buf = Buffer.from(body, 'utf8');
        outHeaders['content-length'] = buf.length;
        outHeaders['cache-control'] = 'no-cache';
        res.writeHead(ur.statusCode, outHeaders);
        res.end(buf);
        log(req.method, ur.statusCode, req.url.slice(0, 90));
      } catch (e) {
        log('ERROR', req.url, e.message);
        res.writeHead(502); res.end('proxy error: ' + e.message);
      }
    });
  });
  up.on('error', (e) => { log('UPSTREAM ERROR', req.url, e.message); res.writeHead(502); res.end('upstream error: ' + e.message); });
  req.pipe(up);
});

server.listen(PORT, '0.0.0.0', () => {
  log('MagentaTV Tizen5 proxy on http://0.0.0.0:' + PORT + ' -> https://' + UPSTREAM_HOST + ' (target ' + TARGET + ')');
});
