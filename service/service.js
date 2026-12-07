'use strict';
// Tizen 5.0 <tizen:service> embedded proxy for MagentaTV.
// Runs on the TV's built-in Node.js runtime at http://127.0.0.2:8080
// Uses pre-transpiled cache in ./cache (built on PC with esbuild --target=chrome63)
// and pure-JS fallbacks for any uncached scripts.

var http = require('http');
var https = require('https');
var fs = require('fs');
var path = require('path');
var crypto = require('crypto');
var zlib = require('zlib');
var urlMod = require('url');

var HOST = process.env.MTV_PROXY_HOST || '127.0.0.2';
var PORT = parseInt(process.env.MTV_PROXY_PORT || '18080', 10);
var UPSTREAM_HOST = 'magentatv.pl';
var TARGET = 'chrome63';
var FIX_VERSION = 'v2-unicode-props';
var CACHE_DIR = path.join(__dirname, 'cache');
var POLYFILLS_PATH = path.join(__dirname, 'polyfills.js');

var urlManifest = {};
try {
  urlManifest = JSON.parse(bufToStr(fs.readFileSync(path.join(CACHE_DIR, 'manifest.json'))));
} catch (e) {}

function bufToStr(b) {
  if (typeof b === 'string') return b;
  if (!b) return '';
  try { return b.toString(); } catch (e) {}
  var out = '', i = 0, len = b.length;
  while (i < len) {
    var c = b[i++];
    if (c < 128) { out += String.fromCharCode(c); }
    else if (c > 191 && c < 224) { out += String.fromCharCode(((c & 31) << 6) | (b[i++] & 63)); }
    else if (c > 239 && c < 365) {
      var u = (((c & 7) << 18) | ((b[i++] & 63) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63)) - 0x10000;
      out += String.fromCharCode(0xD800 + (u >> 10), 0xDC00 + (u & 1023));
    } else {
      out += String.fromCharCode(((c & 15) << 12) | ((b[i++] & 63) << 6) | (b[i++] & 63));
    }
  }
  return out;
}

function strToBuf(s) {
  try { if (typeof Buffer.from === 'function') return Buffer.from(s); } catch (e) {}
  try { return new Buffer(s); } catch (e2) {}
  var bytes = [];
  for (var i = 0; i < s.length; i++) {
    var code = s.charCodeAt(i);
    if (code < 0x80) bytes.push(code);
    else if (code < 0x800) bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
    else if (code < 0xd800 || code >= 0xe000) bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    else {
      i++;
      code = 0x10000 + (((code & 0x3ff) << 10) | (s.charCodeAt(i) & 0x3ff));
      bytes.push(0xf0 | (code >> 18), 0x80 | ((code >> 12) & 0x3f), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    }
  }
  return new Buffer(bytes);
}

var polyfillsCache = null;
function getPolyfills() {
  if (!polyfillsCache) {
    polyfillsCache = bufToStr(fs.readFileSync(POLYFILLS_PATH));
  }
  return polyfillsCache;
}

var STRIP_RESPONSE_HEADERS = {
  'content-security-policy': 1,
  'content-security-policy-report-only': 1,
  'x-frame-options': 1,
  'cross-origin-opener-policy': 1,
  'cross-origin-resource-policy': 1,
  'cross-origin-embedder-policy': 1,
  'strict-transport-security': 1,
  'content-length': 1,
  'content-encoding': 1,
  'transfer-encoding': 1,
  'etag': 1,
  'last-modified': 1,
  'connection': 1
};

var API_STRIP_HEADERS = {
  'set-cookie': 1,
  'content-security-policy': 1,
  'x-frame-options': 1,
  'cross-origin-resource-policy': 1,
  'cross-origin-opener-policy': 1,
  'strict-transport-security': 1,
  'access-control-allow-origin': 1,
  'access-control-allow-credentials': 1,
  'connection': 1,
  'transfer-encoding': 1
};

function decode(buf, enc) {
  enc = (enc || '').toLowerCase();
  if (enc === 'gzip') return zlib.gunzipSync(buf);
  if (enc === 'deflate') return zlib.inflateSync(buf);
  return buf;
}

function pad4(n) {
  var s = n.toString(16).toUpperCase();
  while (s.length < 4) s = '0' + s;
  return '\\u' + s;
}
function rangeStr(a, b) {
  return (b === undefined || a === b) ? pad4(a) : pad4(a) + '-' + pad4(b);
}
function classOf(list) {
  return list.map(function (r) { return rangeStr(r[0], r[1]); }).join('');
}
var WHITE_SPACE = classOf([[9, 13], [32], [0x85], [0xA0], [0x1680], [0x2000, 0x200A], [0x2028], [0x2029], [0x202F], [0x205F], [0x3000]]);
var PATTERN_SYNTAX = classOf([[0x21, 0x2F], [0x3A, 0x40], [0x5B, 0x5E], [0x60], [0x7B, 0x7E], [0xA1, 0xA7], [0xA9], [0xAB, 0xAC], [0xAE], [0xB0, 0xB1], [0xB6], [0xBB], [0xBF], [0xD7], [0xF7], [0x2010, 0x2027], [0x2030, 0x203E], [0x2041, 0x2053], [0x2055, 0x205E], [0x2190, 0x245F], [0x2500, 0x2775], [0x2794, 0x2BFF], [0x2E00, 0x2E7F], [0x3001, 0x3003], [0x3008, 0x3020], [0x3030], [0xFD3E], [0xFD3F], [0xFE45], [0xFE46]]);

function fixUnicodeProps(code) {
  var props = { White_Space: WHITE_SPACE, Pattern_Syntax: PATTERN_SYNTAX };
  var out = code;
  var names = Object.keys(props);
  for (var i = 0; i < names.length; i++) {
    var name = names[i];
    var cls = props[name];
    out = out.split('\\\\p{' + name + '}').join(cls.replace(/\\/g, '\\\\'));
    out = out.split('\\p{' + name + '}').join(cls);
  }
  return out;
}

function getCachedOrFallbackJs(code) {
  var key = crypto.createHash('sha1').update(TARGET + FIX_VERSION + '\n' + code).digest('hex');
  var file = path.join(CACHE_DIR, key + '.js');
  if (fs.existsSync(file)) {
    return bufToStr(fs.readFileSync(file));
  }
  // Pure-JS fallback if an uncached chunk appears
  var out = fixUnicodeProps(code);
  out = out.replace(/\bcatch\s*\{/g, 'catch(_e){');
  return out;
}

function withWorkerPolyfills(code, url) {
  var cleanUrl = url.split('?')[0];
  if (!/worker/i.test(cleanUrl)) return code;
  return getPolyfills() + '\n;\n' + code;
}

function rewriteHtml(html, base) {
  html = html.replace(/<head([^>]*)>/i, '<head$1><script src="/__polyfills.js"></script>');
  html = html.replace(/<script\b[^>]*\btype="module"[^>]*>[\s\S]*?<\/script>/gi, '');
  html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, '');
  html = html.replace(/<script\b([^>]*?)\s+nomodule\b([^>]*)>/gi, '<script$1$2>');
  html = html.replace(/<script\b[^>]*src="[^"]*ruxitagentjs[^"]*"[^>]*><\/script>/gi, '');
  html = html.replace(/<meta\b[^>]*http-equiv=["']content-security-policy["'][^>]*>/gi, '');
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, function (m, attrs, body) {
    if (/\bsrc=/.test(attrs) || /type="application\/(ld\+)?json"/i.test(attrs) || !body.trim()) return m;
    return '<script' + attrs + '>' + getCachedOrFallbackJs(body) + '</script>';
  });
  html = html.split('https://' + UPSTREAM_HOST).join(base);
  html = html.split('https://www.' + UPSTREAM_HOST).join(base);
  return html;
}

function rewriteCookie(c) {
  return c.replace(/;\s*Domain=[^;]*/i, '').replace(/;\s*Secure/i, '').replace(/;\s*SameSite=None/i, '; SameSite=Lax');
}

var PRIVATE_HOST = /^(localhost$|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.|\[?::1\]?$)/i;
var cookieJar = {};
var REQ_DROP = {
  host: 1, origin: 1, referer: 1, cookie: 1, connection: 1, 'accept-encoding': 1,
  'x-forwarded-for': 1, 'x-forwarded-proto': 1, 'x-forwarded-host': 1,
  'sec-fetch-site': 1, 'sec-fetch-mode': 1, 'sec-fetch-dest': 1
};

function storeCookies(host, setCookie) {
  if (!setCookie) return;
  if (!cookieJar[host]) cookieJar[host] = {};
  var jar = cookieJar[host];
  var list = Array.isArray(setCookie) ? setCookie : [setCookie];
  for (var i = 0; i < list.length; i++) {
    var parts = list[i].split(';');
    var eq = parts[0].indexOf('=');
    if (eq < 1) continue;
    var name = parts[0].slice(0, eq).trim();
    var value = parts[0].slice(eq + 1).trim();
    var attrs = parts.slice(1).join(';');
    var maxAge = /max-age=(-?\d+)/i.exec(attrs);
    var expired = (maxAge && parseInt(maxAge[1], 10) <= 0) || value === '';
    if (expired) delete jar[name];
    else jar[name] = value;
  }
}

function cookieHeader(host) {
  var jar = cookieJar[host];
  if (!jar) return '';
  var keys = Object.keys(jar);
  if (!keys.length) return '';
  return keys.map(function (k) { return k + '=' + jar[k]; }).join('; ');
}

function proxiedUrl(base, absolute) {
  try {
    var u = urlMod.parse(absolute);
    if (u.host === UPSTREAM_HOST || u.host === 'www.' + UPSTREAM_HOST) {
      return base + (u.path || '/');
    }
    if (u.protocol && u.host) {
      return base + '/__p/' + u.protocol.slice(0, -1) + '/' + u.host + (u.path || '/');
    }
  } catch (e) {}
  return absolute;
}

function handleExternal(req, res, base) {
  var m = /^\/__p\/(https?)\/([^/]+)(\/[^]*)?$/.exec(req.url);
  if (!m) { res.writeHead(400); res.end('bad proxy path'); return; }
  var proto = m[1], host = m[2], pathAndQuery = m[3] || '/';
  var hostname = host.replace(/:\d+$/, '');
  if (PRIVATE_HOST.test(hostname)) { res.writeHead(403); res.end('blocked host'); return; }

  var headers = {};
  var rKeys = Object.keys(req.headers);
  for (var i = 0; i < rKeys.length; i++) {
    var k = rKeys[i];
    if (!REQ_DROP[k] && k.indexOf('sec-') !== 0) headers[k] = req.headers[k];
  }
  headers.host = host;
  headers.origin = 'https://' + UPSTREAM_HOST;
  headers.referer = 'https://' + UPSTREAM_HOST + '/';
  var ck = cookieHeader(host);
  if (ck) headers.cookie = ck;

  var portMatch = /:(\d+)$/.exec(host);
  var port = portMatch ? parseInt(portMatch[1], 10) : (proto === 'http' ? 80 : 443);
  var mod = proto === 'http' ? http : https;

  var reqOpts = { host: hostname, port: port, method: req.method, path: pathAndQuery, headers: headers };
  if (proto === 'https') reqOpts.rejectUnauthorized = false;
  var up = mod.request(reqOpts, function (ur) {
    storeCookies(host, ur.headers['set-cookie']);
    var out = {};
    var uKeys = Object.keys(ur.headers);
    for (var j = 0; j < uKeys.length; j++) {
      var hk = uKeys[j];
      if (API_STRIP_HEADERS[hk]) continue;
      out[hk] = ur.headers[hk];
    }
    if (out.location) {
      try {
        out.location = proxiedUrl(base, urlMod.resolve(proto + '://' + host + pathAndQuery, String(out.location)));
      } catch (e) {}
    }
    out['access-control-allow-origin'] = '*';
    res.writeHead(ur.statusCode, out);
    ur.pipe(res);
  });
  up.on('error', function (e) {
    if (!res.headersSent) res.writeHead(502);
    res.end('upstream error: ' + e.message);
  });
  req.pipe(up);
}

var server = null;

function startProxy() {
  if (server) return;
  server = http.createServer(function (req, res) {
    if (req.url.split('?')[0] === '/__polyfills.js') {
      res.writeHead(200, { 'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store' });
      res.end(getPolyfills());
      return;
    }
    if (req.url.split('?')[0] === '/__ping') {
      res.writeHead(200, { 'content-type': 'text/plain', 'access-control-allow-origin': '*', 'cache-control': 'no-store' });
      res.end('ok');
      return;
    }
    var cleanPath = req.url.split('?')[0];
    if (urlManifest[cleanPath]) {
      var cachedPath = path.join(CACHE_DIR, urlManifest[cleanPath]);
      if (fs.existsSync(cachedPath)) {
        var cachedJs = withWorkerPolyfills(bufToStr(fs.readFileSync(cachedPath)), req.url);
        var cachedBuf = strToBuf(cachedJs);
        res.writeHead(200, {
          'content-type': 'text/javascript; charset=utf-8',
          'content-length': cachedBuf.length,
          'access-control-allow-origin': '*',
          'cache-control': 'no-cache'
        });
        res.end(cachedBuf);
        return;
      }
    }
    var base = 'http://' + (req.headers.host || (HOST + ':' + PORT));
    if (req.url.indexOf('/__p/') === 0) {
      handleExternal(req, res, base);
      return;
    }

    var headers = {};
    var rKeys = Object.keys(req.headers);
    for (var i = 0; i < rKeys.length; i++) {
      headers[rKeys[i]] = req.headers[rKeys[i]];
    }
    headers.host = UPSTREAM_HOST;
    headers['accept-encoding'] = 'gzip, deflate';
    if (headers.origin) headers.origin = 'https://' + UPSTREAM_HOST;
    if (headers.referer) headers.referer = headers.referer.replace(base, 'https://' + UPSTREAM_HOST);

    var up = https.request({ host: UPSTREAM_HOST, port: 443, method: req.method, path: req.url, headers: headers, rejectUnauthorized: false }, function (ur) {
      var type = String(ur.headers['content-type'] || '');
      var isHtml = /text\/html/i.test(type);
      var isJs = /javascript|ecmascript/i.test(type) || /\.js(\?|$)/.test(req.url);
      var outHeaders = {};
      var uKeys = Object.keys(ur.headers);
      for (var j = 0; j < uKeys.length; j++) {
        var k = uKeys[j];
        if (STRIP_RESPONSE_HEADERS[k]) continue;
        if (k === 'set-cookie') {
          var sc = ur.headers[k];
          outHeaders[k] = (Array.isArray(sc) ? sc : [sc]).map(rewriteCookie);
          continue;
        }
        if (k === 'location') {
          outHeaders[k] = String(ur.headers[k])
            .replace('https://www.' + UPSTREAM_HOST, base)
            .replace('https://' + UPSTREAM_HOST, base);
          continue;
        }
        outHeaders[k] = ur.headers[k];
      }
      outHeaders['access-control-allow-origin'] = '*';

      if (!(isHtml || isJs) || ur.statusCode === 304 || req.method === 'HEAD') {
        if (ur.headers['content-encoding']) outHeaders['content-encoding'] = ur.headers['content-encoding'];
        if (ur.headers['content-length']) outHeaders['content-length'] = ur.headers['content-length'];
        res.writeHead(ur.statusCode, outHeaders);
        ur.pipe(res);
        return;
      }

      var chunks = [];
      ur.on('data', function (c) { chunks.push(c); });
      ur.on('end', function () {
        try {
          var body = bufToStr(decode(Buffer.concat(chunks), ur.headers['content-encoding']));
          body = isHtml ? rewriteHtml(body, base) : withWorkerPolyfills(getCachedOrFallbackJs(body), req.url);
          var buf = strToBuf(body);
          outHeaders['content-length'] = buf.length;
          outHeaders['cache-control'] = 'no-cache';
          res.writeHead(ur.statusCode, outHeaders);
          res.end(buf);
        } catch (e) {
          res.writeHead(502, { 'content-type': 'text/html; charset=utf-8' });
          res.end('<html><body style="background:#000;color:#fff;font-family:sans-serif;padding:40px;font-size:22px;"><h2>MagentaTV Proxy Error</h2><p>' + String(e.code || '') + ' ' + String(e.message) + '</p><pre style="font-size:15px;color:#ccc;white-space:pre-wrap;">' + String(e.stack || '') + '</pre></body></html>');
        }
      });
    });
    up.on('error', function (e) {
      if (!res.headersSent) {
        res.writeHead(502, { 'content-type': 'text/html; charset=utf-8' });
        res.end('<html><body style="background:#000;color:#fff;font-family:sans-serif;padding:40px;font-size:24px;"><h2>MagentaTV Upstream Error</h2><p>' + String(e.code || '') + ' ' + String(e.message) + '</p></body></html>');
      } else {
        res.end();
      }
    });
    req.pipe(up);
  });

  server.on('error', function (e) {
    console.log('[mtv-service] server error:', e.message);
  });

  server.listen(PORT, HOST, function () {
    console.log('[mtv-service] listening on http://' + HOST + ':' + PORT);
  });
}

function stopProxy() {
  if (server) {
    try { server.close(); } catch (e) {}
    server = null;
  }
}

module.exports.onStart = startProxy;
module.exports.onRequest = startProxy;
module.exports.onStop = stopProxy;

if (require.main === module) {
  startProxy();
}
