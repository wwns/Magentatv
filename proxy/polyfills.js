/* Runtime polyfills for Chromium 63 (Tizen 5.0). ES5 syntax only. */
(function () {
  'use strict';
  var g = typeof window !== 'undefined' ? window : (typeof self !== 'undefined' ? self : this);

  function def(obj, name, value) {
    if (obj && !(name in obj)) {
      try { Object.defineProperty(obj, name, { value: value, writable: true, configurable: true, enumerable: false }); } catch (e) {}
    }
  }

  // globalThis (Chrome 71)
  if (typeof globalThis === 'undefined') {
    try { Object.defineProperty(g, 'globalThis', { value: g, writable: true, configurable: true, enumerable: false }); } catch (e) { g.globalThis = g; }
  }

  // queueMicrotask (71)
  if (typeof g.queueMicrotask !== 'function') {
    g.queueMicrotask = function (cb) { Promise.resolve().then(cb).catch(function (e) { setTimeout(function () { throw e; }); }); };
  }

  // requestIdleCallback (47 desktop only)
  if (typeof g.requestIdleCallback !== 'function') {
    g.requestIdleCallback = function (cb) {
      var start = Date.now();
      return setTimeout(function () { cb({ didTimeout: false, timeRemaining: function () { return Math.max(0, 50 - (Date.now() - start)); } }); }, 1);
    };
    g.cancelIdleCallback = function (id) { clearTimeout(id); };
  }

  // AggregateError (85)
  if (typeof g.AggregateError === 'undefined') {
    var AE = function AggregateError(errors, message) {
      var err = new Error(message);
      err.name = 'AggregateError';
      err.errors = Array.prototype.slice.call(errors || []);
      return err;
    };
    g.AggregateError = AE;
  }

  // Promise.allSettled (76), Promise.any (85)
  if (typeof Promise.allSettled !== 'function') {
    Promise.allSettled = function (items) {
      return Promise.all(Array.prototype.map.call(items, function (p) {
        return Promise.resolve(p).then(
          function (value) { return { status: 'fulfilled', value: value }; },
          function (reason) { return { status: 'rejected', reason: reason }; });
      }));
    };
  }
  if (typeof Promise.any !== 'function') {
    Promise.any = function (items) {
      return new Promise(function (resolve, reject) {
        var arr = Array.prototype.slice.call(items), errors = [], left = arr.length;
        if (!left) { reject(new g.AggregateError([], 'All promises were rejected')); return; }
        arr.forEach(function (p, i) {
          Promise.resolve(p).then(resolve, function (e) {
            errors[i] = e;
            if (--left === 0) { reject(new g.AggregateError(errors, 'All promises were rejected')); }
          });
        });
      });
    };
  }

  // String
  def(String.prototype, 'trimStart', String.prototype.trimLeft || function () { return this.replace(/^\s+/, ''); });
  def(String.prototype, 'trimEnd', String.prototype.trimRight || function () { return this.replace(/\s+$/, ''); });
  def(String.prototype, 'replaceAll', function (search, replacement) {
    if (search instanceof RegExp) {
      if (!search.global) { throw new TypeError('replaceAll must be called with a global RegExp'); }
      return this.replace(search, replacement);
    }
    var s = String(this), needle = String(search), out = '', idx = 0, pos;
    if (needle === '') { return s.split('').map(function (c) { return typeof replacement === 'function' ? replacement('', 0, s) + c : replacement + c; }).join('') + (typeof replacement === 'function' ? replacement('', s.length, s) : replacement); }
    while ((pos = s.indexOf(needle, idx)) !== -1) {
      var rep = typeof replacement === 'function' ? replacement(needle, pos, s) : String(replacement).replace(/\$&/g, needle);
      out += s.slice(idx, pos) + rep;
      idx = pos + needle.length;
    }
    return out + s.slice(idx);
  });
  def(String.prototype, 'matchAll', function (re) {
    var s = String(this);
    var rx = re instanceof RegExp ? new RegExp(re.source, re.flags.indexOf('g') === -1 ? re.flags + 'g' : re.flags) : new RegExp(re, 'g');
    var results = [], m;
    while ((m = rx.exec(s)) !== null) {
      results.push(m);
      if (m[0] === '') { rx.lastIndex++; }
    }
    var i = 0, it = { next: function () { return i < results.length ? { value: results[i++], done: false } : { value: undefined, done: true }; } };
    if (typeof Symbol !== 'undefined' && Symbol.iterator) { it[Symbol.iterator] = function () { return it; }; }
    return it;
  });

  // .at() (92)
  function at(n) {
    n = Math.trunc(n) || 0;
    if (n < 0) { n += this.length; }
    if (n < 0 || n >= this.length) { return undefined; }
    return this[n];
  }
  def(Array.prototype, 'at', at);
  def(String.prototype, 'at', function (n) {
    var s = String(this); n = Math.trunc(n) || 0; if (n < 0) { n += s.length; }
    return (n < 0 || n >= s.length) ? undefined : s.charAt(n);
  });
  ['Int8Array', 'Uint8Array', 'Uint8ClampedArray', 'Int16Array', 'Uint16Array', 'Int32Array', 'Uint32Array', 'Float32Array', 'Float64Array'].forEach(function (n) {
    if (g[n]) { def(g[n].prototype, 'at', at); }
  });

  // Array.flat / flatMap (69)
  def(Array.prototype, 'flat', function flat(depth) {
    depth = depth === undefined ? 1 : Number(depth);
    var out = [];
    (function walk(arr, d) {
      for (var i = 0; i < arr.length; i++) {
        if (!(i in arr)) { continue; }
        if (Array.isArray(arr[i]) && d > 0) { walk(arr[i], d - 1); } else { out.push(arr[i]); }
      }
    })(this, depth);
    return out;
  });
  def(Array.prototype, 'flatMap', function flatMap(cb, thisArg) {
    return Array.prototype.map.call(this, cb, thisArg).flat(1);
  });

  // Object.fromEntries (73), Object.hasOwn (93)
  if (typeof Object.fromEntries !== 'function') {
    Object.fromEntries = function (entries) {
      var obj = {};
      var iter = entries[Symbol.iterator] ? entries : Array.prototype.slice.call(entries);
      for (var e of iter) { obj[e[0]] = e[1]; }
      return obj;
    };
  }
  if (typeof Object.hasOwn !== 'function') {
    Object.hasOwn = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  }

  // URL.canParse (120)
  if (g.URL && typeof g.URL.canParse !== 'function') {
    g.URL.canParse = function (u, b) { try { new g.URL(u, b); return true; } catch (e) { return false; } };
  }

  // crypto.randomUUID (92)
  if (g.crypto && typeof g.crypto.randomUUID !== 'function') {
    g.crypto.randomUUID = function () {
      var b = new Uint8Array(16); g.crypto.getRandomValues(b);
      b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
      var h = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
      return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
    };
  }

  // WeakRef / FinalizationRegistry (84) - strong-reference stubs
  if (typeof g.WeakRef === 'undefined') {
    g.WeakRef = function WeakRef(t) { this._t = t; };
    g.WeakRef.prototype.deref = function () { return this._t; };
  }
  if (typeof g.FinalizationRegistry === 'undefined') {
    g.FinalizationRegistry = function FinalizationRegistry() {};
    g.FinalizationRegistry.prototype.register = function () {};
    g.FinalizationRegistry.prototype.unregister = function () {};
  }

  // AbortController / AbortSignal (66)
  if (typeof g.AbortController === 'undefined') {
    var Signal = function AbortSignal() {
      this.aborted = false; this.reason = undefined; this.onabort = null; this._l = [];
    };
    Signal.prototype.addEventListener = function (t, f) { if (t === 'abort') { this._l.push(f); } };
    Signal.prototype.removeEventListener = function (t, f) { this._l = this._l.filter(function (x) { return x !== f; }); };
    Signal.prototype.throwIfAborted = function () { if (this.aborted) { throw this.reason; } };
    Signal.abort = function (reason) { var s = new Signal(); s.aborted = true; s.reason = reason; return s; };
    var AC = function AbortController() { this.signal = new Signal(); };
    AC.prototype.abort = function (reason) {
      var s = this.signal; if (s.aborted) { return; }
      s.aborted = true;
      if (reason === undefined) { try { reason = new DOMException('The operation was aborted.', 'AbortError'); } catch (e) { reason = new Error('AbortError'); } }
      s.reason = reason;
      var ev = { type: 'abort', target: s };
      if (typeof s.onabort === 'function') { try { s.onabort(ev); } catch (e) {} }
      s._l.slice().forEach(function (f) { try { f.call(s, ev); } catch (e) {} });
    };
    g.AbortController = AC; g.AbortSignal = Signal;
  }

  // AbortSignal.timeout / AbortSignal.any (103 / 116)
  if (g.AbortSignal) {
    if (typeof g.AbortSignal.timeout !== 'function') {
      g.AbortSignal.timeout = function (ms) {
        var ac = new g.AbortController();
        setTimeout(function () {
          var err;
          try { err = new DOMException('The operation was timed out.', 'TimeoutError'); } catch (e) { err = new Error('TimeoutError'); err.name = 'TimeoutError'; }
          ac.abort(err);
        }, Number(ms) || 0);
        return ac.signal;
      };
    }
    if (typeof g.AbortSignal.any !== 'function') {
      g.AbortSignal.any = function (signals) {
        var ac = new g.AbortController();
        var list = Array.prototype.slice.call(signals || []);
        for (var i = 0; i < list.length; i++) {
          var s = list[i];
          if (!s) { continue; }
          if (s.aborted) { ac.abort(s.reason); break; }
          (function (sig) {
            if (sig.addEventListener) {
              sig.addEventListener('abort', function () { ac.abort(sig.reason); });
            }
          })(s);
        }
        return ac.signal;
      };
    }
  }

  // Request.prototype.signal (Chromium 63 Request has no .signal, causing React Router ue2 to crash on req.signal.aborted)
  if (typeof g.Request === 'function' && g.AbortController) {
    var NativeRequest = g.Request;
    if (!('signal' in NativeRequest.prototype)) {
      var WrappedRequest = function Request(input, init) {
        var req = new NativeRequest(input, init);
        if (!req.signal) {
          var sig = (init && init.signal) || (input && typeof input === 'object' && input.signal) || (new g.AbortController()).signal;
          try { Object.defineProperty(req, 'signal', { value: sig, configurable: true, enumerable: true }); } catch (e) { req.signal = sig; }
        }
        return req;
      };
      WrappedRequest.prototype = NativeRequest.prototype;
      g.Request = WrappedRequest;
      try {
        Object.defineProperty(NativeRequest.prototype, 'signal', {
          get: function () {
            if (!this._mtvSignal) { this._mtvSignal = (new g.AbortController()).signal; }
            return this._mtvSignal;
          },
          configurable: true
        });
      } catch (e) {}
    }
  }

  // ResizeObserver (64) - polling fallback
  if (typeof g.ResizeObserver === 'undefined') {
    g.ResizeObserver = function ResizeObserver(cb) {
      var targets = [], self = this, timer = null;
      function size(el) { var r = el.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; }
      function tick() {
        var entries = [];
        targets.forEach(function (t) {
          var s = size(t.el);
          if (s.w !== t.w || s.h !== t.h) {
            t.w = s.w; t.h = s.h;
            entries.push({ target: t.el, contentRect: { width: s.w, height: s.h, top: 0, left: 0, right: s.w, bottom: s.h, x: 0, y: 0 }, borderBoxSize: [{ inlineSize: s.w, blockSize: s.h }], contentBoxSize: [{ inlineSize: s.w, blockSize: s.h }] });
          }
        });
        if (entries.length) { try { cb(entries, self); } catch (e) {} }
      }
      this.observe = function (el) {
        if (!targets.some(function (t) { return t.el === el; })) { targets.push({ el: el, w: -1, h: -1 }); }
        if (!timer) { timer = setInterval(tick, 250); }
        setTimeout(tick, 0);
      };
      this.unobserve = function (el) { targets = targets.filter(function (t) { return t.el !== el; }); if (!targets.length && timer) { clearInterval(timer); timer = null; } };
      this.disconnect = function () { targets = []; if (timer) { clearInterval(timer); timer = null; } };
    };
  }

  // ---- route cross-origin XHR / fetch / EventSource / sendBeacon through the proxy (/__p/...) ----
  // The page is served from the proxy origin, so remote APIs (which only allow https://magentatv.pl)
  // are reached via same-origin paths and CORS never applies.
  (function () {
    var origin = g.location && g.location.origin;
    if (!origin) { return; }
    var direct = g.__MTV_DIRECT_HOSTS || [];
    function rewrite(url) {
      try {
        var raw = String(url);
        if (raw.indexOf('//') === 0) { raw = 'https:' + raw; } // protocol-relative: the real site is https
        var u = new g.URL(raw, g.location.href);
        if (u.origin === origin) { return url; }
        if (u.protocol !== 'http:' && u.protocol !== 'https:') { return url; }
        for (var i = 0; i < direct.length; i++) { if (u.hostname === direct[i]) { return url; } }
        return '/__p/' + u.protocol.slice(0, -1) + '/' + u.host + u.pathname + u.search;
      } catch (e) { return url; }
    }
    g.__mtvRewrite = rewrite;

    if (g.XMLHttpRequest) {
      var open = g.XMLHttpRequest.prototype.open;
      g.XMLHttpRequest.prototype.open = function (method, url) {
        var args = Array.prototype.slice.call(arguments);
        args[1] = rewrite(url);
        return open.apply(this, args);
      };
    }
    if (typeof g.fetch === 'function') {
      var nativeFetch = g.fetch;
      g.fetch = function (input, init) {
        try {
          if (typeof input === 'string' || (g.URL && input instanceof g.URL)) {
            input = rewrite(String(input));
          } else if (input && typeof input.url === 'string') {
            var nu = rewrite(input.url);
            if (nu !== input.url) { input = new g.Request(nu, input); }
          }
        } catch (e) {}
        return nativeFetch.call(this, input, init);
      };
    }
    if (typeof g.EventSource === 'function') {
      var NativeES = g.EventSource;
      g.EventSource = function (url, cfg) { return new NativeES(rewrite(url), cfg); };
      g.EventSource.prototype = NativeES.prototype;
    }
    if (g.navigator && typeof g.navigator.sendBeacon === 'function') {
      var nativeBeacon = g.navigator.sendBeacon;
      g.navigator.sendBeacon = function (url, data) { return nativeBeacon.call(g.navigator, rewrite(url), data); };
    }
  })();

  // ---- D-pad navigation fallback (Tizen remote) ----
  // The site is focus driven (React onKeyDown on rails) but never gives anything an initial focus on a TV,
  // so arrow keys only scroll the page. If the page did not handle a key, move focus spatially ourselves.
  if (typeof document !== 'undefined' && document.addEventListener) {
    (function () {
      var DEBUG = !!g.__MTV_DEBUG;
      var SELECTOR = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), ' +
        '[tabindex]:not([tabindex="-1"]), [role="button"], [role="link"], [role="tab"], [role="menuitem"], [role="option"]';
      var NATIVE_ACTIVATE = { A: 1, BUTTON: 1, INPUT: 1, SELECT: 1, TEXTAREA: 1, SUMMARY: 1 };
      var DIRS = { 37: 'left', 38: 'up', 39: 'right', 40: 'down' };
      var activeBefore = null;

      function addStyle() {
        if (document.getElementById('mtv-focus-style')) { return; }
        var st = document.createElement('style');
        st.id = 'mtv-focus-style';
        st.textContent = '*:focus{outline:4px solid #e20074 !important;outline-offset:3px !important;}';
        (document.head || document.documentElement).appendChild(st);
      }
      if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', addStyle); } else { addStyle(); }

      function isVisible(el) {
        var r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) { return false; }
        if (r.bottom <= 0 || r.top >= g.innerHeight || r.right <= 0 || r.left >= g.innerWidth) { return false; }
        var cs = g.getComputedStyle(el);
        return cs.visibility !== 'hidden' && cs.display !== 'none' && cs.opacity !== '0';
      }

      function candidates() {
        var all = Array.prototype.slice.call(document.querySelectorAll(SELECTOR)).filter(isVisible);
        // keep leaf-most elements (drop containers that hold another candidate)
        return all.filter(function (el) {
          for (var i = 0; i < all.length; i++) { if (all[i] !== el && el.contains(all[i])) { return false; } }
          return true;
        });
      }

      function overlap(a1, a2, b1, b2) { return Math.min(a2, b2) - Math.max(a1, b1); }

      function pick(cur, list, dir) {
        var c = cur.getBoundingClientRect(), best = null, bestScore = Infinity;
        var ccx = c.left + c.width / 2, ccy = c.top + c.height / 2;
        list.forEach(function (el) {
          if (el === cur || el.contains(cur) || cur.contains(el)) { return; }
          var r = el.getBoundingClientRect(), rcx = r.left + r.width / 2, rcy = r.top + r.height / 2;
          var prim, sec, TOL = 8;
          // candidate must lie beyond the current element's edge in the move direction
          if (dir === 'left' && r.right > c.left + TOL) { return; }
          if (dir === 'right' && r.left < c.right - TOL) { return; }
          if (dir === 'up' && r.bottom > c.top + TOL) { return; }
          if (dir === 'down' && r.top < c.bottom - TOL) { return; }
          if (dir === 'left' || dir === 'right') {
            prim = dir === 'right' ? Math.max(0, r.left - c.right) : Math.max(0, c.left - r.right);
            sec = overlap(c.top, c.bottom, r.top, r.bottom) > 0 ? 0 : Math.abs(rcy - ccy);
          } else {
            prim = dir === 'down' ? Math.max(0, r.top - c.bottom) : Math.max(0, c.top - r.bottom);
            sec = overlap(c.left, c.right, r.left, r.right) > 0 ? 0 : Math.abs(rcx - ccx);
          }
          var score = prim + sec * 2.5;
          if (score < bestScore) { bestScore = score; best = el; }
        });
        return best;
      }

      function focusEl(el) {
        if (!el) { return false; }
        try { el.focus(); } catch (e) {}
        if (document.activeElement !== el) { el.setAttribute('tabindex', '-1'); try { el.focus(); } catch (e2) {} }
        try { el.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e3) {}
        if (DEBUG) { console.log('[mtv] focus ->', el.tagName + (el.id ? '#' + el.id : ''), (el.className && el.className.split ? el.className.split(' ')[0] : '')); }
        return document.activeElement === el;
      }

      var lastBackTs = 0;
      var toastTimer = null;

      function showToast(msg) {
        var el = document.getElementById('mtv-toast');
        if (!el) {
          el = document.createElement('div');
          el.id = 'mtv-toast';
          el.style.cssText = 'position:fixed;bottom:48px;left:50%;transform:translateX(-50%);background:rgba(20,20,20,0.92);color:#fff;border:2px solid #e20074;border-radius:8px;padding:12px 24px;font-size:22px;z-index:2147483647;pointer-events:none;';
          (document.body || document.documentElement).appendChild(el);
        }
        el.textContent = msg;
        el.style.display = 'block';
        if (toastTimer) { clearTimeout(toastTimer); }
        toastTimer = setTimeout(function () { el.style.display = 'none'; }, 2200);
      }

      function goBack() {
        var beforeHref = g.location ? g.location.href : '';
        var path = g.location ? g.location.pathname : '/';
        var hlen = g.history ? g.history.length : 0;
        if (DEBUG) { console.log('[mtv] goBack path=' + path + ' history.length=' + hlen); }

        // 1. If we are on a subpage (e.g. /epg, /vod, etc.) with history, go back cleanly
        if (hlen > 1 && path !== '/') {
          g.history.back();
          setTimeout(function () {
            if (g.location && g.location.href === beforeHref && g.location.pathname !== '/') {
              g.location.assign('/');
            }
          }, 300);
          return;
        }

        // 2. On '/' (or no history): try Escape first for any open player/modal overlay
        try {
          var esc = new g.KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true });
          (document.activeElement || document.body || document.documentElement).dispatchEvent(esc);
        } catch (e) {}

        if (hlen > 1) {
          g.history.back();
          return;
        }

        // 3. At root with no history: require double Back within 2.2s to exit
        var now = Date.now();
        if (now - lastBackTs < 2200) {
          try {
            if (g.tizen && g.tizen.application) {
              g.tizen.application.getCurrentApplication().exit();
              return;
            }
          } catch (e2) {}
          try { g.close(); } catch (e3) {}
          return;
        }
        lastBackTs = now;
        showToast('Naciśnij Wstecz ponownie, aby wyjść');
      }

      // capture phase runs before the page: remember where focus was
      document.addEventListener('keydown', function () { activeBefore = document.activeElement; }, true);

      // bubble phase runs after the page handlers (React listens on the root)
      document.addEventListener('keydown', function (e) {
        if (e.defaultPrevented) { return; }
        var kc = e.keyCode;
        var cur = document.activeElement;
        if (DEBUG) { console.log('[mtv] key', e.key, kc, 'focusMovedByPage=' + (cur !== activeBefore)); }

        if (kc === 10009 || e.key === 'XF86Back' || e.key === 'BrowserBack') { e.preventDefault(); goBack(); return; }

        if (DIRS[kc]) {
          if (cur !== activeBefore) { return; } // the page moved focus itself
          var dir = DIRS[kc];
          var list = candidates();
          if (!list.length) { return; }
          var inEditable = cur && (cur.tagName === 'INPUT' || cur.tagName === 'TEXTAREA' || cur.isContentEditable);
          if (inEditable && (dir === 'left' || dir === 'right')) { return; }
          if (!cur || cur === document.body || cur === document.documentElement) {
            // nothing focused yet: start at the visible element nearest the top-left
            var first = list.slice().sort(function (a, b) {
              var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
              return (ra.top * 3 + ra.left) - (rb.top * 3 + rb.left);
            })[0];
            e.preventDefault(); focusEl(first); return;
          }
          var next = pick(cur, list, dir);
          if (next) { e.preventDefault(); focusEl(next); }
          // no candidate: let the default action (page scroll) reveal more content
          return;
        }

        if (kc === 13 && cur && cur !== document.body && !NATIVE_ACTIVATE[cur.tagName]) {
          e.preventDefault();
          cur.click();
        }
      }, false);
    })();
  }

  // Intl feature gaps used with feature checks upstream - leave undefined so callers fall back.
})();
