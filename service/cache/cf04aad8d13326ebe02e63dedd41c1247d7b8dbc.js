import { au as e } from "./index-Dm4QOFeS.js";
function t(e2, t2) {
  for (var i2 = 0; i2 < t2.length; i2++) {
    const s2 = t2[i2];
    if ("string" != typeof s2 && !Array.isArray(s2)) {
      for (const t3 in s2) if ("default" !== t3 && !(t3 in e2)) {
        const i3 = Object.getOwnPropertyDescriptor(s2, t3);
        i3 && Object.defineProperty(e2, t3, i3.get ? i3 : { enumerable: true, get: () => s2[t3] });
      }
    }
  }
  return Object.freeze(Object.defineProperty(e2, Symbol.toStringTag, { value: "Module" }));
}
var i, s = { exports: {} };
var n = i ? s.exports : (i = 1, self, s.exports = (() => {
  var e2 = { 61(e3, t3, i3) {
    i3.r(t3), i3.d(t3, { default: () => s3 });
    class s3 {
    }
    s3.Products = { VIDEO_ANALYTICS: "videoAnalytics", BALANCER: "balancer", DEVICE_ANALYTICS: "deviceAnalytics" }, s3.AnalyticsVariables = { VIEW_CODE: "viewCode", METHOD_OPTION: "methodOption" }, s3.BalancerVariables = { AS_ENABLED: "activeSwitchingEnabled", PROFILE_NAME: "profileName", BUCKET: "bucket", DECISION_FINISHED: "decisionFinished", LAST_USED_CDN: "lastUsedCdn", BALANCER_TRAFFIC: "balancerTraffic", BALANCER_BITRATE: "balancerBitrate" }, s3.Consumer = { NQS: "NQS", PERSISTENT: "PERSISTENT", BLACK_HOLE: "BLACK_HOLE" }, s3.DeviceVariables = { APP_ANALYTICS_DEVICE_STRING: "deviceString" };
  }, 108(e3, t3, i3) {
    var s3;
    i3.d(t3, { A: () => r2 });
    class n2 {
    }
    s3 = n2, n2.VideoService = { INIT: "/init", START: "/start", JOIN: "/joinTime", PAUSE: "/pause", RESUME: "/resume", SEEK: "/seek", BUFFER: "/bufferUnderrun", ERROR: "/error", STOP: "/stop", PING: "/ping", DATA_OBJECT: "/data" }, n2.Service = Object.assign(Object.assign({ DATA: "/data", ADAPTERS: "/adapters", CONFIGURATION: "/configuration", APP_ANALYTICS_PLUGIN_LOGS: "/infinity/session/pluginLogs", VIDEO_PLUGIN_LOGS: "/infinity/video/pluginLogs" }, s3.VideoService), { CDN: "/cdn", VIDEO_EVENT: "/infinity/video/event", AD_INIT: "/adInit", AD_START: "/adStart", AD_JOIN: "/adJoin", AD_PAUSE: "/adPause", AD_RESUME: "/adResume", AD_BUFFER: "/adBufferUnderrun", AD_STOP: "/adStop", AD_CLICK: "/adClick", AD_ERROR: "/adError", AD_MANIFEST: "/adManifest", AD_POD_START: "/adBreakStart", AD_POD_STOP: "/adBreakStop", AD_QUARTILE: "/adQuartile", EVENT: "/infinity/session/event", SESSION_START: "/infinity/session/start", SESSION_STOP: "/infinity/session/stop", NAV: "/infinity/session/nav", BEAT: "/infinity/session/beat", OFFLINE_EVENTS: "/offlineEvents" });
    const r2 = n2;
  }, 245(e3, t3, i3) {
    var s3 = i3(3948).extend({ constructor: function(e4) {
      this.plugin = e4;
    }, getAllData: function() {
      var e4 = this.getNonRandomData();
      return e4.timestamp = this.getTimestamp(), e4;
    }, getNonRandomData: function() {
      var e4 = {};
      return e4.userAgent = this.getUserAgent(), e4.threads = this.getVirtualCores(), e4.language = this.getLanguage(), e4.langList = this.getAvailableLanguages(), e4.resolution = this.getResolution(), e4.colorDepth = this.getColorDepth(), e4.deviceMemory = this.getMemory(), e4.touchscreen = this.getTouchscreen(), e4.localStorage = this.getLocalStorage(), e4.sessionStorage = this.getSessionStorage(), e4.cookiesAvailable = this.getCookiesAvailable(), e4.flashAvailable = this.getHasFlash(), e4.timeZone = this.getTimeZone(), e4.plugins = this.getPluginList(), e4;
    }, getUserAgent: function() {
      return this._getNavigatorValue("userAgent");
    }, getVirtualCores: function() {
      return this._getNavigatorValue("hardwareConcurrency");
    }, getLanguage: function() {
      return this._getNavigatorValue("language");
    }, getAvailableLanguages: function() {
      return this._getNavigatorValue("languages");
    }, getResolution: function() {
      var e4 = null;
      try {
        this._getNavigatorValue("screen") && (e4 = navigator.screen.width.toString() + navigator.screen.height.toString());
      } catch (t4) {
      }
      return e4;
    }, getColorDepth: function() {
      var e4 = null;
      try {
        this._getNavigatorValue("screen") && (e4 = navigator.screen.colorDepth);
      } catch (t4) {
      }
      return e4;
    }, getMemory: function() {
      return this._getNavigatorValue("deviceMemory");
    }, getTouchscreen: function() {
      return this._getNavigatorValue("maxTouchPoints") || false;
    }, getLocalStorage: function() {
      var e4 = false;
      try {
        e4 = "undefined" != typeof localStorage;
      } catch (t4) {
      }
      return e4;
    }, getSessionStorage: function() {
      var e4 = false;
      try {
        e4 = "undefined" != typeof sessionStorage;
      } catch (t4) {
      }
      return e4;
    }, getCookiesAvailable: function() {
      return this._getNavigatorValue("cookieEnabled") || false;
    }, getHasFlash: function() {
      var e4 = false;
      try {
        var t4 = this._getNavigatorValue("plugins");
        e4 = t4 && "object" == typeof t4["Shockwave Flash"] || "undefined" != typeof window && window.ActiveXObject && false !== new ActiveXObject("ShockwaveFlash.ShockwaveFlash");
      } catch (i4) {
      }
      return e4;
    }, getPluginList: function() {
      var e4 = null;
      try {
        var t4 = this._getNavigatorValue("plugins");
        if (t4 && 0 !== t4.length) {
          for (var i4 = "", s4 = 0; s4 < navigator.plugins.length; s4++) i4 += navigator.plugins[s4].description + " " + navigator.plugins[s4].filename + " " + navigator.plugins[s4].name + " ";
          e4 = i4;
        }
      } catch (n2) {
      }
      return e4;
    }, getTimeZone: function() {
      var e4 = null;
      try {
        e4 = (/* @__PURE__ */ new Date()).getTimezoneOffset().toString();
      } catch (t4) {
      }
      return e4;
    }, getTimestamp: function() {
      return (/* @__PURE__ */ new Date()).getTime();
    }, _navigatorCheck: function() {
      return "undefined" != typeof navigator;
    }, _getNavigatorValue: function(e4) {
      var t4 = null;
      try {
        this._navigatorCheck() && (t4 = navigator[e4]);
      } catch (i4) {
      }
      return t4;
    } });
    e3.exports = s3;
  }, 470(e3, t3, i3) {
    var s3 = i3(3948);
    const { default: n2 } = i3(7276), { AnalyticsTag: r2 } = i3(2784);
    var a2 = s3.extend({ constructor: function(e4, t4, i4, s4) {
      this.prefix = e4 || "npaw", this.disableCookies = t4, this.forceCookies = i4, this.disabled = s4;
    }, updateStorageOptions: function(e4, t4, i4) {
      this.disableCookies = e4, this.forceCookies = t4, this.disabled = i4;
    }, isEnabled: function() {
      if (this.disabled) return false;
      var e4 = true;
      if (!this.forceCookies) try {
        localStorage.setItem(this.prefix + ".test", "true"), localStorage.removeItem(this.prefix + ".test");
      } catch (t4) {
        e4 = false;
      }
      return e4;
    }, setLocal: function(e4, t4) {
      if (this.disabled) return null;
      var i4 = null;
      try {
        !this.forceCookies && ("undefined" != typeof localStorage && localStorage || this.disableCookies) ? "undefined" != typeof localStorage && localStorage && (i4 = localStorage.setItem(this.prefix + "." + e4, t4)) : i4 = this._setCookie(this.prefix + ".local." + e4, t4);
      } catch (s4) {
        n2.error(r2, "Npaw App Analytics needs localStorage or cookies, not supported by your browser.");
      }
      return i4;
    }, getLocal: function(e4) {
      return this.disabled ? null : this._localGetRemove("getItem", "_getCookie", e4);
    }, removeLocal: function(e4) {
      return this.disabled ? null : this._localGetRemove("removeItem", "_removeCookie", e4);
    }, _localGetRemove: function(e4, t4, i4) {
      var s4 = null;
      try {
        !this.forceCookies && ("undefined" != typeof localStorage && localStorage || this.disableCookies) ? "undefined" != typeof localStorage && localStorage && (s4 = localStorage[e4](this.prefix + "." + i4)) : s4 = this[t4](this.prefix + ".local." + i4);
      } catch (a3) {
        n2.error(r2, "Npaw App Analytics needs localStorage or cookies, not supported by your browser.");
      }
      return s4;
    }, setSession: function(e4, t4) {
      if (this.disabled) return null;
      var i4 = null;
      try {
        i4 = !this.forceCookies && ("undefined" != typeof sessionStorage && sessionStorage || this.disableCookies) ? sessionStorage.setItem(this.prefix + "." + e4, t4) : this._setCookie(this.prefix + ".session." + e4, t4);
      } catch (s4) {
        n2.error(r2, "Npaw App Analytics needs sessionStorage or cookies, not supported by your browser.");
      }
      return i4;
    }, getSession: function(e4) {
      return this.disabled ? null : this._sessionGetRemove("getItem", "_getCookie", e4);
    }, removeSession: function(e4) {
      return this.disabled ? null : this._sessionGetRemove("removeItem", "_removeCookie", e4);
    }, _sessionGetRemove: function(e4, t4, i4) {
      var s4 = null;
      try {
        s4 = !this.forceCookies && ("undefined" != typeof sessionStorage && sessionStorage || this.disableCookies) ? sessionStorage[e4](this.prefix + "." + i4) : this[t4](this.prefix + ".session." + i4);
      } catch (a3) {
        n2.error(r2, "Npaw App Analytics needs sessionStorage or cookies, not supported by your browser.");
      }
      return s4;
    }, getStorages: function(e4) {
      return this.disabled ? null : this.getSession(e4) || this.getLocal(e4);
    }, setStorages: function(e4, t4) {
      if (this.disabled) return null;
      this.setSession(e4, t4), this.setLocal(e4, t4);
    }, removeStorages: function(e4) {
      if (this.disabled) return null;
      this.removeSession(e4), this.removeLocal(e4);
    }, _setCookie: function(e4, t4) {
      if ("undefined" != typeof document) {
        var i4 = ";";
        "undefined" != typeof location && (i4 += "domain=" + location.host.split(".").reverse().splice(0, 2).reverse().join(".") + ";path=/;"), document.cookie = e4 + "=" + t4 + i4;
      }
    }, _getCookie: function(e4) {
      if ("undefined" != typeof document) for (var t4 = e4 + "=", i4 = decodeURIComponent(document.cookie).split(";"), s4 = 0; s4 < i4.length; s4++) {
        for (var n3 = i4[s4]; " " === n3.charAt(0); ) n3 = n3.substring(1);
        if (0 === n3.indexOf(t4)) return n3.substring(t4.length, n3.length);
      }
      return null;
    }, _removeCookie: function(e4) {
      this._setCookie(e4, "");
    } });
    e3.exports = a2;
  }, 525(e3, t3) {
    function i3(e4, t4) {
      return void 0 === t4 && (t4 = Object), t4 && "function" == typeof t4.freeze ? t4.freeze(e4) : e4;
    }
    var s3 = i3({ HTML: "text/html", isHTML: function(e4) {
      return e4 === s3.HTML;
    }, XML_APPLICATION: "application/xml", XML_TEXT: "text/xml", XML_XHTML_APPLICATION: "application/xhtml+xml", XML_SVG_IMAGE: "image/svg+xml" }), n2 = i3({ HTML: "http://www.w3.org/1999/xhtml", isHTML: function(e4) {
      return e4 === n2.HTML;
    }, SVG: "http://www.w3.org/2000/svg", XML: "http://www.w3.org/XML/1998/namespace", XMLNS: "http://www.w3.org/2000/xmlns/" });
    t3.assign = function(e4, t4) {
      if (null === e4 || "object" != typeof e4) throw new TypeError("target is not an object");
      for (var i4 in t4) Object.prototype.hasOwnProperty.call(t4, i4) && (e4[i4] = t4[i4]);
      return e4;
    }, t3.find = function(e4, t4, i4) {
      if (void 0 === i4 && (i4 = Array.prototype), e4 && "function" == typeof i4.find) return i4.find.call(e4, t4);
      for (var s4 = 0; s4 < e4.length; s4++) if (Object.prototype.hasOwnProperty.call(e4, s4)) {
        var n3 = e4[s4];
        if (t4.call(void 0, n3, s4, e4)) return n3;
      }
    }, t3.freeze = i3, t3.MIME_TYPE = s3, t3.NAMESPACE = n2;
  }, 563(e3) {
    e3.exports = { cdnName: "FASTLY", parsers: [{ element: "host", headerName: "X-Served-By", regex: /([^,\s]+)$/ }, { element: "type", headerName: "X-Cache", regex: /([^,\s]+)$/ }], parseType: function(e4) {
      switch (e4) {
        case "HIT":
          return 1;
        case "MISS":
          return 2;
        default:
          return 0;
      }
    } };
  }, 594(e3, t3, i3) {
    var s3 = i3(7086);
    const { default: n2 } = i3(7276), { AnalyticsTag: r2 } = i3(2784);
    var a2 = { getPlayrate: function() {
      return this.flags.isPaused ? 0 : 1;
    }, getFramesPerSecond: function() {
    }, getDroppedFrames: function() {
    }, getThroughput: function() {
    }, getRendition: function() {
    }, getTitle2: function() {
    }, getIsLive: function() {
    }, getCdnTraffic: function() {
    }, getP2PTraffic: function() {
    }, getUploadTraffic: function() {
    }, getIsP2PEnabled: function() {
    }, getSegmentDuration: function() {
    }, getHouseholdId: function() {
    }, getLatency: function() {
    }, getPacketLoss: function() {
    }, getPacketSent: function() {
    }, getMetrics: function() {
    }, getAudioCodec: function() {
    }, getVideoCodec: function() {
    }, setUrlToParse: function(e4) {
      this._urlToParse = e4;
    }, getURLToParse: function() {
      return this._urlToParse || void 0;
    }, fireSeekBegin: function(e4, t4, i4) {
      if (this._discardFalseBuffers(), !(this.getVideo() && this.getVideo().getIsLive() && this.plugin.options["content.isLive.noSeek"]) && this.flags.isJoined && !this.flags.isSeeking) {
        if (this.flags.isBuffering) {
          if (false === t4) return;
          n2.notice(r2, "Converting current buffer to seek"), this.chronos.seek = this.chronos.buffer.clone(), this.chronos.buffer.reset(), this.flags.isBuffering = false;
        } else this.chronos.seek.start();
        try {
          this.fireEventsStruct.seek = [], i4 ? this.fireEventsStruct.seek.push(i4) : this.fireEventsStruct.seek.push("undefinedEvent");
        } catch (a3) {
          n2.debug(r2, "Error tracking seek begin triggered event:", a3);
        }
        this.flags.isSeeking = true, this.emit(s3.Event.SEEK_BEGIN, { params: e4 });
      }
    }, fireSeekEnd: function(e4, t4) {
      if (!(this.getVideo() && this.getVideo().getIsLive() && this.plugin.options["content.isLive.noSeek"]) && this.flags.isJoined && this.flags.isSeeking) {
        try {
          t4 ? this.fireEventsStruct.seek.push(t4) : this.fireEventsStruct.seek.push("undefinedEvent");
        } catch (i4) {
          n2.debug(r2, "Error tracking seek end triggered event:", i4);
        }
        (e4 = e4 || {}).triggeredEvents = this.fireEventsStruct.seek, this.cancelSeek(), this.emit(s3.Event.SEEK_END, { params: e4 });
        try {
          this.chronos.pause.getDeltaTime(false) > 0 && this.chronos.pause.resume();
        } catch (i4) {
          n2.debug(r2, "Error resuming pause chronos after seek:", i4);
        }
      }
    }, cancelSeek: function(e4) {
      this.flags.isJoined && this.flags.isSeeking && (this.flags.isSeeking = false, this.chronos.seek.stop(), this.monitor && this.monitor.skipNextTick());
    }, fireEvent: function(e4, t4, i4, n3, r3) {
      if ("data" === e4) this.emit(s3.Event.DATA_OBJECT, { params: n3 });
      else {
        var a3 = n3 || {};
        a3.name = e4 || "", a3.dimensions = t4 || {}, a3.values = i4 || {}, r3 && (a3.hasEndDatetime = r3 || false), this.emit(s3.Event.VIDEO_EVENT, { params: a3 });
      }
    }, fireEventEnd: function(e4) {
      var t4 = {};
      t4.name = e4 || "", this.emit(s3.Event.VIDEO_EVENT_END, { params: t4 });
    }, storeNewRendition: function(e4) {
      this.getVideo().triggerUpdateRendition(e4);
    } };
    e3.exports = a2;
  }, 703(e3) {
    e3.exports = { Preroll: "pre", Midroll: "mid", Postroll: "post" };
  }, 825(e3) {
    e3.exports = { WILL_SEND_LOG_PLUGIN_INIT: "will-send-log-plugin-init", WILL_SEND_LOG_PLUGIN_SET_OPTIONS: "will-send-log-plugin-set-options", WILL_SEND_LOG_PLUGIN_RECEIVE_DATA: "will-send-log-plugin-receive-data", WILL_SEND_LOG_INFINITY_BEGIN: "will-send-log-infinity-begin", WILL_SEND_LOG_INFINITY_START: "will-send-log-infinity-start", WILL_SEND_LOG_INFINITY_EVENT: "will-send-log-infinity-event", WILL_SEND_LOG_INFINITY_EVENT_END: "will-send-log-infinity-event-end", WILL_SEND_LOG_INFINITY_NAV: "will-send-log-infinity-nav", WILL_SEND_LOG_INFINITY_NEW_SESSION: "will-send-log-infinity-new-session" };
  }, 929(e3) {
    e3.exports = function(e4) {
      e4["content.transactionCode"] = void 0, e4["content.resource"] = void 0, e4["content.isLive"] = void 0, e4["content.isLive.noSeek"] = false, e4["content.isLive.noMonitor"] = false, e4["content.title"] = void 0, e4["content.program"] = void 0, e4["content.duration"] = void 0, e4["content.fps"] = void 0, e4["content.segmentDuration"] = void 0, e4["content.bitrate"] = void 0, e4["content.totalBytes"] = void 0, e4["content.sendTotalBytes"] = false, e4["content.throughput"] = void 0, e4["content.rendition"] = void 0, e4["content.cdn"] = void 0, e4["content.cdnNode"] = void 0, e4["content.cdnType"] = void 0, e4["content.metadata"] = {}, e4["content.metrics"] = {}, e4["content.streamingProtocol"] = void 0, e4["content.transportFormat"] = void 0, e4["content.package"] = void 0, e4["content.saga"] = void 0, e4["content.tvShow"] = void 0, e4["content.season"] = void 0, e4["content.episodeTitle"] = void 0, e4["content.channel"] = void 0, e4["content.id"] = void 0, e4["content.imdbId"] = void 0, e4["content.gracenoteId"] = void 0, e4["content.type"] = void 0, e4["content.genre"] = void 0, e4["content.language"] = void 0, e4["content.autodetect.language"] = true, e4["content.subtitles"] = void 0, e4["content.autodetect.subtitles"] = true, e4["content.contractedResolution"] = void 0, e4["content.cost"] = void 0, e4["content.price"] = void 0, e4["content.playbackType"] = void 0, e4["content.drm"] = void 0, e4["content.encoding.videoCodec"] = void 0, e4["content.encoding.audioCodec"] = void 0, e4["content.encoding.codecSettings"] = void 0, e4["content.encoding.codecProfile"] = void 0, e4["content.encoding.containerFormat"] = void 0, e4["content.customDimensions"] = {}, e4["content.customDimension.1"] = void 0, e4["content.customDimension.2"] = void 0, e4["content.customDimension.3"] = void 0, e4["content.customDimension.4"] = void 0, e4["content.customDimension.5"] = void 0, e4["content.customDimension.6"] = void 0, e4["content.customDimension.7"] = void 0, e4["content.customDimension.8"] = void 0, e4["content.customDimension.9"] = void 0, e4["content.customDimension.10"] = void 0, e4["content.customDimension.11"] = void 0, e4["content.customDimension.12"] = void 0, e4["content.customDimension.13"] = void 0, e4["content.customDimension.14"] = void 0, e4["content.customDimension.15"] = void 0, e4["content.customDimension.16"] = void 0, e4["content.customDimension.17"] = void 0, e4["content.customDimension.18"] = void 0, e4["content.customDimension.19"] = void 0, e4["content.customDimension.20"] = void 0;
    };
  }, 1048(e3, t3, i3) {
    const s3 = i3(7991), n2 = i3(9318), r2 = "function" == typeof Symbol && "function" == typeof Symbol.for ? /* @__PURE__ */ Symbol.for("nodejs.util.inspect.custom") : null;
    t3.hp = c, t3.IS = 50;
    const a2 = 2147483647;
    function o(e4) {
      if (e4 > a2) throw new RangeError('The value "' + e4 + '" is invalid for option "size"');
      const t4 = new Uint8Array(e4);
      return Object.setPrototypeOf(t4, c.prototype), t4;
    }
    function c(e4, t4, i4) {
      if ("number" == typeof e4) {
        if ("string" == typeof t4) throw new TypeError('The "string" argument must be of type string. Received type number');
        return u(e4);
      }
      return l(e4, t4, i4);
    }
    function l(e4, t4, i4) {
      if ("string" == typeof e4) return (function(e5, t5) {
        if ("string" == typeof t5 && "" !== t5 || (t5 = "utf8"), !c.isEncoding(t5)) throw new TypeError("Unknown encoding: " + t5);
        const i5 = 0 | f(e5, t5);
        let s5 = o(i5);
        const n4 = s5.write(e5, t5);
        return n4 !== i5 && (s5 = s5.slice(0, n4)), s5;
      })(e4, t4);
      if (ArrayBuffer.isView(e4)) return (function(e5) {
        if (K(e5, Uint8Array)) {
          const t5 = new Uint8Array(e5);
          return p(t5.buffer, t5.byteOffset, t5.byteLength);
        }
        return h(e5);
      })(e4);
      if (null == e4) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e4);
      if (K(e4, ArrayBuffer) || e4 && K(e4.buffer, ArrayBuffer)) return p(e4, t4, i4);
      if ("undefined" != typeof SharedArrayBuffer && (K(e4, SharedArrayBuffer) || e4 && K(e4.buffer, SharedArrayBuffer))) return p(e4, t4, i4);
      if ("number" == typeof e4) throw new TypeError('The "value" argument must not be of type number. Received type number');
      const s4 = e4.valueOf && e4.valueOf();
      if (null != s4 && s4 !== e4) return c.from(s4, t4, i4);
      const n3 = (function(e5) {
        if (c.isBuffer(e5)) {
          const t5 = 0 | g(e5.length), i5 = o(t5);
          return 0 === i5.length || e5.copy(i5, 0, 0, t5), i5;
        }
        return void 0 !== e5.length ? "number" != typeof e5.length || J(e5.length) ? o(0) : h(e5) : "Buffer" === e5.type && Array.isArray(e5.data) ? h(e5.data) : void 0;
      })(e4);
      if (n3) return n3;
      if ("undefined" != typeof Symbol && null != Symbol.toPrimitive && "function" == typeof e4[Symbol.toPrimitive]) return c.from(e4[Symbol.toPrimitive]("string"), t4, i4);
      throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e4);
    }
    function d(e4) {
      if ("number" != typeof e4) throw new TypeError('"size" argument must be of type number');
      if (e4 < 0) throw new RangeError('The value "' + e4 + '" is invalid for option "size"');
    }
    function u(e4) {
      return d(e4), o(e4 < 0 ? 0 : 0 | g(e4));
    }
    function h(e4) {
      const t4 = e4.length < 0 ? 0 : 0 | g(e4.length), i4 = o(t4);
      for (let s4 = 0; s4 < t4; s4 += 1) i4[s4] = 255 & e4[s4];
      return i4;
    }
    function p(e4, t4, i4) {
      if (t4 < 0 || e4.byteLength < t4) throw new RangeError('"offset" is outside of buffer bounds');
      if (e4.byteLength < t4 + (i4 || 0)) throw new RangeError('"length" is outside of buffer bounds');
      let s4;
      return s4 = void 0 === t4 && void 0 === i4 ? new Uint8Array(e4) : void 0 === i4 ? new Uint8Array(e4, t4) : new Uint8Array(e4, t4, i4), Object.setPrototypeOf(s4, c.prototype), s4;
    }
    function g(e4) {
      if (e4 >= a2) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + a2.toString(16) + " bytes");
      return 0 | e4;
    }
    function f(e4, t4) {
      if (c.isBuffer(e4)) return e4.length;
      if (ArrayBuffer.isView(e4) || K(e4, ArrayBuffer)) return e4.byteLength;
      if ("string" != typeof e4) throw new TypeError('The "string" argument must be one of type string, Buffer, or ArrayBuffer. Received type ' + typeof e4);
      const i4 = e4.length, s4 = arguments.length > 2 && true === arguments[2];
      if (!s4 && 0 === i4) return 0;
      let n3 = false;
      for (; ; ) switch (t4) {
        case "ascii":
        case "latin1":
        case "binary":
          return i4;
        case "utf8":
        case "utf-8":
          return W(e4).length;
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return 2 * i4;
        case "hex":
          return i4 >>> 1;
        case "base64":
          return Y(e4).length;
        default:
          if (n3) return s4 ? -1 : W(e4).length;
          t4 = ("" + t4).toLowerCase(), n3 = true;
      }
    }
    function m(e4, t4, i4) {
      let s4 = false;
      if ((void 0 === t4 || t4 < 0) && (t4 = 0), t4 > this.length) return "";
      if ((void 0 === i4 || i4 > this.length) && (i4 = this.length), i4 <= 0) return "";
      if ((i4 >>>= 0) <= (t4 >>>= 0)) return "";
      for (e4 || (e4 = "utf8"); ; ) switch (e4) {
        case "hex":
          return N(this, t4, i4);
        case "utf8":
        case "utf-8":
          return I(this, t4, i4);
        case "ascii":
          return R(this, t4, i4);
        case "latin1":
        case "binary":
          return D(this, t4, i4);
        case "base64":
          return _(this, t4, i4);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return L(this, t4, i4);
        default:
          if (s4) throw new TypeError("Unknown encoding: " + e4);
          e4 = (e4 + "").toLowerCase(), s4 = true;
      }
    }
    function v(e4, t4, i4) {
      const s4 = e4[t4];
      e4[t4] = e4[i4], e4[i4] = s4;
    }
    function y(e4, t4, i4, s4, n3) {
      if (0 === e4.length) return -1;
      if ("string" == typeof i4 ? (s4 = i4, i4 = 0) : i4 > 2147483647 ? i4 = 2147483647 : i4 < -2147483648 && (i4 = -2147483648), J(i4 = +i4) && (i4 = n3 ? 0 : e4.length - 1), i4 < 0 && (i4 = e4.length + i4), i4 >= e4.length) {
        if (n3) return -1;
        i4 = e4.length - 1;
      } else if (i4 < 0) {
        if (!n3) return -1;
        i4 = 0;
      }
      if ("string" == typeof t4 && (t4 = c.from(t4, s4)), c.isBuffer(t4)) return 0 === t4.length ? -1 : T(e4, t4, i4, s4, n3);
      if ("number" == typeof t4) return t4 &= 255, "function" == typeof Uint8Array.prototype.indexOf ? n3 ? Uint8Array.prototype.indexOf.call(e4, t4, i4) : Uint8Array.prototype.lastIndexOf.call(e4, t4, i4) : T(e4, [t4], i4, s4, n3);
      throw new TypeError("val must be string, number or Buffer");
    }
    function T(e4, t4, i4, s4, n3) {
      let r3, a3 = 1, o2 = e4.length, c2 = t4.length;
      if (void 0 !== s4 && ("ucs2" === (s4 = String(s4).toLowerCase()) || "ucs-2" === s4 || "utf16le" === s4 || "utf-16le" === s4)) {
        if (e4.length < 2 || t4.length < 2) return -1;
        a3 = 2, o2 /= 2, c2 /= 2, i4 /= 2;
      }
      function l2(e5, t5) {
        return 1 === a3 ? e5[t5] : e5.readUInt16BE(t5 * a3);
      }
      if (n3) {
        let s5 = -1;
        for (r3 = i4; r3 < o2; r3++) if (l2(e4, r3) === l2(t4, -1 === s5 ? 0 : r3 - s5)) {
          if (-1 === s5 && (s5 = r3), r3 - s5 + 1 === c2) return s5 * a3;
        } else -1 !== s5 && (r3 -= r3 - s5), s5 = -1;
      } else for (i4 + c2 > o2 && (i4 = o2 - c2), r3 = i4; r3 >= 0; r3--) {
        let i5 = true;
        for (let s5 = 0; s5 < c2; s5++) if (l2(e4, r3 + s5) !== l2(t4, s5)) {
          i5 = false;
          break;
        }
        if (i5) return r3;
      }
      return -1;
    }
    function S(e4, t4, i4, s4) {
      i4 = Number(i4) || 0;
      const n3 = e4.length - i4;
      s4 ? (s4 = Number(s4)) > n3 && (s4 = n3) : s4 = n3;
      const r3 = t4.length;
      let a3;
      for (s4 > r3 / 2 && (s4 = r3 / 2), a3 = 0; a3 < s4; ++a3) {
        const s5 = parseInt(t4.substr(2 * a3, 2), 16);
        if (J(s5)) return a3;
        e4[i4 + a3] = s5;
      }
      return a3;
    }
    function E(e4, t4, i4, s4) {
      return z(W(t4, e4.length - i4), e4, i4, s4);
    }
    function b(e4, t4, i4, s4) {
      return z((function(e5) {
        const t5 = [];
        for (let i5 = 0; i5 < e5.length; ++i5) t5.push(255 & e5.charCodeAt(i5));
        return t5;
      })(t4), e4, i4, s4);
    }
    function A(e4, t4, i4, s4) {
      return z(Y(t4), e4, i4, s4);
    }
    function w(e4, t4, i4, s4) {
      return z((function(e5, t5) {
        let i5, s5, n3;
        const r3 = [];
        for (let a3 = 0; a3 < e5.length && !((t5 -= 2) < 0); ++a3) i5 = e5.charCodeAt(a3), s5 = i5 >> 8, n3 = i5 % 256, r3.push(n3), r3.push(s5);
        return r3;
      })(t4, e4.length - i4), e4, i4, s4);
    }
    function _(e4, t4, i4) {
      return 0 === t4 && i4 === e4.length ? s3.fromByteArray(e4) : s3.fromByteArray(e4.slice(t4, i4));
    }
    function I(e4, t4, i4) {
      i4 = Math.min(e4.length, i4);
      const s4 = [];
      let n3 = t4;
      for (; n3 < i4; ) {
        const t5 = e4[n3];
        let r3 = null, a3 = t5 > 239 ? 4 : t5 > 223 ? 3 : t5 > 191 ? 2 : 1;
        if (n3 + a3 <= i4) {
          let i5, s5, o2, c2;
          switch (a3) {
            case 1:
              t5 < 128 && (r3 = t5);
              break;
            case 2:
              i5 = e4[n3 + 1], 128 == (192 & i5) && (c2 = (31 & t5) << 6 | 63 & i5, c2 > 127 && (r3 = c2));
              break;
            case 3:
              i5 = e4[n3 + 1], s5 = e4[n3 + 2], 128 == (192 & i5) && 128 == (192 & s5) && (c2 = (15 & t5) << 12 | (63 & i5) << 6 | 63 & s5, c2 > 2047 && (c2 < 55296 || c2 > 57343) && (r3 = c2));
              break;
            case 4:
              i5 = e4[n3 + 1], s5 = e4[n3 + 2], o2 = e4[n3 + 3], 128 == (192 & i5) && 128 == (192 & s5) && 128 == (192 & o2) && (c2 = (15 & t5) << 18 | (63 & i5) << 12 | (63 & s5) << 6 | 63 & o2, c2 > 65535 && c2 < 1114112 && (r3 = c2));
          }
        }
        null === r3 ? (r3 = 65533, a3 = 1) : r3 > 65535 && (r3 -= 65536, s4.push(r3 >>> 10 & 1023 | 55296), r3 = 56320 | 1023 & r3), s4.push(r3), n3 += a3;
      }
      return (function(e5) {
        const t5 = e5.length;
        if (t5 <= P) return String.fromCharCode.apply(String, e5);
        let i5 = "", s5 = 0;
        for (; s5 < t5; ) i5 += String.fromCharCode.apply(String, e5.slice(s5, s5 += P));
        return i5;
      })(s4);
    }
    c.TYPED_ARRAY_SUPPORT = (function() {
      try {
        const e4 = new Uint8Array(1), t4 = { foo: function() {
          return 42;
        } };
        return Object.setPrototypeOf(t4, Uint8Array.prototype), Object.setPrototypeOf(e4, t4), 42 === e4.foo();
      } catch (e4) {
        return false;
      }
    })(), c.TYPED_ARRAY_SUPPORT || "undefined" == typeof console || console.error, Object.defineProperty(c.prototype, "parent", { enumerable: true, get: function() {
      if (c.isBuffer(this)) return this.buffer;
    } }), Object.defineProperty(c.prototype, "offset", { enumerable: true, get: function() {
      if (c.isBuffer(this)) return this.byteOffset;
    } }), c.poolSize = 8192, c.from = function(e4, t4, i4) {
      return l(e4, t4, i4);
    }, Object.setPrototypeOf(c.prototype, Uint8Array.prototype), Object.setPrototypeOf(c, Uint8Array), c.alloc = function(e4, t4, i4) {
      return n3 = t4, r3 = i4, d(s4 = e4), s4 <= 0 ? o(s4) : void 0 !== n3 ? "string" == typeof r3 ? o(s4).fill(n3, r3) : o(s4).fill(n3) : o(s4);
      var s4, n3, r3;
    }, c.allocUnsafe = function(e4) {
      return u(e4);
    }, c.allocUnsafeSlow = function(e4) {
      return u(e4);
    }, c.isBuffer = function(e4) {
      return null != e4 && true === e4._isBuffer && e4 !== c.prototype;
    }, c.compare = function(e4, t4) {
      if (K(e4, Uint8Array) && (e4 = c.from(e4, e4.offset, e4.byteLength)), K(t4, Uint8Array) && (t4 = c.from(t4, t4.offset, t4.byteLength)), !c.isBuffer(e4) || !c.isBuffer(t4)) throw new TypeError('The "buf1", "buf2" arguments must be one of type Buffer or Uint8Array');
      if (e4 === t4) return 0;
      let i4 = e4.length, s4 = t4.length;
      for (let n3 = 0, r3 = Math.min(i4, s4); n3 < r3; ++n3) if (e4[n3] !== t4[n3]) {
        i4 = e4[n3], s4 = t4[n3];
        break;
      }
      return i4 < s4 ? -1 : s4 < i4 ? 1 : 0;
    }, c.isEncoding = function(e4) {
      switch (String(e4).toLowerCase()) {
        case "hex":
        case "utf8":
        case "utf-8":
        case "ascii":
        case "latin1":
        case "binary":
        case "base64":
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return true;
        default:
          return false;
      }
    }, c.concat = function(e4, t4) {
      if (!Array.isArray(e4)) throw new TypeError('"list" argument must be an Array of Buffers');
      if (0 === e4.length) return c.alloc(0);
      let i4;
      if (void 0 === t4) for (t4 = 0, i4 = 0; i4 < e4.length; ++i4) t4 += e4[i4].length;
      const s4 = c.allocUnsafe(t4);
      let n3 = 0;
      for (i4 = 0; i4 < e4.length; ++i4) {
        let t5 = e4[i4];
        if (K(t5, Uint8Array)) n3 + t5.length > s4.length ? (c.isBuffer(t5) || (t5 = c.from(t5)), t5.copy(s4, n3)) : Uint8Array.prototype.set.call(s4, t5, n3);
        else {
          if (!c.isBuffer(t5)) throw new TypeError('"list" argument must be an Array of Buffers');
          t5.copy(s4, n3);
        }
        n3 += t5.length;
      }
      return s4;
    }, c.byteLength = f, c.prototype._isBuffer = true, c.prototype.swap16 = function() {
      const e4 = this.length;
      if (e4 % 2 != 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
      for (let t4 = 0; t4 < e4; t4 += 2) v(this, t4, t4 + 1);
      return this;
    }, c.prototype.swap32 = function() {
      const e4 = this.length;
      if (e4 % 4 != 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
      for (let t4 = 0; t4 < e4; t4 += 4) v(this, t4, t4 + 3), v(this, t4 + 1, t4 + 2);
      return this;
    }, c.prototype.swap64 = function() {
      const e4 = this.length;
      if (e4 % 8 != 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
      for (let t4 = 0; t4 < e4; t4 += 8) v(this, t4, t4 + 7), v(this, t4 + 1, t4 + 6), v(this, t4 + 2, t4 + 5), v(this, t4 + 3, t4 + 4);
      return this;
    }, c.prototype.toString = function() {
      const e4 = this.length;
      return 0 === e4 ? "" : 0 === arguments.length ? I(this, 0, e4) : m.apply(this, arguments);
    }, c.prototype.toLocaleString = c.prototype.toString, c.prototype.equals = function(e4) {
      if (!c.isBuffer(e4)) throw new TypeError("Argument must be a Buffer");
      return this === e4 || 0 === c.compare(this, e4);
    }, c.prototype.inspect = function() {
      let e4 = "";
      const i4 = t3.IS;
      return e4 = this.toString("hex", 0, i4).replace(/(.{2})/g, "$1 ").trim(), this.length > i4 && (e4 += " ... "), "<Buffer " + e4 + ">";
    }, r2 && (c.prototype[r2] = c.prototype.inspect), c.prototype.compare = function(e4, t4, i4, s4, n3) {
      if (K(e4, Uint8Array) && (e4 = c.from(e4, e4.offset, e4.byteLength)), !c.isBuffer(e4)) throw new TypeError('The "target" argument must be one of type Buffer or Uint8Array. Received type ' + typeof e4);
      if (void 0 === t4 && (t4 = 0), void 0 === i4 && (i4 = e4 ? e4.length : 0), void 0 === s4 && (s4 = 0), void 0 === n3 && (n3 = this.length), t4 < 0 || i4 > e4.length || s4 < 0 || n3 > this.length) throw new RangeError("out of range index");
      if (s4 >= n3 && t4 >= i4) return 0;
      if (s4 >= n3) return -1;
      if (t4 >= i4) return 1;
      if (this === e4) return 0;
      let r3 = (n3 >>>= 0) - (s4 >>>= 0), a3 = (i4 >>>= 0) - (t4 >>>= 0);
      const o2 = Math.min(r3, a3), l2 = this.slice(s4, n3), d2 = e4.slice(t4, i4);
      for (let c2 = 0; c2 < o2; ++c2) if (l2[c2] !== d2[c2]) {
        r3 = l2[c2], a3 = d2[c2];
        break;
      }
      return r3 < a3 ? -1 : a3 < r3 ? 1 : 0;
    }, c.prototype.includes = function(e4, t4, i4) {
      return -1 !== this.indexOf(e4, t4, i4);
    }, c.prototype.indexOf = function(e4, t4, i4) {
      return y(this, e4, t4, i4, true);
    }, c.prototype.lastIndexOf = function(e4, t4, i4) {
      return y(this, e4, t4, i4, false);
    }, c.prototype.write = function(e4, t4, i4, s4) {
      if (void 0 === t4) s4 = "utf8", i4 = this.length, t4 = 0;
      else if (void 0 === i4 && "string" == typeof t4) s4 = t4, i4 = this.length, t4 = 0;
      else {
        if (!isFinite(t4)) throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
        t4 >>>= 0, isFinite(i4) ? (i4 >>>= 0, void 0 === s4 && (s4 = "utf8")) : (s4 = i4, i4 = void 0);
      }
      const n3 = this.length - t4;
      if ((void 0 === i4 || i4 > n3) && (i4 = n3), e4.length > 0 && (i4 < 0 || t4 < 0) || t4 > this.length) throw new RangeError("Attempt to write outside buffer bounds");
      s4 || (s4 = "utf8");
      let r3 = false;
      for (; ; ) switch (s4) {
        case "hex":
          return S(this, e4, t4, i4);
        case "utf8":
        case "utf-8":
          return E(this, e4, t4, i4);
        case "ascii":
        case "latin1":
        case "binary":
          return b(this, e4, t4, i4);
        case "base64":
          return A(this, e4, t4, i4);
        case "ucs2":
        case "ucs-2":
        case "utf16le":
        case "utf-16le":
          return w(this, e4, t4, i4);
        default:
          if (r3) throw new TypeError("Unknown encoding: " + s4);
          s4 = ("" + s4).toLowerCase(), r3 = true;
      }
    }, c.prototype.toJSON = function() {
      return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
    };
    const P = 4096;
    function R(e4, t4, i4) {
      let s4 = "";
      i4 = Math.min(e4.length, i4);
      for (let n3 = t4; n3 < i4; ++n3) s4 += String.fromCharCode(127 & e4[n3]);
      return s4;
    }
    function D(e4, t4, i4) {
      let s4 = "";
      i4 = Math.min(e4.length, i4);
      for (let n3 = t4; n3 < i4; ++n3) s4 += String.fromCharCode(e4[n3]);
      return s4;
    }
    function N(e4, t4, i4) {
      const s4 = e4.length;
      (!t4 || t4 < 0) && (t4 = 0), (!i4 || i4 < 0 || i4 > s4) && (i4 = s4);
      let n3 = "";
      for (let r3 = t4; r3 < i4; ++r3) n3 += Q[e4[r3]];
      return n3;
    }
    function L(e4, t4, i4) {
      const s4 = e4.slice(t4, i4);
      let n3 = "";
      for (let r3 = 0; r3 < s4.length - 1; r3 += 2) n3 += String.fromCharCode(s4[r3] + 256 * s4[r3 + 1]);
      return n3;
    }
    function C(e4, t4, i4) {
      if (e4 % 1 != 0 || e4 < 0) throw new RangeError("offset is not uint");
      if (e4 + t4 > i4) throw new RangeError("Trying to access beyond buffer length");
    }
    function O(e4, t4, i4, s4, n3, r3) {
      if (!c.isBuffer(e4)) throw new TypeError('"buffer" argument must be a Buffer instance');
      if (t4 > n3 || t4 < r3) throw new RangeError('"value" argument is out of bounds');
      if (i4 + s4 > e4.length) throw new RangeError("Index out of range");
    }
    function B(e4, t4, i4, s4, n3) {
      X(t4, s4, n3, e4, i4, 7);
      let r3 = Number(t4 & BigInt(4294967295));
      e4[i4++] = r3, r3 >>= 8, e4[i4++] = r3, r3 >>= 8, e4[i4++] = r3, r3 >>= 8, e4[i4++] = r3;
      let a3 = Number(t4 >> BigInt(32) & BigInt(4294967295));
      return e4[i4++] = a3, a3 >>= 8, e4[i4++] = a3, a3 >>= 8, e4[i4++] = a3, a3 >>= 8, e4[i4++] = a3, i4;
    }
    function k(e4, t4, i4, s4, n3) {
      X(t4, s4, n3, e4, i4, 7);
      let r3 = Number(t4 & BigInt(4294967295));
      e4[i4 + 7] = r3, r3 >>= 8, e4[i4 + 6] = r3, r3 >>= 8, e4[i4 + 5] = r3, r3 >>= 8, e4[i4 + 4] = r3;
      let a3 = Number(t4 >> BigInt(32) & BigInt(4294967295));
      return e4[i4 + 3] = a3, a3 >>= 8, e4[i4 + 2] = a3, a3 >>= 8, e4[i4 + 1] = a3, a3 >>= 8, e4[i4] = a3, i4 + 8;
    }
    function x(e4, t4, i4, s4, n3, r3) {
      if (i4 + s4 > e4.length) throw new RangeError("Index out of range");
      if (i4 < 0) throw new RangeError("Index out of range");
    }
    function M(e4, t4, i4, s4, r3) {
      return t4 = +t4, i4 >>>= 0, r3 || x(e4, 0, i4, 4), n2.write(e4, t4, i4, s4, 23, 4), i4 + 4;
    }
    function U(e4, t4, i4, s4, r3) {
      return t4 = +t4, i4 >>>= 0, r3 || x(e4, 0, i4, 8), n2.write(e4, t4, i4, s4, 52, 8), i4 + 8;
    }
    c.prototype.slice = function(e4, t4) {
      const i4 = this.length;
      (e4 = ~~e4) < 0 ? (e4 += i4) < 0 && (e4 = 0) : e4 > i4 && (e4 = i4), (t4 = void 0 === t4 ? i4 : ~~t4) < 0 ? (t4 += i4) < 0 && (t4 = 0) : t4 > i4 && (t4 = i4), t4 < e4 && (t4 = e4);
      const s4 = this.subarray(e4, t4);
      return Object.setPrototypeOf(s4, c.prototype), s4;
    }, c.prototype.readUintLE = c.prototype.readUIntLE = function(e4, t4, i4) {
      e4 >>>= 0, t4 >>>= 0, i4 || C(e4, t4, this.length);
      let s4 = this[e4], n3 = 1, r3 = 0;
      for (; ++r3 < t4 && (n3 *= 256); ) s4 += this[e4 + r3] * n3;
      return s4;
    }, c.prototype.readUintBE = c.prototype.readUIntBE = function(e4, t4, i4) {
      e4 >>>= 0, t4 >>>= 0, i4 || C(e4, t4, this.length);
      let s4 = this[e4 + --t4], n3 = 1;
      for (; t4 > 0 && (n3 *= 256); ) s4 += this[e4 + --t4] * n3;
      return s4;
    }, c.prototype.readUint8 = c.prototype.readUInt8 = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 1, this.length), this[e4];
    }, c.prototype.readUint16LE = c.prototype.readUInt16LE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 2, this.length), this[e4] | this[e4 + 1] << 8;
    }, c.prototype.readUint16BE = c.prototype.readUInt16BE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 2, this.length), this[e4] << 8 | this[e4 + 1];
    }, c.prototype.readUint32LE = c.prototype.readUInt32LE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 4, this.length), (this[e4] | this[e4 + 1] << 8 | this[e4 + 2] << 16) + 16777216 * this[e4 + 3];
    }, c.prototype.readUint32BE = c.prototype.readUInt32BE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 4, this.length), 16777216 * this[e4] + (this[e4 + 1] << 16 | this[e4 + 2] << 8 | this[e4 + 3]);
    }, c.prototype.readBigUInt64LE = Z(function(e4) {
      H(e4 >>>= 0, "offset");
      const t4 = this[e4], i4 = this[e4 + 7];
      void 0 !== t4 && void 0 !== i4 || G(e4, this.length - 8);
      const s4 = t4 + 256 * this[++e4] + 65536 * this[++e4] + this[++e4] * 2 ** 24, n3 = this[++e4] + 256 * this[++e4] + 65536 * this[++e4] + i4 * 2 ** 24;
      return BigInt(s4) + (BigInt(n3) << BigInt(32));
    }), c.prototype.readBigUInt64BE = Z(function(e4) {
      H(e4 >>>= 0, "offset");
      const t4 = this[e4], i4 = this[e4 + 7];
      void 0 !== t4 && void 0 !== i4 || G(e4, this.length - 8);
      const s4 = t4 * 2 ** 24 + 65536 * this[++e4] + 256 * this[++e4] + this[++e4], n3 = this[++e4] * 2 ** 24 + 65536 * this[++e4] + 256 * this[++e4] + i4;
      return (BigInt(s4) << BigInt(32)) + BigInt(n3);
    }), c.prototype.readIntLE = function(e4, t4, i4) {
      e4 >>>= 0, t4 >>>= 0, i4 || C(e4, t4, this.length);
      let s4 = this[e4], n3 = 1, r3 = 0;
      for (; ++r3 < t4 && (n3 *= 256); ) s4 += this[e4 + r3] * n3;
      return n3 *= 128, s4 >= n3 && (s4 -= Math.pow(2, 8 * t4)), s4;
    }, c.prototype.readIntBE = function(e4, t4, i4) {
      e4 >>>= 0, t4 >>>= 0, i4 || C(e4, t4, this.length);
      let s4 = t4, n3 = 1, r3 = this[e4 + --s4];
      for (; s4 > 0 && (n3 *= 256); ) r3 += this[e4 + --s4] * n3;
      return n3 *= 128, r3 >= n3 && (r3 -= Math.pow(2, 8 * t4)), r3;
    }, c.prototype.readInt8 = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 1, this.length), 128 & this[e4] ? -1 * (255 - this[e4] + 1) : this[e4];
    }, c.prototype.readInt16LE = function(e4, t4) {
      e4 >>>= 0, t4 || C(e4, 2, this.length);
      const i4 = this[e4] | this[e4 + 1] << 8;
      return 32768 & i4 ? 4294901760 | i4 : i4;
    }, c.prototype.readInt16BE = function(e4, t4) {
      e4 >>>= 0, t4 || C(e4, 2, this.length);
      const i4 = this[e4 + 1] | this[e4] << 8;
      return 32768 & i4 ? 4294901760 | i4 : i4;
    }, c.prototype.readInt32LE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 4, this.length), this[e4] | this[e4 + 1] << 8 | this[e4 + 2] << 16 | this[e4 + 3] << 24;
    }, c.prototype.readInt32BE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 4, this.length), this[e4] << 24 | this[e4 + 1] << 16 | this[e4 + 2] << 8 | this[e4 + 3];
    }, c.prototype.readBigInt64LE = Z(function(e4) {
      H(e4 >>>= 0, "offset");
      const t4 = this[e4], i4 = this[e4 + 7];
      void 0 !== t4 && void 0 !== i4 || G(e4, this.length - 8);
      const s4 = this[e4 + 4] + 256 * this[e4 + 5] + 65536 * this[e4 + 6] + (i4 << 24);
      return (BigInt(s4) << BigInt(32)) + BigInt(t4 + 256 * this[++e4] + 65536 * this[++e4] + this[++e4] * 2 ** 24);
    }), c.prototype.readBigInt64BE = Z(function(e4) {
      H(e4 >>>= 0, "offset");
      const t4 = this[e4], i4 = this[e4 + 7];
      void 0 !== t4 && void 0 !== i4 || G(e4, this.length - 8);
      const s4 = (t4 << 24) + 65536 * this[++e4] + 256 * this[++e4] + this[++e4];
      return (BigInt(s4) << BigInt(32)) + BigInt(this[++e4] * 2 ** 24 + 65536 * this[++e4] + 256 * this[++e4] + i4);
    }), c.prototype.readFloatLE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 4, this.length), n2.read(this, e4, true, 23, 4);
    }, c.prototype.readFloatBE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 4, this.length), n2.read(this, e4, false, 23, 4);
    }, c.prototype.readDoubleLE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 8, this.length), n2.read(this, e4, true, 52, 8);
    }, c.prototype.readDoubleBE = function(e4, t4) {
      return e4 >>>= 0, t4 || C(e4, 8, this.length), n2.read(this, e4, false, 52, 8);
    }, c.prototype.writeUintLE = c.prototype.writeUIntLE = function(e4, t4, i4, s4) {
      e4 = +e4, t4 >>>= 0, i4 >>>= 0, s4 || O(this, e4, t4, i4, Math.pow(2, 8 * i4) - 1, 0);
      let n3 = 1, r3 = 0;
      for (this[t4] = 255 & e4; ++r3 < i4 && (n3 *= 256); ) this[t4 + r3] = e4 / n3 & 255;
      return t4 + i4;
    }, c.prototype.writeUintBE = c.prototype.writeUIntBE = function(e4, t4, i4, s4) {
      e4 = +e4, t4 >>>= 0, i4 >>>= 0, s4 || O(this, e4, t4, i4, Math.pow(2, 8 * i4) - 1, 0);
      let n3 = i4 - 1, r3 = 1;
      for (this[t4 + n3] = 255 & e4; --n3 >= 0 && (r3 *= 256); ) this[t4 + n3] = e4 / r3 & 255;
      return t4 + i4;
    }, c.prototype.writeUint8 = c.prototype.writeUInt8 = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 1, 255, 0), this[t4] = 255 & e4, t4 + 1;
    }, c.prototype.writeUint16LE = c.prototype.writeUInt16LE = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 2, 65535, 0), this[t4] = 255 & e4, this[t4 + 1] = e4 >>> 8, t4 + 2;
    }, c.prototype.writeUint16BE = c.prototype.writeUInt16BE = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 2, 65535, 0), this[t4] = e4 >>> 8, this[t4 + 1] = 255 & e4, t4 + 2;
    }, c.prototype.writeUint32LE = c.prototype.writeUInt32LE = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 4, 4294967295, 0), this[t4 + 3] = e4 >>> 24, this[t4 + 2] = e4 >>> 16, this[t4 + 1] = e4 >>> 8, this[t4] = 255 & e4, t4 + 4;
    }, c.prototype.writeUint32BE = c.prototype.writeUInt32BE = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 4, 4294967295, 0), this[t4] = e4 >>> 24, this[t4 + 1] = e4 >>> 16, this[t4 + 2] = e4 >>> 8, this[t4 + 3] = 255 & e4, t4 + 4;
    }, c.prototype.writeBigUInt64LE = Z(function(e4, t4 = 0) {
      return B(this, e4, t4, BigInt(0), BigInt("0xffffffffffffffff"));
    }), c.prototype.writeBigUInt64BE = Z(function(e4, t4 = 0) {
      return k(this, e4, t4, BigInt(0), BigInt("0xffffffffffffffff"));
    }), c.prototype.writeIntLE = function(e4, t4, i4, s4) {
      if (e4 = +e4, t4 >>>= 0, !s4) {
        const s5 = Math.pow(2, 8 * i4 - 1);
        O(this, e4, t4, i4, s5 - 1, -s5);
      }
      let n3 = 0, r3 = 1, a3 = 0;
      for (this[t4] = 255 & e4; ++n3 < i4 && (r3 *= 256); ) e4 < 0 && 0 === a3 && 0 !== this[t4 + n3 - 1] && (a3 = 1), this[t4 + n3] = (e4 / r3 | 0) - a3 & 255;
      return t4 + i4;
    }, c.prototype.writeIntBE = function(e4, t4, i4, s4) {
      if (e4 = +e4, t4 >>>= 0, !s4) {
        const s5 = Math.pow(2, 8 * i4 - 1);
        O(this, e4, t4, i4, s5 - 1, -s5);
      }
      let n3 = i4 - 1, r3 = 1, a3 = 0;
      for (this[t4 + n3] = 255 & e4; --n3 >= 0 && (r3 *= 256); ) e4 < 0 && 0 === a3 && 0 !== this[t4 + n3 + 1] && (a3 = 1), this[t4 + n3] = (e4 / r3 | 0) - a3 & 255;
      return t4 + i4;
    }, c.prototype.writeInt8 = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 1, 127, -128), e4 < 0 && (e4 = 255 + e4 + 1), this[t4] = 255 & e4, t4 + 1;
    }, c.prototype.writeInt16LE = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 2, 32767, -32768), this[t4] = 255 & e4, this[t4 + 1] = e4 >>> 8, t4 + 2;
    }, c.prototype.writeInt16BE = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 2, 32767, -32768), this[t4] = e4 >>> 8, this[t4 + 1] = 255 & e4, t4 + 2;
    }, c.prototype.writeInt32LE = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 4, 2147483647, -2147483648), this[t4] = 255 & e4, this[t4 + 1] = e4 >>> 8, this[t4 + 2] = e4 >>> 16, this[t4 + 3] = e4 >>> 24, t4 + 4;
    }, c.prototype.writeInt32BE = function(e4, t4, i4) {
      return e4 = +e4, t4 >>>= 0, i4 || O(this, e4, t4, 4, 2147483647, -2147483648), e4 < 0 && (e4 = 4294967295 + e4 + 1), this[t4] = e4 >>> 24, this[t4 + 1] = e4 >>> 16, this[t4 + 2] = e4 >>> 8, this[t4 + 3] = 255 & e4, t4 + 4;
    }, c.prototype.writeBigInt64LE = Z(function(e4, t4 = 0) {
      return B(this, e4, t4, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }), c.prototype.writeBigInt64BE = Z(function(e4, t4 = 0) {
      return k(this, e4, t4, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
    }), c.prototype.writeFloatLE = function(e4, t4, i4) {
      return M(this, e4, t4, true, i4);
    }, c.prototype.writeFloatBE = function(e4, t4, i4) {
      return M(this, e4, t4, false, i4);
    }, c.prototype.writeDoubleLE = function(e4, t4, i4) {
      return U(this, e4, t4, true, i4);
    }, c.prototype.writeDoubleBE = function(e4, t4, i4) {
      return U(this, e4, t4, false, i4);
    }, c.prototype.copy = function(e4, t4, i4, s4) {
      if (!c.isBuffer(e4)) throw new TypeError("argument should be a Buffer");
      if (i4 || (i4 = 0), s4 || 0 === s4 || (s4 = this.length), t4 >= e4.length && (t4 = e4.length), t4 || (t4 = 0), s4 > 0 && s4 < i4 && (s4 = i4), s4 === i4) return 0;
      if (0 === e4.length || 0 === this.length) return 0;
      if (t4 < 0) throw new RangeError("targetStart out of bounds");
      if (i4 < 0 || i4 >= this.length) throw new RangeError("Index out of range");
      if (s4 < 0) throw new RangeError("sourceEnd out of bounds");
      s4 > this.length && (s4 = this.length), e4.length - t4 < s4 - i4 && (s4 = e4.length - t4 + i4);
      const n3 = s4 - i4;
      return this === e4 && "function" == typeof Uint8Array.prototype.copyWithin ? this.copyWithin(t4, i4, s4) : Uint8Array.prototype.set.call(e4, this.subarray(i4, s4), t4), n3;
    }, c.prototype.fill = function(e4, t4, i4, s4) {
      if ("string" == typeof e4) {
        if ("string" == typeof t4 ? (s4 = t4, t4 = 0, i4 = this.length) : "string" == typeof i4 && (s4 = i4, i4 = this.length), void 0 !== s4 && "string" != typeof s4) throw new TypeError("encoding must be a string");
        if ("string" == typeof s4 && !c.isEncoding(s4)) throw new TypeError("Unknown encoding: " + s4);
        if (1 === e4.length) {
          const t5 = e4.charCodeAt(0);
          ("utf8" === s4 && t5 < 128 || "latin1" === s4) && (e4 = t5);
        }
      } else "number" == typeof e4 ? e4 &= 255 : "boolean" == typeof e4 && (e4 = Number(e4));
      if (t4 < 0 || this.length < t4 || this.length < i4) throw new RangeError("Out of range index");
      if (i4 <= t4) return this;
      let n3;
      if (t4 >>>= 0, i4 = void 0 === i4 ? this.length : i4 >>> 0, e4 || (e4 = 0), "number" == typeof e4) for (n3 = t4; n3 < i4; ++n3) this[n3] = e4;
      else {
        const r3 = c.isBuffer(e4) ? e4 : c.from(e4, s4), a3 = r3.length;
        if (0 === a3) throw new TypeError('The value "' + e4 + '" is invalid for argument "value"');
        for (n3 = 0; n3 < i4 - t4; ++n3) this[n3 + t4] = r3[n3 % a3];
      }
      return this;
    };
    const V = {};
    function q(e4, t4, i4) {
      V[e4] = class extends i4 {
        constructor() {
          super(), Object.defineProperty(this, "message", { value: t4.apply(this, arguments), writable: true, configurable: true }), this.name = "".concat(this.name, " [").concat(e4, "]"), this.stack, delete this.name;
        }
        get code() {
          return e4;
        }
        set code(e5) {
          Object.defineProperty(this, "code", { configurable: true, enumerable: true, value: e5, writable: true });
        }
        toString() {
          return "".concat(this.name, " [").concat(e4, "]: ").concat(this.message);
        }
      };
    }
    function F(e4) {
      let t4 = "", i4 = e4.length;
      const s4 = "-" === e4[0] ? 1 : 0;
      for (; i4 >= s4 + 4; i4 -= 3) t4 = "_".concat(e4.slice(i4 - 3, i4)).concat(t4);
      return "".concat(e4.slice(0, i4)).concat(t4);
    }
    function X(e4, t4, i4, s4, n3, r3) {
      if (e4 > i4 || e4 < t4) {
        const i5 = "bigint" == typeof t4 ? "n" : "";
        let s5;
        throw s5 = 0 === t4 || t4 === BigInt(0) ? ">= 0".concat(i5, " and < 2").concat(i5, " ** ").concat(8 * (r3 + 1)).concat(i5) : ">= -(2".concat(i5, " ** ").concat(8 * (r3 + 1) - 1).concat(i5, ") and < 2 ** ").concat(8 * (r3 + 1) - 1).concat(i5), new V.ERR_OUT_OF_RANGE("value", s5, e4);
      }
      var a3, o2, c2;
      a3 = s4, c2 = r3, H(o2 = n3, "offset"), void 0 !== a3[o2] && void 0 !== a3[o2 + c2] || G(o2, a3.length - (c2 + 1));
    }
    function H(e4, t4) {
      if ("number" != typeof e4) throw new V.ERR_INVALID_ARG_TYPE(t4, "number", e4);
    }
    function G(e4, t4, i4) {
      if (Math.floor(e4) !== e4) throw H(e4, i4), new V.ERR_OUT_OF_RANGE("offset", "an integer", e4);
      if (t4 < 0) throw new V.ERR_BUFFER_OUT_OF_BOUNDS();
      throw new V.ERR_OUT_OF_RANGE("offset", ">= ".concat(0, " and <= ").concat(t4), e4);
    }
    q("ERR_BUFFER_OUT_OF_BOUNDS", function(e4) {
      return e4 ? "".concat(e4, " is outside of buffer bounds") : "Attempt to access memory outside buffer bounds";
    }, RangeError), q("ERR_INVALID_ARG_TYPE", function(e4, t4) {
      return 'The "'.concat(e4, '" argument must be of type number. Received type ').concat(typeof t4);
    }, TypeError), q("ERR_OUT_OF_RANGE", function(e4, t4, i4) {
      let s4 = 'The value of "'.concat(e4, '" is out of range.'), n3 = i4;
      return Number.isInteger(i4) && Math.abs(i4) > 2 ** 32 ? n3 = F(String(i4)) : "bigint" == typeof i4 && (n3 = String(i4), (i4 > BigInt(2) ** BigInt(32) || i4 < -(BigInt(2) ** BigInt(32))) && (n3 = F(n3)), n3 += "n"), s4 += " It must be ".concat(t4, ". Received ").concat(n3), s4;
    }, RangeError);
    const j = /[^+/0-9A-Za-z-_]/g;
    function W(e4, t4) {
      let i4;
      t4 = t4 || 1 / 0;
      const s4 = e4.length;
      let n3 = null;
      const r3 = [];
      for (let a3 = 0; a3 < s4; ++a3) {
        if (i4 = e4.charCodeAt(a3), i4 > 55295 && i4 < 57344) {
          if (!n3) {
            if (i4 > 56319) {
              (t4 -= 3) > -1 && r3.push(239, 191, 189);
              continue;
            }
            if (a3 + 1 === s4) {
              (t4 -= 3) > -1 && r3.push(239, 191, 189);
              continue;
            }
            n3 = i4;
            continue;
          }
          if (i4 < 56320) {
            (t4 -= 3) > -1 && r3.push(239, 191, 189), n3 = i4;
            continue;
          }
          i4 = 65536 + (n3 - 55296 << 10 | i4 - 56320);
        } else n3 && (t4 -= 3) > -1 && r3.push(239, 191, 189);
        if (n3 = null, i4 < 128) {
          if ((t4 -= 1) < 0) break;
          r3.push(i4);
        } else if (i4 < 2048) {
          if ((t4 -= 2) < 0) break;
          r3.push(i4 >> 6 | 192, 63 & i4 | 128);
        } else if (i4 < 65536) {
          if ((t4 -= 3) < 0) break;
          r3.push(i4 >> 12 | 224, i4 >> 6 & 63 | 128, 63 & i4 | 128);
        } else {
          if (!(i4 < 1114112)) throw new Error("Invalid code point");
          if ((t4 -= 4) < 0) break;
          r3.push(i4 >> 18 | 240, i4 >> 12 & 63 | 128, i4 >> 6 & 63 | 128, 63 & i4 | 128);
        }
      }
      return r3;
    }
    function Y(e4) {
      return s3.toByteArray((function(e5) {
        if ((e5 = (e5 = e5.split("=")[0]).trim().replace(j, "")).length < 2) return "";
        for (; e5.length % 4 != 0; ) e5 += "=";
        return e5;
      })(e4));
    }
    function z(e4, t4, i4, s4) {
      let n3;
      for (n3 = 0; n3 < s4 && !(n3 + i4 >= t4.length || n3 >= e4.length); ++n3) t4[n3 + i4] = e4[n3];
      return n3;
    }
    function K(e4, t4) {
      return e4 instanceof t4 || null != e4 && null != e4.constructor && null != e4.constructor.name && e4.constructor.name === t4.name;
    }
    function J(e4) {
      return e4 != e4;
    }
    const Q = (function() {
      const e4 = "0123456789abcdef", t4 = new Array(256);
      for (let i4 = 0; i4 < 16; ++i4) {
        const s4 = 16 * i4;
        for (let n3 = 0; n3 < 16; ++n3) t4[s4 + n3] = e4[i4] + e4[n3];
      }
      return t4;
    })();
    function Z(e4) {
      return "undefined" == typeof BigInt ? $ : e4;
    }
    function $() {
      throw new Error("BigInt not supported");
    }
  }, 1083(e3) {
    e3.exports = { ClientSide: "csai", ServerSide: "ssai" };
  }, 1129(e3, t3, i3) {
    var s3 = i3(525), n2 = s3.find, r2 = s3.NAMESPACE;
    function a2(e4) {
      return "" !== e4;
    }
    function o(e4, t4) {
      return e4.hasOwnProperty(t4) || (e4[t4] = true), e4;
    }
    function c(e4) {
      if (!e4) return [];
      var t4, i4 = (t4 = e4) ? t4.split(/[\t\n\f\r ]+/).filter(a2) : [];
      return Object.keys(i4.reduce(o, {}));
    }
    function l(e4, t4) {
      for (var i4 in e4) Object.prototype.hasOwnProperty.call(e4, i4) && (t4[i4] = e4[i4]);
    }
    function d(e4, t4) {
      var i4 = e4.prototype;
      if (!(i4 instanceof t4)) {
        let s4 = function() {
        };
        s4.prototype = t4.prototype, l(i4, s4 = new s4()), e4.prototype = i4 = s4;
      }
      i4.constructor != e4 && (i4.constructor = e4);
    }
    var u = {}, h = u.ELEMENT_NODE = 1, p = u.ATTRIBUTE_NODE = 2, g = u.TEXT_NODE = 3, f = u.CDATA_SECTION_NODE = 4, m = u.ENTITY_REFERENCE_NODE = 5, v = u.ENTITY_NODE = 6, y = u.PROCESSING_INSTRUCTION_NODE = 7, T = u.COMMENT_NODE = 8, S = u.DOCUMENT_NODE = 9, E = u.DOCUMENT_TYPE_NODE = 10, b = u.DOCUMENT_FRAGMENT_NODE = 11, A = u.NOTATION_NODE = 12, w = {}, _ = {}, I = (w.INDEX_SIZE_ERR = (_[1] = "Index size error", 1), w.DOMSTRING_SIZE_ERR = (_[2] = "DOMString size error", 2), w.HIERARCHY_REQUEST_ERR = (_[3] = "Hierarchy request error", 3)), P = (w.WRONG_DOCUMENT_ERR = (_[4] = "Wrong document", 4), w.INVALID_CHARACTER_ERR = (_[5] = "Invalid character", 5), w.NO_DATA_ALLOWED_ERR = (_[6] = "No data allowed", 6), w.NO_MODIFICATION_ALLOWED_ERR = (_[7] = "No modification allowed", 7), w.NOT_FOUND_ERR = (_[8] = "Not found", 8)), R = (w.NOT_SUPPORTED_ERR = (_[9] = "Not supported", 9), w.INUSE_ATTRIBUTE_ERR = (_[10] = "Attribute in use", 10));
    function D(e4, t4) {
      if (t4 instanceof Error) var i4 = t4;
      else i4 = this, Error.call(this, _[e4]), this.message = _[e4], Error.captureStackTrace && Error.captureStackTrace(this, D);
      return i4.code = e4, t4 && (this.message = this.message + ": " + t4), i4;
    }
    function N() {
    }
    function L(e4, t4) {
      this._node = e4, this._refresh = t4, C(this);
    }
    function C(e4) {
      var t4 = e4._node._inc || e4._node.ownerDocument._inc;
      if (e4._inc !== t4) {
        var i4 = e4._refresh(e4._node);
        if (Te(e4, "length", i4.length), !e4.$$length || i4.length < e4.$$length) for (var s4 = i4.length; s4 in e4; s4++) Object.prototype.hasOwnProperty.call(e4, s4) && delete e4[s4];
        l(i4, e4), e4._inc = t4;
      }
    }
    function O() {
    }
    function B(e4, t4) {
      for (var i4 = e4.length; i4--; ) if (e4[i4] === t4) return i4;
    }
    function k(e4, t4, i4, s4) {
      if (s4 ? t4[B(t4, s4)] = i4 : t4[t4.length++] = i4, e4) {
        i4.ownerElement = e4;
        var n3 = e4.ownerDocument;
        n3 && (s4 && X(n3, e4, s4), o2 = e4, c2 = i4, (a3 = n3) && a3._inc++, c2.namespaceURI === r2.XMLNS && (o2._nsMap[c2.prefix ? c2.localName : ""] = c2.value));
      }
      var a3, o2, c2;
    }
    function x(e4, t4, i4) {
      var s4 = B(t4, i4);
      if (!(s4 >= 0)) throw new D(P, new Error(e4.tagName + "@" + i4));
      for (var n3 = t4.length - 1; s4 < n3; ) t4[s4] = t4[++s4];
      if (t4.length = n3, e4) {
        var r3 = e4.ownerDocument;
        r3 && (X(r3, e4, i4), i4.ownerElement = null);
      }
    }
    function M() {
    }
    function U() {
    }
    function V(e4) {
      return ("<" == e4 ? "&lt;" : ">" == e4 && "&gt;") || "&" == e4 && "&amp;" || '"' == e4 && "&quot;" || "&#" + e4.charCodeAt() + ";";
    }
    function q(e4, t4) {
      if (t4(e4)) return true;
      if (e4 = e4.firstChild) do {
        if (q(e4, t4)) return true;
      } while (e4 = e4.nextSibling);
    }
    function F() {
      this.ownerDocument = this;
    }
    function X(e4, t4, i4, s4) {
      e4 && e4._inc++, i4.namespaceURI === r2.XMLNS && delete t4._nsMap[i4.prefix ? i4.localName : ""];
    }
    function H(e4, t4, i4) {
      if (e4 && e4._inc) {
        e4._inc++;
        var s4 = t4.childNodes;
        if (i4) s4[s4.length++] = i4;
        else {
          for (var n3 = t4.firstChild, r3 = 0; n3; ) s4[r3++] = n3, n3 = n3.nextSibling;
          s4.length = r3, delete s4[s4.length];
        }
      }
    }
    function G(e4, t4) {
      var i4 = t4.previousSibling, s4 = t4.nextSibling;
      return i4 ? i4.nextSibling = s4 : e4.firstChild = s4, s4 ? s4.previousSibling = i4 : e4.lastChild = i4, t4.parentNode = null, t4.previousSibling = null, t4.nextSibling = null, H(e4.ownerDocument, e4), t4;
    }
    function j(e4) {
      return e4 && e4.nodeType === U.DOCUMENT_TYPE_NODE;
    }
    function W(e4) {
      return e4 && e4.nodeType === U.ELEMENT_NODE;
    }
    function Y(e4) {
      return e4 && e4.nodeType === U.TEXT_NODE;
    }
    function z(e4, t4) {
      var i4 = e4.childNodes || [];
      if (n2(i4, W) || j(t4)) return false;
      var s4 = n2(i4, j);
      return !(t4 && s4 && i4.indexOf(s4) > i4.indexOf(t4));
    }
    function K(e4, t4) {
      var i4 = e4.childNodes || [];
      if (n2(i4, function(e5) {
        return W(e5) && e5 !== t4;
      })) return false;
      var s4 = n2(i4, j);
      return !(t4 && s4 && i4.indexOf(s4) > i4.indexOf(t4));
    }
    function J(e4, t4, i4) {
      var s4 = e4.childNodes || [], r3 = t4.childNodes || [];
      if (t4.nodeType === U.DOCUMENT_FRAGMENT_NODE) {
        var a3 = r3.filter(W);
        if (a3.length > 1 || n2(r3, Y)) throw new D(I, "More than one element or text in fragment");
        if (1 === a3.length && !z(e4, i4)) throw new D(I, "Element in fragment can not be inserted before doctype");
      }
      if (W(t4) && !z(e4, i4)) throw new D(I, "Only one element can be added and only after doctype");
      if (j(t4)) {
        if (n2(s4, j)) throw new D(I, "Only one doctype is allowed");
        var o2 = n2(s4, W);
        if (i4 && s4.indexOf(o2) < s4.indexOf(i4)) throw new D(I, "Doctype can only be inserted before an element");
        if (!i4 && o2) throw new D(I, "Doctype can not be appended since element is present");
      }
    }
    function Q(e4, t4, i4) {
      var s4 = e4.childNodes || [], r3 = t4.childNodes || [];
      if (t4.nodeType === U.DOCUMENT_FRAGMENT_NODE) {
        var a3 = r3.filter(W);
        if (a3.length > 1 || n2(r3, Y)) throw new D(I, "More than one element or text in fragment");
        if (1 === a3.length && !K(e4, i4)) throw new D(I, "Element in fragment can not be inserted before doctype");
      }
      if (W(t4) && !K(e4, i4)) throw new D(I, "Only one element can be added and only after doctype");
      if (j(t4)) {
        if (n2(s4, function(e5) {
          return j(e5) && e5 !== i4;
        })) throw new D(I, "Only one doctype is allowed");
        var o2 = n2(s4, W);
        if (i4 && s4.indexOf(o2) < s4.indexOf(i4)) throw new D(I, "Doctype can only be inserted before an element");
      }
    }
    function Z(e4, t4, i4, s4) {
      (function(e5, t5, i5) {
        if (!(s5 = e5) || s5.nodeType !== U.DOCUMENT_NODE && s5.nodeType !== U.DOCUMENT_FRAGMENT_NODE && s5.nodeType !== U.ELEMENT_NODE) throw new D(I, "Unexpected parent node type " + e5.nodeType);
        var s5;
        if (i5 && i5.parentNode !== e5) throw new D(P, "child not in parent");
        if (!(function(e6) {
          return e6 && (W(e6) || Y(e6) || j(e6) || e6.nodeType === U.DOCUMENT_FRAGMENT_NODE || e6.nodeType === U.COMMENT_NODE || e6.nodeType === U.PROCESSING_INSTRUCTION_NODE);
        })(t5) || j(t5) && e5.nodeType !== U.DOCUMENT_NODE) throw new D(I, "Unexpected node type " + t5.nodeType + " for parent node type " + e5.nodeType);
      })(e4, t4, i4), e4.nodeType === U.DOCUMENT_NODE && (s4 || J)(e4, t4, i4);
      var n3 = t4.parentNode;
      if (n3 && n3.removeChild(t4), t4.nodeType === b) {
        var r3 = t4.firstChild;
        if (null == r3) return t4;
        var a3 = t4.lastChild;
      } else r3 = a3 = t4;
      var o2 = i4 ? i4.previousSibling : e4.lastChild;
      r3.previousSibling = o2, a3.nextSibling = i4, o2 ? o2.nextSibling = r3 : e4.firstChild = r3, null == i4 ? e4.lastChild = a3 : i4.previousSibling = a3;
      do {
        r3.parentNode = e4, $(r3, e4.ownerDocument || e4);
      } while (r3 !== a3 && (r3 = r3.nextSibling));
      return H(e4.ownerDocument || e4, e4), t4.nodeType == b && (t4.firstChild = t4.lastChild = null), t4;
    }
    function $(e4, t4) {
      if (e4.ownerDocument !== t4) {
        if (e4.ownerDocument = t4, e4.nodeType === h && e4.attributes) for (var i4 = 0; i4 < e4.attributes.length; i4++) {
          var s4 = e4.attributes.item(i4);
          s4 && (s4.ownerDocument = t4);
        }
        for (var n3 = e4.firstChild; n3; ) $(n3, t4), n3 = n3.nextSibling;
      }
    }
    function ee() {
      this._nsMap = {};
    }
    function te() {
    }
    function ie() {
    }
    function se() {
    }
    function ne() {
    }
    function re() {
    }
    function ae() {
    }
    function oe() {
    }
    function ce() {
    }
    function le() {
    }
    function de() {
    }
    function ue() {
    }
    function he() {
    }
    function pe(e4, t4) {
      var i4 = [], s4 = 9 == this.nodeType && this.documentElement || this, n3 = s4.prefix, r3 = s4.namespaceURI;
      if (r3 && null == n3 && null == (n3 = s4.lookupPrefix(r3))) var a3 = [{ namespace: r3, prefix: null }];
      return me(this, i4, e4, t4, a3), i4.join("");
    }
    function ge(e4, t4, i4) {
      var s4 = e4.prefix || "", n3 = e4.namespaceURI;
      if (!n3) return false;
      if ("xml" === s4 && n3 === r2.XML || n3 === r2.XMLNS) return false;
      for (var a3 = i4.length; a3--; ) {
        var o2 = i4[a3];
        if (o2.prefix === s4) return o2.namespace !== n3;
      }
      return true;
    }
    function fe(e4, t4, i4) {
      e4.push(" ", t4, '="', i4.replace(/[<>&"\t\n\r]/g, V), '"');
    }
    function me(e4, t4, i4, s4, n3) {
      if (n3 || (n3 = []), s4) {
        if (!(e4 = s4(e4))) return;
        if ("string" == typeof e4) return void t4.push(e4);
      }
      switch (e4.nodeType) {
        case h:
          var a3 = e4.attributes, o2 = a3.length, c2 = e4.firstChild, l2 = e4.tagName, d2 = l2;
          if (!(i4 = r2.isHTML(e4.namespaceURI) || i4) && !e4.prefix && e4.namespaceURI) {
            for (var u2, v2 = 0; v2 < a3.length; v2++) if ("xmlns" === a3.item(v2).name) {
              u2 = a3.item(v2).value;
              break;
            }
            if (!u2) {
              for (var A2 = n3.length - 1; A2 >= 0; A2--) if ("" === (w2 = n3[A2]).prefix && w2.namespace === e4.namespaceURI) {
                u2 = w2.namespace;
                break;
              }
            }
            if (u2 !== e4.namespaceURI) for (A2 = n3.length - 1; A2 >= 0; A2--) {
              var w2;
              if ((w2 = n3[A2]).namespace === e4.namespaceURI) {
                w2.prefix && (d2 = w2.prefix + ":" + l2);
                break;
              }
            }
          }
          t4.push("<", d2);
          for (var _2 = 0; _2 < o2; _2++) "xmlns" == (I2 = a3.item(_2)).prefix ? n3.push({ prefix: I2.localName, namespace: I2.value }) : "xmlns" == I2.nodeName && n3.push({ prefix: "", namespace: I2.value });
          for (_2 = 0; _2 < o2; _2++) {
            var I2, P2, R2;
            ge(I2 = a3.item(_2), 0, n3) && (fe(t4, (P2 = I2.prefix || "") ? "xmlns:" + P2 : "xmlns", R2 = I2.namespaceURI), n3.push({ prefix: P2, namespace: R2 })), me(I2, t4, i4, s4, n3);
          }
          if (l2 === d2 && ge(e4, 0, n3) && (fe(t4, (P2 = e4.prefix || "") ? "xmlns:" + P2 : "xmlns", R2 = e4.namespaceURI), n3.push({ prefix: P2, namespace: R2 })), c2 || i4 && !/^(?:meta|link|img|br|hr|input)$/i.test(l2)) {
            if (t4.push(">"), i4 && /^script$/i.test(l2)) for (; c2; ) c2.data ? t4.push(c2.data) : me(c2, t4, i4, s4, n3.slice()), c2 = c2.nextSibling;
            else for (; c2; ) me(c2, t4, i4, s4, n3.slice()), c2 = c2.nextSibling;
            t4.push("</", d2, ">");
          } else t4.push("/>");
          return;
        case S:
        case b:
          for (c2 = e4.firstChild; c2; ) me(c2, t4, i4, s4, n3.slice()), c2 = c2.nextSibling;
          return;
        case p:
          return fe(t4, e4.name, e4.value);
        case g:
          return t4.push(e4.data.replace(/[<&>]/g, V));
        case f:
          return t4.push("<![CDATA[", e4.data, "]]>");
        case T:
          return t4.push("<!--", e4.data, "-->");
        case E:
          var D2 = e4.publicId, N2 = e4.systemId;
          if (t4.push("<!DOCTYPE ", e4.name), D2) t4.push(" PUBLIC ", D2), N2 && "." != N2 && t4.push(" ", N2), t4.push(">");
          else if (N2 && "." != N2) t4.push(" SYSTEM ", N2, ">");
          else {
            var L2 = e4.internalSubset;
            L2 && t4.push(" [", L2, "]"), t4.push(">");
          }
          return;
        case y:
          return t4.push("<?", e4.target, " ", e4.data, "?>");
        case m:
          return t4.push("&", e4.nodeName, ";");
        default:
          t4.push("??", e4.nodeName);
      }
    }
    function ve(e4, t4, i4) {
      var s4;
      switch (t4.nodeType) {
        case h:
          (s4 = t4.cloneNode(false)).ownerDocument = e4;
        case b:
          break;
        case p:
          i4 = true;
      }
      if (s4 || (s4 = t4.cloneNode(false)), s4.ownerDocument = e4, s4.parentNode = null, i4) for (var n3 = t4.firstChild; n3; ) s4.appendChild(ve(e4, n3, i4)), n3 = n3.nextSibling;
      return s4;
    }
    function ye(e4, t4, i4) {
      var s4 = new t4.constructor();
      for (var n3 in t4) if (Object.prototype.hasOwnProperty.call(t4, n3)) {
        var r3 = t4[n3];
        "object" != typeof r3 && r3 != s4[n3] && (s4[n3] = r3);
      }
      switch (t4.childNodes && (s4.childNodes = new N()), s4.ownerDocument = e4, s4.nodeType) {
        case h:
          var a3 = t4.attributes, o2 = s4.attributes = new O(), c2 = a3.length;
          o2._ownerElement = s4;
          for (var l2 = 0; l2 < c2; l2++) s4.setAttributeNode(ye(e4, a3.item(l2), true));
          break;
        case p:
          i4 = true;
      }
      if (i4) for (var d2 = t4.firstChild; d2; ) s4.appendChild(ye(e4, d2, i4)), d2 = d2.nextSibling;
      return s4;
    }
    function Te(e4, t4, i4) {
      e4[t4] = i4;
    }
    w.INVALID_STATE_ERR = (_[11] = "Invalid state", 11), w.SYNTAX_ERR = (_[12] = "Syntax error", 12), w.INVALID_MODIFICATION_ERR = (_[13] = "Invalid modification", 13), w.NAMESPACE_ERR = (_[14] = "Invalid namespace", 14), w.INVALID_ACCESS_ERR = (_[15] = "Invalid access", 15), D.prototype = Error.prototype, l(w, D), N.prototype = { length: 0, item: function(e4) {
      return e4 >= 0 && e4 < this.length ? this[e4] : null;
    }, toString: function(e4, t4) {
      for (var i4 = [], s4 = 0; s4 < this.length; s4++) me(this[s4], i4, e4, t4);
      return i4.join("");
    }, filter: function(e4) {
      return Array.prototype.filter.call(this, e4);
    }, indexOf: function(e4) {
      return Array.prototype.indexOf.call(this, e4);
    } }, L.prototype.item = function(e4) {
      return C(this), this[e4] || null;
    }, d(L, N), O.prototype = { length: 0, item: N.prototype.item, getNamedItem: function(e4) {
      for (var t4 = this.length; t4--; ) {
        var i4 = this[t4];
        if (i4.nodeName == e4) return i4;
      }
    }, setNamedItem: function(e4) {
      var t4 = e4.ownerElement;
      if (t4 && t4 != this._ownerElement) throw new D(R);
      var i4 = this.getNamedItem(e4.nodeName);
      return k(this._ownerElement, this, e4, i4), i4;
    }, setNamedItemNS: function(e4) {
      var t4, i4 = e4.ownerElement;
      if (i4 && i4 != this._ownerElement) throw new D(R);
      return t4 = this.getNamedItemNS(e4.namespaceURI, e4.localName), k(this._ownerElement, this, e4, t4), t4;
    }, removeNamedItem: function(e4) {
      var t4 = this.getNamedItem(e4);
      return x(this._ownerElement, this, t4), t4;
    }, removeNamedItemNS: function(e4, t4) {
      var i4 = this.getNamedItemNS(e4, t4);
      return x(this._ownerElement, this, i4), i4;
    }, getNamedItemNS: function(e4, t4) {
      for (var i4 = this.length; i4--; ) {
        var s4 = this[i4];
        if (s4.localName == t4 && s4.namespaceURI == e4) return s4;
      }
      return null;
    } }, M.prototype = { hasFeature: function(e4, t4) {
      return true;
    }, createDocument: function(e4, t4, i4) {
      var s4 = new F();
      if (s4.implementation = this, s4.childNodes = new N(), s4.doctype = i4 || null, i4 && s4.appendChild(i4), t4) {
        var n3 = s4.createElementNS(e4, t4);
        s4.appendChild(n3);
      }
      return s4;
    }, createDocumentType: function(e4, t4, i4) {
      var s4 = new ae();
      return s4.name = e4, s4.nodeName = e4, s4.publicId = t4 || "", s4.systemId = i4 || "", s4;
    } }, U.prototype = { firstChild: null, lastChild: null, previousSibling: null, nextSibling: null, attributes: null, parentNode: null, childNodes: null, ownerDocument: null, nodeValue: null, namespaceURI: null, prefix: null, localName: null, insertBefore: function(e4, t4) {
      return Z(this, e4, t4);
    }, replaceChild: function(e4, t4) {
      Z(this, e4, t4, Q), t4 && this.removeChild(t4);
    }, removeChild: function(e4) {
      return G(this, e4);
    }, appendChild: function(e4) {
      return this.insertBefore(e4, null);
    }, hasChildNodes: function() {
      return null != this.firstChild;
    }, cloneNode: function(e4) {
      return ye(this.ownerDocument || this, this, e4);
    }, normalize: function() {
      for (var e4 = this.firstChild; e4; ) {
        var t4 = e4.nextSibling;
        t4 && t4.nodeType == g && e4.nodeType == g ? (this.removeChild(t4), e4.appendData(t4.data)) : (e4.normalize(), e4 = t4);
      }
    }, isSupported: function(e4, t4) {
      return this.ownerDocument.implementation.hasFeature(e4, t4);
    }, hasAttributes: function() {
      return this.attributes.length > 0;
    }, lookupPrefix: function(e4) {
      for (var t4 = this; t4; ) {
        var i4 = t4._nsMap;
        if (i4) {
          for (var s4 in i4) if (Object.prototype.hasOwnProperty.call(i4, s4) && i4[s4] === e4) return s4;
        }
        t4 = t4.nodeType == p ? t4.ownerDocument : t4.parentNode;
      }
      return null;
    }, lookupNamespaceURI: function(e4) {
      for (var t4 = this; t4; ) {
        var i4 = t4._nsMap;
        if (i4 && Object.prototype.hasOwnProperty.call(i4, e4)) return i4[e4];
        t4 = t4.nodeType == p ? t4.ownerDocument : t4.parentNode;
      }
      return null;
    }, isDefaultNamespace: function(e4) {
      return null == this.lookupPrefix(e4);
    } }, l(u, U), l(u, U.prototype), F.prototype = { nodeName: "#document", nodeType: S, doctype: null, documentElement: null, _inc: 1, insertBefore: function(e4, t4) {
      if (e4.nodeType == b) {
        for (var i4 = e4.firstChild; i4; ) {
          var s4 = i4.nextSibling;
          this.insertBefore(i4, t4), i4 = s4;
        }
        return e4;
      }
      return Z(this, e4, t4), $(e4, this), null === this.documentElement && e4.nodeType === h && (this.documentElement = e4), e4;
    }, removeChild: function(e4) {
      return this.documentElement == e4 && (this.documentElement = null), G(this, e4);
    }, replaceChild: function(e4, t4) {
      Z(this, e4, t4, Q), $(e4, this), t4 && this.removeChild(t4), W(e4) && (this.documentElement = e4);
    }, importNode: function(e4, t4) {
      return ve(this, e4, t4);
    }, getElementById: function(e4) {
      var t4 = null;
      return q(this.documentElement, function(i4) {
        if (i4.nodeType == h && i4.getAttribute("id") == e4) return t4 = i4, true;
      }), t4;
    }, getElementsByClassName: function(e4) {
      var t4 = c(e4);
      return new L(this, function(i4) {
        var s4 = [];
        return t4.length > 0 && q(i4.documentElement, function(n3) {
          if (n3 !== i4 && n3.nodeType === h) {
            var r3 = n3.getAttribute("class");
            if (r3) {
              var a3 = e4 === r3;
              if (!a3) {
                var o2 = c(r3);
                a3 = t4.every((l2 = o2, function(e5) {
                  return l2 && -1 !== l2.indexOf(e5);
                }));
              }
              a3 && s4.push(n3);
            }
          }
          var l2;
        }), s4;
      });
    }, createElement: function(e4) {
      var t4 = new ee();
      return t4.ownerDocument = this, t4.nodeName = e4, t4.tagName = e4, t4.localName = e4, t4.childNodes = new N(), (t4.attributes = new O())._ownerElement = t4, t4;
    }, createDocumentFragment: function() {
      var e4 = new de();
      return e4.ownerDocument = this, e4.childNodes = new N(), e4;
    }, createTextNode: function(e4) {
      var t4 = new se();
      return t4.ownerDocument = this, t4.appendData(e4), t4;
    }, createComment: function(e4) {
      var t4 = new ne();
      return t4.ownerDocument = this, t4.appendData(e4), t4;
    }, createCDATASection: function(e4) {
      var t4 = new re();
      return t4.ownerDocument = this, t4.appendData(e4), t4;
    }, createProcessingInstruction: function(e4, t4) {
      var i4 = new ue();
      return i4.ownerDocument = this, i4.tagName = i4.nodeName = i4.target = e4, i4.nodeValue = i4.data = t4, i4;
    }, createAttribute: function(e4) {
      var t4 = new te();
      return t4.ownerDocument = this, t4.name = e4, t4.nodeName = e4, t4.localName = e4, t4.specified = true, t4;
    }, createEntityReference: function(e4) {
      var t4 = new le();
      return t4.ownerDocument = this, t4.nodeName = e4, t4;
    }, createElementNS: function(e4, t4) {
      var i4 = new ee(), s4 = t4.split(":"), n3 = i4.attributes = new O();
      return i4.childNodes = new N(), i4.ownerDocument = this, i4.nodeName = t4, i4.tagName = t4, i4.namespaceURI = e4, 2 == s4.length ? (i4.prefix = s4[0], i4.localName = s4[1]) : i4.localName = t4, n3._ownerElement = i4, i4;
    }, createAttributeNS: function(e4, t4) {
      var i4 = new te(), s4 = t4.split(":");
      return i4.ownerDocument = this, i4.nodeName = t4, i4.name = t4, i4.namespaceURI = e4, i4.specified = true, 2 == s4.length ? (i4.prefix = s4[0], i4.localName = s4[1]) : i4.localName = t4, i4;
    } }, d(F, U), ee.prototype = { nodeType: h, hasAttribute: function(e4) {
      return null != this.getAttributeNode(e4);
    }, getAttribute: function(e4) {
      var t4 = this.getAttributeNode(e4);
      return t4 && t4.value || "";
    }, getAttributeNode: function(e4) {
      return this.attributes.getNamedItem(e4);
    }, setAttribute: function(e4, t4) {
      var i4 = this.ownerDocument.createAttribute(e4);
      i4.value = i4.nodeValue = "" + t4, this.setAttributeNode(i4);
    }, removeAttribute: function(e4) {
      var t4 = this.getAttributeNode(e4);
      t4 && this.removeAttributeNode(t4);
    }, appendChild: function(e4) {
      return e4.nodeType === b ? this.insertBefore(e4, null) : (t4 = this, (i4 = e4).parentNode && i4.parentNode.removeChild(i4), i4.parentNode = t4, i4.previousSibling = t4.lastChild, i4.nextSibling = null, i4.previousSibling ? i4.previousSibling.nextSibling = i4 : t4.firstChild = i4, t4.lastChild = i4, H(t4.ownerDocument, t4, i4), $(i4, t4.ownerDocument || t4), i4);
      var t4, i4;
    }, setAttributeNode: function(e4) {
      return this.attributes.setNamedItem(e4);
    }, setAttributeNodeNS: function(e4) {
      return this.attributes.setNamedItemNS(e4);
    }, removeAttributeNode: function(e4) {
      return this.attributes.removeNamedItem(e4.nodeName);
    }, removeAttributeNS: function(e4, t4) {
      var i4 = this.getAttributeNodeNS(e4, t4);
      i4 && this.removeAttributeNode(i4);
    }, hasAttributeNS: function(e4, t4) {
      return null != this.getAttributeNodeNS(e4, t4);
    }, getAttributeNS: function(e4, t4) {
      var i4 = this.getAttributeNodeNS(e4, t4);
      return i4 && i4.value || "";
    }, setAttributeNS: function(e4, t4, i4) {
      var s4 = this.ownerDocument.createAttributeNS(e4, t4);
      s4.value = s4.nodeValue = "" + i4, this.setAttributeNode(s4);
    }, getAttributeNodeNS: function(e4, t4) {
      return this.attributes.getNamedItemNS(e4, t4);
    }, getElementsByTagName: function(e4) {
      return new L(this, function(t4) {
        var i4 = [];
        return q(t4, function(s4) {
          s4 === t4 || s4.nodeType != h || "*" !== e4 && s4.tagName != e4 || i4.push(s4);
        }), i4;
      });
    }, getElementsByTagNameNS: function(e4, t4) {
      return new L(this, function(i4) {
        var s4 = [];
        return q(i4, function(n3) {
          n3 === i4 || n3.nodeType !== h || "*" !== e4 && n3.namespaceURI !== e4 || "*" !== t4 && n3.localName != t4 || s4.push(n3);
        }), s4;
      });
    } }, F.prototype.getElementsByTagName = ee.prototype.getElementsByTagName, F.prototype.getElementsByTagNameNS = ee.prototype.getElementsByTagNameNS, d(ee, U), te.prototype.nodeType = p, d(te, U), ie.prototype = { data: "", substringData: function(e4, t4) {
      return this.data.substring(e4, e4 + t4);
    }, appendData: function(e4) {
      e4 = this.data + e4, this.nodeValue = this.data = e4, this.length = e4.length;
    }, insertData: function(e4, t4) {
      this.replaceData(e4, 0, t4);
    }, appendChild: function(e4) {
      throw new Error(_[I]);
    }, deleteData: function(e4, t4) {
      this.replaceData(e4, t4, "");
    }, replaceData: function(e4, t4, i4) {
      i4 = this.data.substring(0, e4) + i4 + this.data.substring(e4 + t4), this.nodeValue = this.data = i4, this.length = i4.length;
    } }, d(ie, U), se.prototype = { nodeName: "#text", nodeType: g, splitText: function(e4) {
      var t4 = this.data, i4 = t4.substring(e4);
      t4 = t4.substring(0, e4), this.data = this.nodeValue = t4, this.length = t4.length;
      var s4 = this.ownerDocument.createTextNode(i4);
      return this.parentNode && this.parentNode.insertBefore(s4, this.nextSibling), s4;
    } }, d(se, ie), ne.prototype = { nodeName: "#comment", nodeType: T }, d(ne, ie), re.prototype = { nodeName: "#cdata-section", nodeType: f }, d(re, ie), ae.prototype.nodeType = E, d(ae, U), oe.prototype.nodeType = A, d(oe, U), ce.prototype.nodeType = v, d(ce, U), le.prototype.nodeType = m, d(le, U), de.prototype.nodeName = "#document-fragment", de.prototype.nodeType = b, d(de, U), ue.prototype.nodeType = y, d(ue, U), he.prototype.serializeToString = function(e4, t4, i4) {
      return pe.call(e4, t4, i4);
    }, U.prototype.toString = pe;
    try {
      if (Object.defineProperty) {
        let e4 = function(t4) {
          switch (t4.nodeType) {
            case h:
            case b:
              var i4 = [];
              for (t4 = t4.firstChild; t4; ) 7 !== t4.nodeType && 8 !== t4.nodeType && i4.push(e4(t4)), t4 = t4.nextSibling;
              return i4.join("");
            default:
              return t4.nodeValue;
          }
        };
        Object.defineProperty(L.prototype, "length", { get: function() {
          return C(this), this.$$length;
        } }), Object.defineProperty(U.prototype, "textContent", { get: function() {
          return e4(this);
        }, set: function(e5) {
          switch (this.nodeType) {
            case h:
            case b:
              for (; this.firstChild; ) this.removeChild(this.firstChild);
              (e5 || String(e5)) && this.appendChild(this.ownerDocument.createTextNode(e5));
              break;
            default:
              this.data = e5, this.value = e5, this.nodeValue = e5;
          }
        } }), Te = function(e5, t4, i4) {
          e5["$$" + t4] = i4;
        };
      }
    } catch (Se) {
    }
    t3.DocumentType = ae, t3.DOMException = D, t3.DOMImplementation = M, t3.Element = ee, t3.Node = U, t3.NodeList = N, t3.XMLSerializer = he;
  }, 1146(e3, t3, i3) {
    i3.r(t3), i3.d(t3, { default: () => u });
    var s3 = i3(7686), n2 = i3(1577), r2 = i3(9835), a2 = i3.n(r2), o = i3(9637), c = i3.n(o), l = i3(5804), d = i3.n(l);
    class u {
      constructor(e4) {
        this.options = e4;
      }
      getUsername() {
        return this.options.userId ? this.options.userId : this.options["user.name"];
      }
      getProfileId() {
        return this.options.profileId;
      }
      getPluginVersion() {
        return s3.default.getPluginVersion();
      }
      getRequestNumber() {
        return Math.random();
      }
      getUserType() {
        return this.options["user.type"];
      }
      getAnonymousUser() {
        return this.options["user.anonymousId"];
      }
      getReferer() {
        let e4 = this.options.referer || "";
        return !e4 && "undefined" != typeof window && window.location && (e4 = window.location.href), e4;
      }
      getReferral() {
        let e4 = this.options.referral || "";
        return e4 || "undefined" == typeof document || (e4 = document.referrer), e4;
      }
      getPageName() {
        let e4 = this.options.title || "";
        return e4 || "undefined" == typeof document || (e4 = document.title), e4;
      }
      getLanguage() {
        return "undefined" != typeof navigator ? navigator.language : void 0;
      }
      getScreenResolution() {
        let e4;
        try {
          if (window && window.screen) {
            const t4 = window.devicePixelRatio || 1;
            e4 = window.screen.width * t4 + "x" + window.screen.height * t4;
          }
        } catch (t4) {
        }
        return e4;
      }
      getDeviceInfo() {
        let e4 = {};
        return this.getDeviceCode() && (e4.deviceCode = this.getDeviceCode()), this.getModel() && (e4.model = this.getModel()), this.getBrand() && (e4.brand = this.getBrand()), this.getDeviceType() && (e4.deviceType = this.getDeviceType()), this.getDeviceName() && (e4.deviceName = this.getDeviceName()), this.getOsName() && (e4.osName = this.getOsName()), this.getOsVersion() && (e4.osVersion = this.getOsVersion()), this.getBrowserName() && (e4.browserName = this.getBrowserName()), this.getBrowserVersion() && (e4.browserVersion = this.getBrowserVersion()), this.getBrowserType() && (e4.browserType = this.getBrowserType()), this.getBrowserEngine() && (e4.browserEngine = this.getBrowserEngine()), 0 !== Object.keys(e4).length ? e4 : void 0;
      }
      getDeviceCode() {
        return this.options["device.code"];
      }
      getModel() {
        return this.options["device.model"];
      }
      getBrand() {
        return this.options["device.brand"];
      }
      getDeviceType() {
        return this.options["device.type"];
      }
      getDeviceName() {
        return this.options["device.name"];
      }
      getOsName() {
        return this.options["device.osName"];
      }
      getOsVersion() {
        return this.options["device.osVersion"];
      }
      getBrowserName() {
        return this.options["device.browserName"];
      }
      getBrowserVersion() {
        return this.options["device.browserVersion"];
      }
      getBrowserType() {
        return this.options["device.browserType"];
      }
      getBrowserEngine() {
        return this.options["device.browserEngine"];
      }
      getIsBlocked() {
        return this.options["ad.blockerDetected"];
      }
      isMethodPostEnabled() {
        return this.options.method && this.options.method.toUpperCase() === c().POST;
      }
      getDeviceUUID() {
        let e4;
        return this.options["device.isAnonymous"] || (e4 = this.options["device.id"] || new (d())().getKey()), e4;
      }
      getLibVersion() {
        return a2();
      }
      getAppName() {
        return this.options["app.name"];
      }
      getAppReleaseVersion() {
        return this.options["app.releaseVersion"];
      }
      getIp() {
        return this.options["network.ip"];
      }
      getIsp() {
        return this.options["network.isp"];
      }
      getConnectionType() {
        return this.options["network.connectionType"];
      }
      getEDID() {
        const e4 = this.options["device.EDID"];
        return e4 ? e4.toString() : void 0;
      }
      getObfuscateIp() {
        return this.options["user.obfuscateIp"];
      }
      getPrivacyProtocol() {
        let e4 = this.options["user.privacyProtocol"];
        return "string" == typeof e4 && (e4 = e4.toLowerCase()), "optin" === e4 || "optout" === e4 ? e4 : void 0;
      }
      getCustomDimensions() {
        const e4 = this.options["content.customDimensions"];
        return "object" == typeof e4 ? e4 : void 0;
      }
      getExtraparam1() {
        return this.options["content.customDimension.1"];
      }
      getExtraparam2() {
        return this.options["content.customDimension.2"];
      }
      getExtraparam3() {
        return this.options["content.customDimension.3"];
      }
      getExtraparam4() {
        return this.options["content.customDimension.4"];
      }
      getExtraparam5() {
        return this.options["content.customDimension.5"];
      }
      getExtraparam6() {
        return this.options["content.customDimension.6"];
      }
      getExtraparam7() {
        return this.options["content.customDimension.7"];
      }
      getExtraparam8() {
        return this.options["content.customDimension.8"];
      }
      getExtraparam9() {
        return this.options["content.customDimension.9"];
      }
      getExtraparam10() {
        return this.options["content.customDimension.10"];
      }
      getExtraparam11() {
        return this.options["content.customDimension.11"];
      }
      getExtraparam12() {
        return this.options["content.customDimension.12"];
      }
      getExtraparam13() {
        return this.options["content.customDimension.13"];
      }
      getExtraparam14() {
        return this.options["content.customDimension.14"];
      }
      getExtraparam15() {
        return this.options["content.customDimension.15"];
      }
      getExtraparam16() {
        return this.options["content.customDimension.16"];
      }
      getExtraparam17() {
        return this.options["content.customDimension.17"];
      }
      getExtraparam18() {
        return this.options["content.customDimension.18"];
      }
      getExtraparam19() {
        return this.options["content.customDimension.19"];
      }
      getExtraparam20() {
        return this.options["content.customDimension.20"];
      }
      isParseManifest() {
        return this.options["parse.manifest"];
      }
      isParseLocationHeaderGetRequest() {
        return this.options["parse.locationHeader.get"];
      }
      isParseCdnNode() {
        return this.options["parse.cdnNode"];
      }
      isCDNParserHeaderGetRequest() {
        return this.options["parse.cdnParser.get"];
      }
      isCdnSwitch() {
        return this.options["parse.cdnSwitchHeader"];
      }
      getParseCdnNodeList() {
        return this.options["parse.cdnNode.list"];
      }
      getParseCdnNodeNameHeader() {
        return this.options["parse.cdnNameHeader"];
      }
      getParseNodeHeader() {
        return this.options["parse.cdnNodeHeader"];
      }
      canOverwriteAdapters() {
        return n2.default.parseBoolean(this.options["adapters.overwrite"]);
      }
      getAdaptersProperties() {
        return this.options["adapters.properties"];
      }
      isAppAnalyticsAutoBegin() {
        return n2.default.parseBoolean(this.options["check.appAnalytics.autoBegin"]);
      }
      isAppAnalyticsEnabled() {
        return n2.default.parseBoolean(this.options["check.appAnalytics.enabled"]);
      }
      isVideoAnalyticsEnabled() {
        return n2.default.parseBoolean(this.options["check.videoAnalytics.enabled"]);
      }
      isRefreshLMAConfigurationEnabled() {
        return n2.default.parseBoolean(this.options["lma.refresh.configuration.enabled"]);
      }
      isPluginLogsEnabled() {
        return n2.default.parseBoolean(this.options["debug.pluginLogs.enabled"]);
      }
      isPlayerLogsEnabled() {
        return n2.default.parseBoolean(this.options["debug.playerLogs.enabled"]);
      }
      refreshLMAConfigurationSeconds() {
        return this.options["lma.refresh.configuration.seconds"];
      }
      getPlayheadMonitorEnabled() {
        return this.options["playhead.monitor"];
      }
      getReadyStateMonitorEnabled() {
        return this.options["readyState.monitor"];
      }
    }
  }, 1151(e3, t3, i3) {
    var s3 = i3(2503), n2 = i3(3168), r2 = i3(3908), a2 = i3(8187), o = i3(3831), c = i3(4387), l = i3(1657), d = i3(3782);
    const { AnalyticsTag: u } = i3(2784), { default: h } = i3(7276);
    var p = s3.extend({ constructor: function(e4) {
      p.__super__.constructor.apply(this, arguments), this.plugin = e4, this._realResource = void 0, this._transportFormat = void 0, this._initResource = void 0, this._cdnName = void 0, this._cdnNodeHost = void 0, this._cdnNodeTypeString = void 0, this._cdnNodeType = void 0, this._responses = {}, this._processedResponses = {}, this._isBusy = false, this.transformName = "Resource";
    }, getResource: function() {
      return this._realResource;
    }, _getInitialCdnResource: function() {
      return this._realResource || this._initResource;
    }, getTransportFormat: function() {
      return this._transportFormat;
    }, getCdnName: function() {
      return this._cdnName;
    }, getNodeHost: function() {
      return this._cdnNodeHost;
    }, getNodeTypeString: function() {
      return this._cdnNodeTypeString;
    }, getNodeType: function() {
      return this._cdnNodeType;
    }, getWaitParams: function() {
      if (this.isBlocking()) {
        var e4 = [];
        return this.plugin.options["parse.cdnNode"] && e4.push("cdn"), this.plugin.options["parse.manifest"] && e4.push("parsedResource", "transportFormat"), e4;
      }
      return [];
    }, init: function(e4) {
      e4 ? this._isBusy || (this._isBusy = true, this._cdnName = void 0, this._cdnNodeHost = void 0, this._cdnNodeTypeString = void 0, this._cdnNodeType = void 0, this._initResource = e4, this._parseManifestEnabled = this.plugin.isParseManifest(), this._cdnEnabled = this.plugin.isParseCdnNode(), this._cdnList = this.plugin.getParseCdnNodeList().slice(), r2.setBalancerHeaderName(this.plugin.getParseCdnNodeNameHeader(), this.plugin.getParseNodeHeader()), this._setTimeout(), this._parseManifestEnabled ? this._isFinalUrl(this._initResource) ? (this._realResource = this._initResource, this.done()) : this.parseManifest() : this._parseCDN()) : this.done();
    }, _isFinalUrl: function(e4) {
      const t4 = [".ts", ".mp4", ".m4s", ".cmfv", ".mp3"];
      e4 = e4 || "";
      for (const i4 in t4) {
        const s4 = t4[i4];
        if (e4.lastIndexOf(s4) === e4.length - s4.length) return true;
      }
      return false;
    }, _setTimeout: function() {
      const e4 = () => {
        this._isBusy && (this.done(), h.warn(u, "ResourceTransform has exceded the maximum execution time (3s) and will be aborted."));
      };
      try {
        this._parseTimeout = setTimeout(e4, 3e3);
      } catch (t4) {
        "undefined" != typeof atv ? this._parseTimeout = atv.setTimeout(e4, 3e3) : h.error(u, t4);
      }
    }, parseManifest: function(e4, t4) {
      const i4 = this.plugin.options["parse.manifest.auth"], s4 = this.plugin.isParseLocationHeaderGetRequest(), r3 = this.plugin.isParseManifest(), a3 = this.plugin.options["parse.manifest.lastChunk"] || false, c2 = new l(i4);
      c2.setGetRequest(r3 || s4);
      const d2 = new o(i4);
      d2.setParseLastChunk(a3);
      const u2 = new n2(i4);
      u2.setParseLastChunk(a3);
      const h2 = [c2, d2, u2];
      this._parseManifest(h2, e4, t4 || this._initResource);
    }, _parseManifest: function(e4, t4, i4, s4) {
      if (e4.length > 0) {
        const n3 = e4[0];
        n3.shouldExecute(t4) ? (n3.on(c.Event.DONE, () => {
          this._parseManifest(e4.slice(1, e4.length), n3.getLastManifest(), n3.getResource(), n3.getTransportFormat() || s4);
        }), n3.parse(i4, t4)) : this._parseManifest(e4.slice(1, e4.length), t4, i4, s4);
      } else this._transportFormat = s4, this._realResource = i4, this._parseCDN();
    }, _parseCDN: function() {
      if (this.plugin.isCdnSwitch()) this.switchDetector = new a2(this.plugin), this.switchDetector.on(a2.Events.DONE, (e4) => {
        this._cdnName = e4.data, this.done();
      }), this.switchDetector.on(a2.Events.ERROR, () => {
        this.done();
      }), this.switchDetector.init();
      else if (this._cdnEnabled && this._cdnList.length > 0) {
        const e4 = this._cdnList.shift(), t4 = r2.create(e4);
        if (t4) {
          this._cleanExpiredResponses();
          const e5 = this.plugin.isCDNParserHeaderGetRequest() ? "GET" : "HEAD";
          t4.setRequestMethod(e5), t4.on(r2.Event.DONE, () => {
            this._responses[this._getInitialCdnResource()] = t4.getResponses(), this._processedResponses[this._getInitialCdnResource()] = (/* @__PURE__ */ new Date()).getTime(), this._cdnName = t4.getParsedCdnName(), this._cdnNodeHost = t4.getParsedNodeHost(), this._cdnNodeTypeString = t4.getParsedNodeTypeString(), this._cdnNodeType = t4.getParsedNodeType(), this.getNodeHost() ? this.done() : this._parseCDN();
          }), t4.parse(this._getInitialCdnResource(), this._responses[this._getInitialCdnResource()] || {});
        } else this._parseCDN();
      } else this.done();
    }, _cleanExpiredResponses: function() {
      try {
        Object.keys(this._processedResponses).forEach((e4) => {
          const t4 = this._processedResponses[e4];
          (/* @__PURE__ */ new Date()).getTime() - t4 > 6e4 && (delete this._processedResponses[e4], delete this._responses[e4]);
        });
      } catch (e4) {
        h.debug(u, "Error cleaning up old processed responses:", e4);
      }
    }, parse: function(e4) {
      if (e4.service === d.Service.START) {
        const t4 = this.plugin.requestBuilder.lastSent;
        t4.parsedResource = e4.params.parsedResource = this.getResource() || e4.params.parsedResource, t4.transportFormat = e4.params.transportFormat = this.getTransportFormat() || e4.params.transportFormat, this._cdnEnabled && (t4.cdn = e4.params.cdn = e4.params.cdn || this.getCdnName(), t4.nodeHost = e4.params.nodeHost = this.getNodeHost() || e4.params.nodeHost, t4.nodeType = e4.params.nodeType = this.getNodeType() || e4.params.nodeType, t4.nodeTypeString = e4.params.nodeTypeString = this.getNodeTypeString() || e4.params.nodeTypeString);
      }
    } });
    e3.exports = p;
  }, 1280(e3) {
    e3.exports = function(e4) {
      e4["network.ip"] = void 0, e4["network.isp"] = void 0, e4["network.connectionType"] = void 0;
    };
  }, 1516(e3, t3, i3) {
    var s3 = i3(1593), n2 = i3(7680), r2 = i3(7061);
    const { default: a2 } = i3(7276);
    var o = i3(3782), c = i3(2507);
    const { default: l } = i3(1577);
    var d = i3(5292), u = i3(2071), h = i3(2995), p = i3(6424);
    const { default: g } = i3(3473), { default: f } = i3(7686), { default: m } = i3(3555), { default: v } = i3(61), { ExpireDefault: y, Method: T, AnalyticsTag: S, CoreEvents: E } = i3(2784);
    var b = s3.extend({ constructor: function(e4, t4, i4, s4) {
      this._key = e4, this.plugin = t4, this.isInitiated = false, this.isAdsManifestSent = false, this.isAdsPreFinished = false, this.isAdsPreJoined = false, this.playedPostrolls = 0, this.isBreakStarted = false, this.initChrono = new n2(), this.options = new r2(i4), this._adNumber = 0, this._adNumberInBreak = 0, this._initialPrerollTime = 0;
      const a3 = 1e3 * f.getInstance().getFastDataService().getViewTimeoutTime();
      this.expirationManager = new g(a3, y.DEFAULT_MAX_DURATION_VIEW_MS), f.getInstance().subscribeListener(this._coreEventListener.bind(this)), this._currentPingTime = void 0, this.requestBuilder = new u(), this.hybridNetwork = new h(), this.resizeScrollDetector = new p(t4, this), this._adapter = null, this._adsAdapter = null, this._chronos = [], this._chronosObject = {}, s4 && this.setAdapter(s4, t4), this._pluginLogsQueue = [], this.lastEventTime = null, this.lastKnownLocation = void 0, this.isFetchingLocation = false, this._previousVideoMetrics = null, this.sendingPings = false, this._startPings();
    }, mergeOptions: function(e4) {
      e4 && this.options.setOptions(e4, this.options);
    }, setVideoOptions: function(e4) {
      e4 && this.options.setOptions(e4);
    }, updateCustomMetrics: function(e4) {
      e4 && this.options.setOptions(e4, void 0, true);
    }, getVideoKey: function() {
      return this._key;
    }, nextView: function() {
      return this._viewIndex = (/* @__PURE__ */ new Date()).getTime(), this._viewCode = f.getInstance().getFastDataSessionToken(), f.getInstance().registerCommonVariable(v.Products.VIDEO_ANALYTICS, v.AnalyticsVariables.VIEW_CODE, this._viewIndex), this.getViewCode();
    }, getViewCode: function() {
      const e4 = f.getInstance().getFastDataSessionToken();
      return 0 === e4.length || this._viewCode && this._viewCode === e4 || (this._viewCode = e4), this._viewCode + (this._viewIndex ? "_".concat(this._viewIndex) : "");
    }, startChrono: function(e4) {
      e4 && this._chronos && Array.isArray(this._chronos) && (this.removeChrono(e4), this._chronos.push({ event: e4, start: (/* @__PURE__ */ new Date()).getTime() }));
    }, stopChrono: function(e4) {
      if (e4 && this._chronos && Array.isArray(this._chronos)) {
        for (let i4 = 0; i4 < this._chronos.length; i4++) if (this._chronos[i4].event === e4) {
          var t4 = (/* @__PURE__ */ new Date()).getTime();
          this._chronos[i4].end = t4, this._chronos[i4].start && (this._chronos[i4].duration = t4 - this._chronos[i4].start);
          break;
        }
      }
    }, removeChrono: function(e4) {
      if (e4 && this._chronos && Array.isArray(this._chronos)) {
        for (let t4 = 0; t4 < this._chronos.length; t4++) if (this._chronos[t4].event === e4) {
          this._chronos.splice(t4, 1);
          break;
        }
      }
    }, setChronoDuration: function(e4, t4) {
      if (e4 && t4 && this._chronos && Array.isArray(this._chronos)) {
        var i4 = false;
        for (let s4 = 0; s4 < this._chronos.length; s4++) if (this._chronos[s4].event === e4) {
          this._chronos[s4].duration = t4, i4 = true;
          break;
        }
        i4 || this._chronos.push({ event: e4, start: (/* @__PURE__ */ new Date()).getTime(), duration: t4 });
      }
    }, getChronosEventParam: function() {
      const e4 = this._chronosObject || {};
      try {
        if (Object.keys(e4).length > 0) return e4;
        if (!this._chronos || 0 === this._chronos.length) return e4;
        for (let t4 = 0; t4 < this._chronos.length; t4++) {
          const i4 = this._chronos[t4], s4 = this._chronos[t4 + 1], n3 = i4.duration ? i4.duration : i4.end && i4.end > 0 ? i4.end - i4.start : s4 ? s4.start - i4.start : Date.now() - i4.start;
          e4[i4.event] = n3;
        }
        this._chronosObject = e4;
      } catch (t4) {
        a2.debug(S, "Error calculating chronos:", t4);
      }
      return e4;
    }, resetChronos: function(e4) {
      Array.isArray(this._chronos) || (this._chronos = []), e4 && e4 > 0 ? this._chronos.length > 0 && (this._chronos = this._chronos.filter((t4) => t4.start >= e4)) : this._chronos = [], this._chronosObject = {};
    }, setAdapter: function(e4, t4) {
      for (var i4 in this.plugin = t4, this._adapter = e4, this._adapter.setIsAds(false), this._adapter._setAdapter = true, this.contentAdapterListeners = {}, this.contentAdapterListeners[d.Event.START] = this._startListener.bind(this), this.contentAdapterListeners[d.Event.JOIN] = this._joinListener.bind(this), this.contentAdapterListeners[d.Event.DATA_OBJECT] = this._advancedDataListener.bind(this), this.contentAdapterListeners[d.Event.PAUSE] = this._pauseListener.bind(this), this.contentAdapterListeners[d.Event.RESUME] = this._resumeListener.bind(this), this.contentAdapterListeners[d.Event.SEEK_BEGIN] = this._seekBufferBeginListener.bind(this), this.contentAdapterListeners[d.Event.SEEK_END] = this._seekEndListener.bind(this), this.contentAdapterListeners[d.Event.BUFFER_BEGIN] = this._seekBufferBeginListener.bind(this), this.contentAdapterListeners[d.Event.BUFFER_END] = this._bufferEndListener.bind(this), this.contentAdapterListeners[d.Event.ERROR] = this._errorListener.bind(this), this.contentAdapterListeners[d.Event.STOP] = this._stopListener.bind(this), this.contentAdapterListeners[d.Event.VIDEO_EVENT] = this._videoEventListener.bind(this), this.contentAdapterListeners[d.Event.VIDEO_EVENT_END] = this._videoEventEndListener.bind(this), this.contentAdapterListeners) this._adapter.on(i4, this.contentAdapterListeners[i4]);
      this.options.enableExtraMetricCollection && this.shouldStartRenditionTimer();
    }, getAdapter: function() {
      return this._adapter;
    }, removeAdapter: function() {
      try {
        if (this._adapter) {
          if (this._adapter.dispose(), this.contentAdapterListeners) {
            for (var e4 in this.contentAdapterListeners) this._adapter.off(e4, this.contentAdapterListeners[e4]);
            delete this.contentAdapterListeners;
          }
          this._adapter = null;
        }
      } catch (t4) {
        a2.error(S, "Is not possible to remove adapter for video: " + this._key);
      }
    }, getAdsAdapter: function() {
      return this._adsAdapter;
    }, fetchLocation: function() {
      if (this.isFetchingLocation = true, navigator && navigator.geolocation) {
        const e4 = { enableHighAccuracy: true, timeout: 1e4 };
        this.lastKnownLocation = void 0, navigator.geolocation.getCurrentPosition((e5) => {
          this.lastKnownLocation = { latitude: e5.coords.latitude, longitude: e5.coords.longitude }, this.isFetchingLocation = false;
        }, (e5) => {
          this.isFetchingLocation = false;
        }, e4);
      } else this.lastKnownLocation = void 0, this.isFetchingLocation = false;
    }, shouldStartRenditionTimer: function() {
      if (!this._adapter.getAdapterClass("detectQualityChange") && !this.renditionInterval) {
        const e4 = this.options.renditionQueryInterval < 100 ? 100 : this.options.renditionQueryInterval;
        this.renditionInterval = setInterval(() => {
          const e5 = this._adapter.getRendition();
          e5 && this.triggerUpdateRendition(e5);
        }, e4 || 250);
      }
    }, triggerUpdateRendition: function(e4) {
      this.lastObservedRendition ? this.lastObservedRendition !== e4 && (this.lastObservedRendition = e4) : this.lastObservedRendition = e4;
    }, fireInit: function(e4, t4) {
      this.isInitiated || (!this.getAdapter() || this.getAdapter() && !this.getAdapter().flags.isStarted) && (this._viewIndex || this.plugin.getNextViewIndex(this), this._startPings(), this.initChrono.start(), this.isInitiated = true, e4 = e4 || {}, t4 && (e4.triggeredEvents = [t4]), this._send(o.WillSendEvent.WILL_SEND_INIT, o.Service.INIT, e4), this._adSavedError(), this._adSavedManifest(), a2.notice(S, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + o.Service.INIT + ", title/res: " + (e4.title || e4.mediaResource) + (e4.triggeredEvents ? ", eventsTriggered: " + e4.triggeredEvents : "")));
    }, fireError: function(e4, t4, i4, s4, n3, r3, l2) {
      this.fireInit();
      var d2 = c.buildErrorParams(e4, t4, i4, l2);
      d2.entities = this.requestBuilder.getChangedEntities([this, this.plugin], this.options), d2.code && delete d2.code, n3 && (d2.triggeredEvents = [n3]);
      try {
        (r3 = r3 || false) && this._adapter && this._adapter.flags && this._adapter.flags.isJoined && ((d2 = d2 || {}).errorType = "fatal");
      } catch (u2) {
        a2.debug(S, "Error setting fatal error type:", u2);
      }
      this._send(o.WillSendEvent.WILL_SEND_ERROR, o.Service.ERROR, d2), this._adSavedError(), this._adSavedManifest(), a2.notice(S, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + o.Service.ERROR + ", errorType: " + d2.errorType + ", errorCode: " + d2.errorCode + (d2.triggeredEvents ? ", eventsTriggered: " + d2.triggeredEvents : "")), "fatal" === d2.errorType && this.fireStop();
    }, fireFatalError: function(e4, t4, i4, s4, n3, r3) {
      this.fireError(e4, t4, i4, s4, n3, true, r3);
    }, fireStop: function(e4, t4) {
      if (this.isInitiated || this.isStarted) {
        this._adapter && (this._adapter.flags.isStopped = true, this._adapter.monitor && this._adapter.monitor.stop()), this._adsAdapter && this.isBreakStarted && (this._adsAdapter.fireStop(), this._adsAdapter.fireAdBreakStop()), this.expirationManager && this.expirationManager.reset(), (e4 = e4 || {}).entities = this.requestBuilder.getChangedEntities([this, this.plugin], this.options), t4 && (e4.triggeredEvents = [t4]), this._send(o.WillSendEvent.WILL_SEND_STOP, o.Service.STOP, e4, void 0, void 0, () => {
        });
        var i4 = this._adapter ? this._adapter.chronos : null;
        i4 && (i4.total.stop(), i4.join.reset(), i4.pause.reset(), i4.buffer.reset(), i4.seek.reset()), this.lastKnownLocation = void 0, this.observedRenditions = [], this.renditionInterval && (clearInterval(this.renditionInterval), this.renditionInterval = void 0), a2.notice(S, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + o.Service.STOP + " at " + e4.playhead + "s" + (e4.triggeredEvents ? ", eventsTriggered: " + e4.triggeredEvents : "")), this._reset();
      }
    }, fireOfflineEvents: function(e4) {
      this.options && !this.options.offline ? this.isInitiated || this._adapter && this._adapter.flags.isStarted || this._adsAdapter && this._adsAdapter.flags.isStarted ? a2.error(S, "Adapters have to be stopped") : (this._offlineParams = e4, f.getInstance().getFastDataService().getAccountCode() && f.getInstance().getFastDataSessionToken() ? this._generateAndSendOffline() : this.offlineReference = this._generateAndSendOffline.bind(this)) : a2.error(S, "To send offline events, offline option must be disabled");
    }, _generateAndSendOffline: function() {
      if (this.options.disableStorage) return null;
      const e4 = this._offlineParams;
      for (; ; ) {
        var t4 = this.requestBuilder.buildBody(o.Service.OFFLINE_EVENTS, [this, this.plugin]).viewJson;
        if (null === t4[0]) break;
        var i4 = this.plugin.getNextViewIndex(this), s4 = t4[0].replace(/CODE_PLACEHOLDER/g, i4.toString()).replace(/,"sessionId":"SESSION_PLACEHOLDER"/g, "").replace(/,"sessionRoot":"ROOT_PLACEHOLDER"/g, "");
        this._send(o.WillSendEvent.WILL_SEND_OFFLINE_EVENTS, o.Service.OFFLINE_EVENTS, e4, s4, "POST", function(e5, t5) {
          this.plugin.offlineStorage.removeView(t5.offlineId);
        }.bind(this), { offlineId: t4[1] });
      }
      this.plugin.offlineStorage.sent(), this._offlineParams = null;
    }, _reset: function() {
      try {
        this._stopPings(), this.resetExpirationManager(), this._adapter && this._adapter.flags.reset(), this._viewIndex = void 0, this.isInitiated = false, this.isStarted = false, this.startDelayed = false, this.isAdsManifestSent = false, this.isAdsPreFinished = false, this.isAdsPreJoined = false, this.initChrono.reset(), this._totalPrerollsTime = 0, this._initialPrerollTime = 0, this.requestBuilder.lastSent.breakNumber = 0, this.requestBuilder.lastSent.adNumber = 0, this._savedAdManifest = null, this._savedAdError = null, this.playedPostrolls = 0, this.isBreakStarted = false, this._adNumber = 0, this._adNumberInBreak = 0, this._previousVideoMetrics = null;
      } catch (e4) {
        a2.debug(S, "Error resetting ad analytics state:", e4);
      }
    }, resetExpirationManager: function() {
      this.expirationManager && this.expirationManager.reset();
    }, _coreEventListener: function(e4) {
      if (e4 === E.FAST_DATA_READY) {
        const e5 = 1e3 * f.getInstance().getFastDataService().getPingTime();
        return void ("number" == typeof e5 && e5 > 0 && this._currentPingTime !== e5 && (this._currentPingTime = e5, this.sendingPings && (this._stopPings(), this._startPings())));
      }
      e4 === E.SESSION_EXPIRE && (a2.notice(S, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") Closing View by Session Expire Event"), this.fireStop());
    }, _expiredSession: function() {
      return !(!this.expirationManager || !this.expirationManager.isExpired() || (a2.notice(S, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") Closing View by Expire Event"), this.fireStop(), 0));
    }, _send: function(e4, t4, i4, s4, n3, r3, a3) {
      if (t4 !== o.Service.STOP && this._expiredSession()) return;
      const c2 = l.methodFromString(n3), d2 = (/* @__PURE__ */ new Date()).getTime();
      this.options.preventZombieViews && this.lastEventTime && d2 > this.lastEventTime + 6e5 && this.plugin.getNextViewIndex(this), this.lastEventTime = t4 === o.Service.STOP ? null : d2;
      const u2 = new m(t4, i4, this.getVideoKey(), c2, void 0, r3, void 0, t4 !== o.Service.STOP ? this.expirationManager : void 0);
      this.plugin.resourceTransform.parse(u2), i4 = this.requestBuilder.buildParams(i4, t4, [this, this.plugin], this.options), true === this.getIsLive() && (i4.mediaDuration = this.options["content.duration"], i4.playhead = void 0), u2.setParams(i4), s4 && u2.setBody(s4), u2.setMethod(c2), this.plugin.isMethodPostEnabled() && u2.setMethod(T.POST);
      const h2 = { params: u2.getParams(), plugin: this, adapter: this.getAdapter(), adsAdapter: this.getAdsAdapter() };
      this.emit(e4, h2), this.plugin.analyticsRequestHandler && (null !== i4 || void 0 !== n3) && this.options.enabled && (this.plugin.lastServiceSent = t4, this.plugin.analyticsRequestHandler.sendRequest(u2));
    }, firePlayerLog: function(e4) {
      try {
        if (this.plugin.isPlayerLogsEnabled()) if (this._adapter && !this._adapter.isStarted()) e4.timemark = (/* @__PURE__ */ new Date()).getTime(), this._pluginLogsQueue.push(e4);
        else {
          for (; this._pluginLogsQueue.length > 0; ) {
            var t4 = this._pluginLogsQueue.shift();
            this._sendPlayerLog(t4);
          }
          this._sendPlayerLog(e4);
        }
      } catch (i4) {
        a2.debug(S, "Error queuing player log:", i4);
      }
    }, _sendPlayerLog: function(e4) {
      try {
        e4 && e4.logType && e4.logAction && a2.notice(S, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") PlayerLog " + e4.logType + ": Action " + e4.logAction), this.plugin._comm && e4 && null !== (e4 = this.requestBuilder.buildParams(e4, o.Service.VIDEO_PLUGIN_LOGS, this, this.options)) && this._send(null, o.Service.VIDEO_PLUGIN_LOGS, e4);
      } catch (t4) {
        a2.debug(S, "Error sending player log:", t4);
      }
    } });
    c.assign(b.prototype, i3(3051)), c.assign(b.prototype, i3(5823)), c.assign(b.prototype, i3(9346)), c.assign(b.prototype, i3(2254)), c.assign(b.prototype, i3(4392)), e3.exports = b;
  }, 1527(e3, t3, i3) {
    var s3 = i3(1593), n2 = i3(3782), r2 = i3(2507);
    const { default: a2 } = i3(7276);
    var o = i3(3199);
    const { default: c } = i3(6075);
    var l = i3(7061), d = i3(470), u = (i3(3455), i3(2071)), h = i3(1151), p = i3(2101), g = i3(9773), f = i3(2635), m = i3(5804);
    const { default: v } = i3(3555), { Method: y, AnalyticsTag: T, BalancerTag: S } = i3(2784), { default: E } = i3(7686), { default: b } = i3(61), { default: A } = i3(1577), { default: w } = i3(1146);
    var _ = s3.extend({ constructor: function(e4, t4, s4, n3) {
      if (_.instance) return s4 && (this.commonGetters || (this.commonGetters = new w(this.options)), a2.notice(T, "Set Options for already existing instance"), _.instance.setOptions(s4), _.instance.storage.updateStorageOptions(_.instance.options.disableCookies, _.instance.options.forceCookies, _.instance.options.disableStorage)), n3 && (a2.notice(T, "Set Adapter for already existing instance"), _.instance.setAdapter(n3)), a2.warn(T, "Only a single plugin instance can be created on npaw context"), _.instance;
      this.options = new l(s4), this._checkOptionsValues(s4), this.commonGetters || (this.commonGetters = new w(this.options)), this.storage = new d(null, this.options.disableCookies, this.options.forceCookies, this.options.disableStorage), this.utils = i3(2507), this.uuidGenerator = new m(), this.videos = new o(this), this.analyticsRequestHandler = new c(this), this.adapterTemplates = {}, this.requestBuilder = new u(), this.resourceTransform = new h(this), this.lastEventTime = null, this.browserLoadTimes = new p(e4), this.deviceDetector = new f(), this.backgroundDetector = new g(this, t4), this.options["background.enabled"] && this.backgroundDetector.startDetection(), n3 && this.setAdapter(n3), this._logInitPluginEvent(s4), navigator && navigator.userAgentData && "Windows" === navigator.userAgentData.platform && navigator.userAgentData.getHighEntropyValues && navigator.userAgentData.getHighEntropyValues(["platformVersion"]).then((e5) => {
        "Windows" === navigator.userAgentData.platform && (this.majorPlatformVersion = parseInt(e5.platformVersion.split(".")[0]));
      }), _.instance = this, this.fetchTvDeviceModelInfo();
    }, addOnWillSendRequestListener(e4) {
      this.analyticsRequestHandler.onWillSendVideoRequestListeners.push(e4);
    }, removeOnWillSendRequestListener(e4) {
      this.analyticsRequestHandler.onWillSendVideoRequestListeners = this.analyticsRequestHandler.onWillSendVideoRequestListeners.filter((t4) => t4 !== e4);
    }, destroy: function() {
      this.videos.removeAllAdapters(), this.videos.videos = {};
    }, _setAdapterTemplates: function(e4) {
      this.adapterTemplates = e4;
    }, _receiveConfiguration: function(e4) {
      try {
        if (e4.target.response.configurationOptions) {
          var t4 = e4.target.response.configurationOptions;
          this.options.setOptions(t4, this.options), this.videos.updateAllOptions(t4);
        }
        this.isRefreshLMAConfigurationEnabled() && this.fastDataTransform && this.fastDataTransform._createConfigurationInterval();
      } catch (i4) {
        a2.debug(T, "Error receiving configuration:", i4);
      }
    }, _reset: function(e4) {
      this.videos.resetVideo(e4);
    }, setOptions: function(e4) {
      if (this._logSetOptionsEvent(e4), e4) {
        "boolean" == typeof e4["parse.manifest"] && e4["parse.manifest"] && (e4.waitForMetadata = true, e4.pendingMetadata || (e4.pendingMetadata = []), e4.pendingMetadata.push("parsedResource")), Object.assign(this.options, e4), this.storage.updateStorageOptions(this.options.disableCookies, this.options.forceCookies, this.options.disableStorage);
        for (const t4 of this.videos.getVideoKeys()) this.setVideoOptions(e4, t4);
        0 === this.videos.getVideoKeys().length && this._checkOptionsValues(this.options);
      }
      E.getInstance().registerCommonVariable(b.Products.VIDEO_ANALYTICS, b.AnalyticsVariables.METHOD_OPTION, A.methodFromString(e4.method)), E.getInstance().registerCommonVariable(b.Products.DEVICE_ANALYTICS, b.DeviceVariables.APP_ANALYTICS_DEVICE_STRING, this.getDeviceInfoString());
    }, setVideoOptions: function(e4, t4) {
      if (t4 = t4 || "default", e4 && t4 && this.videos.existsVideo(t4) && Object.keys(e4).length > 0) {
        const i4 = this.videos.getVideo(t4);
        i4 && (i4.setVideoOptions(e4), Object.assign(i4.options, e4), this._checkOptionsValues(i4.options));
      }
    }, updateCustomMetrics: function(e4, t4) {
      t4 = t4 || "default", e4 && this.videos.existsVideo(t4) && Object.keys(e4).length > 0 && this.videos.getVideo(t4).updateCustomMetrics(e4);
    }, disable: function() {
      this.setOptions({ enabled: false });
    }, enable: function() {
      this.setOptions({ enabled: true });
    }, getPingTime: function() {
      return E.getInstance().getFastDataService().getPingTime();
    }, fetchTvDeviceModelInfo() {
      if (!this.options["device.model"]) {
        const e4 = this;
        "undefined" != typeof webOS ? webOS.service.request("luna://com.webos.service.tv.systemproperty", { method: "getSystemInfo", parameters: { keys: ["modelName"] }, onComplete: function(t4) {
          t4.returnValue ? e4.lgDeviceModel = t4.modelName : a2.debug(T, "Could not get LG device model name");
        } }) : "undefined" != typeof webapis && void 0 !== webapis.productinfo && (this.samsungDeviceModel = webapis.productinfo.getRealModel());
      }
    }, _logInitPluginEvent: function(e4) {
      var t4 = { logs: e4, logAction: "initPlugin", logType: "pluginMethod" };
      this._sendPluginLogs(t4, this.isMethodPostEnabled());
    }, _logSetAdapterEvent: function(e4) {
      var t4 = { adapter: e4, logAction: "setAdapter", logType: "pluginMethod" };
      this._sendPluginLogs(t4, this.isMethodPostEnabled());
    }, _logSetOptionsEvent: function(e4) {
      var t4 = { logs: e4, logAction: "setOptions", logType: "pluginMethod" };
      this._sendPluginLogs(t4, this.isMethodPostEnabled());
    }, _logReceiveDataEvent: function(e4) {
      var t4 = "";
      e4.data && e4.data.target && e4.data.target.response && e4.data.target.response.msg && (t4 = JSON.parse(e4.data.target.response.msg));
      var i4 = { logs: t4, logAction: "receiveData", logType: "internalMethod" };
      this._sendPluginLogs(i4, this.isMethodPostEnabled());
    }, _sendPluginLogs: function(e4, t4) {
      if (t4 = t4 || false, this.isPluginLogsEnabled() && (e4 && e4.logType && e4.logAction && a2.notice(T, "PluginLog " + e4.logType + ": Action " + e4.logAction), this.analyticsRequestHandler && null !== (e4 = this.requestBuilder.buildParams(e4, n2.Service.VIDEO_PLUGIN_LOGS, this)))) {
        var i4 = t4 ? y.POST : y.GET;
        const s4 = new v(n2.Service.VIDEO_PLUGIN_LOGS, e4, "", i4);
        this.analyticsRequestHandler.sendRequest(s4);
      }
    }, _checkOptionsValues: function(e4) {
      try {
        e4 && Object.prototype.hasOwnProperty.call(e4, "background.enabled") && (e4["background.enabled"] ? this.backgroundDetector.startDetection() : this.backgroundDetector.stopDetection());
      } catch (t4) {
      }
    }, getDeviceInfoString: function() {
      try {
        if (this.options && this.commonGetters) {
          const e4 = this.commonGetters.getDeviceInfo();
          if (e4) return JSON.stringify(Object.keys(e4).reduce((t4, i4) => (t4[i4.replace(/([A-Z])/g, "_$1").toLowerCase()] = e4[i4], t4), {}));
        }
      } catch (e4) {
      }
      return JSON.stringify("{}");
    } }, { Event: n2.WillSendEvent });
    r2.assign(_.prototype, i3(9516)), r2.assign(_.prototype, i3(5901)), r2.assign(_.prototype, i3(1705)), r2.assign(_.prototype, i3(6083)), r2.assign(_.prototype, i3(6874)), _.instance = null, e3.exports = _;
  }, 1577(e3, t3, i3) {
    i3.r(t3), i3.d(t3, { default: () => r2 });
    var s3 = i3(7276), n2 = i3(2784);
    class r2 {
      static toQueryString(e4) {
        return "?" + Object.keys(e4).map((t4) => {
          if (null !== e4[t4] && "object" == typeof e4[t4]) {
            const i4 = JSON.stringify(e4[t4]);
            if ("{}" !== i4) return encodeURIComponent(t4) + "=" + encodeURIComponent(i4);
          } else if (null !== e4[t4] && void 0 !== e4[t4] && "" !== e4[t4]) return encodeURIComponent(t4) + "=" + encodeURIComponent(e4[t4]);
          return "";
        }).filter((e5) => "" != e5).join("&");
      }
      static addProtocol(e4, t4) {
        let i4 = "http://localhost/";
        try {
          i4 = "http://" + e4, t4 || "undefined" != typeof window && 0 === window.location.protocol.indexOf("https") ? i4 = "https://" + e4 : "undefined" != typeof window && 0 === window.location.protocol.indexOf("http") && (i4 = "//" + e4);
        } catch (r3) {
          s3.default.warn(n2.CoreTag, r3);
        }
        return i4;
      }
      static parseBoolean(e4) {
        return "string" == typeof e4 ? "true" === e4.toLowerCase() : !!e4;
      }
      static methodFromString(e4) {
        var t4;
        const i4 = null !== (t4 = null == e4 ? void 0 : e4.toUpperCase()) && void 0 !== t4 ? t4 : "";
        return i4 in n2.Method ? n2.Method[i4] : n2.Method.GET;
      }
      static generateRandomString(e4) {
        let t4 = "";
        for (let i4 = 0; i4 < e4; i4++) t4 += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".charAt(Math.floor(62 * Math.random()));
        return t4;
      }
    }
  }, 1593(e3, t3, i3) {
    var s3 = i3(3948), n2 = i3(2467), r2 = s3.extend({ on: function(e4, t4) {
      if (this._listeners = this._listeners || {}, "function" == typeof t4) return this._listeners[e4] = this._listeners[e4] || [], this._listeners[e4].push(t4), this;
    }, off: function(e4, t4) {
      if (this._listeners = this._listeners || {}, this._listeners[e4]) {
        var i4 = this._listeners[e4].indexOf(t4);
        -1 !== i4 && this._listeners[e4].splice(i4, 1);
      }
      return this;
    }, emit: function(e4, t4) {
      return this._listeners = this._listeners || {}, t4 = t4 || {}, n2(this._listeners[e4]) && this._listeners[e4].forEach(this._eachCallback.bind(this, e4, t4)), n2(this._listeners["*"]) && this._listeners["*"].forEach(this._eachCallback.bind(this, e4, t4)), this;
    }, _eachCallback: function(e4, t4, i4) {
      "function" == typeof i4 && i4({ type: e4, data: t4, target: this });
    } });
    e3.exports = r2;
  }, 1657(e3, t3, i3) {
    var s3 = i3(3821), n2 = i3(4387).extend({ setGetRequest: function(e4) {
      this._getRequest = e4;
    }, parse: function(e4, t4) {
      if (t4) this._parseWithManifest(t4);
      else {
        this._realResource = e4;
        var i4 = { cache: true, requestHeaders: this._headers };
        this._getRequest || (i4.method = "HEAD");
        var n3 = new s3(e4, null, null, i4);
        n3.on(s3.Event.SUCCESS, function(e5) {
          this._parseWithManifest(e5);
        }.bind(this)), n3.on(s3.Event.ERROR, function(e5) {
          this.done();
        }.bind(this)), n3.send();
      }
    }, _parseWithManifest: function(e4) {
      this._lastManifest = e4;
      var t4 = e4.getResponseHeaders(), i4 = false;
      e4 && e4.xhr && e4.xhr.responseURL && e4.xhr.responseURL !== this._realResource ? (this._realResource = e4.xhr.responseURL, this.parse(this._realResource), i4 = true) : t4.split("\n").forEach(function(e5) {
        e5.startsWith("Location:") && (this._realResource = e5.slice(10), this.parse(this._realResource), i4 = true);
      }.bind(this)), i4 || this.done();
    } });
    e3.exports = n2;
  }, 1705(e3, t3, i3) {
    var s3 = i3(2507), n2 = i3(9637);
    const { default: r2 } = i3(7686), { default: a2 } = i3(61);
    var o = { getAccountCode: function() {
      return r2.getInstance().getFastDataService().getAccountCode();
    }, getUsername: function(e4) {
      return this._getGenericOptionsValue("userId", e4) ? this._getGenericOptionsValue("userId", e4) : this._getGenericOptionsValue("user.name", e4);
    }, getProfileId: function(e4) {
      return this._getGenericOptionsValue("profileId", e4);
    }, getPluginVersion: function() {
      return r2.getPluginVersion();
    }, getRequestNumber: function() {
      return Math.random();
    }, getUserType: function(e4) {
      return this._getGenericOptionsValue("user.type", e4);
    }, getAnonymousUser: function(e4) {
      return this._getGenericOptionsValue("user.anonymousId", e4);
    }, getReferer: function() {
      let e4 = this.options.referer || "";
      return !e4 && "undefined" != typeof window && window.location && (e4 = window.location.href), e4;
    }, getReferral: function() {
      let e4 = this.options.referral || "";
      return e4 || "undefined" == typeof document || (e4 = document.referrer), e4;
    }, getLanguage: function() {
      let e4;
      return "undefined" != typeof navigator && (e4 = navigator.language), e4;
    }, getScreenResolution: function() {
      let e4;
      try {
        if (window && window.screen) {
          const t4 = window.devicePixelRatio || 1;
          e4 = window.screen.width * t4 + "x" + window.screen.height * t4;
        }
      } catch (t4) {
      }
      return e4;
    }, getDeviceInfo: function(e4) {
      const t4 = {};
      return this.getDeviceCode(e4) && (t4.deviceCode = this.getDeviceCode(e4)), this.getModel(e4) && (t4.model = this.getModel(e4)), this.getBrand(e4) && (t4.brand = this.getBrand(e4)), this.getDeviceType(e4) && (t4.deviceType = this.getDeviceType(e4)), this.getDeviceName(e4) && (t4.deviceName = this.getDeviceName(e4)), this.getOsName(e4) && (t4.osName = this.getOsName(e4)), this.getOsVersion(e4) && (t4.osVersion = this.getOsVersion(e4)), this.getBrowserName(e4) && (t4.browserName = this.getBrowserName(e4)), this.getBrowserVersion(e4) && (t4.browserVersion = this.getBrowserVersion(e4)), this.getBrowserType(e4) && (t4.browserType = this.getBrowserType(e4)), this.getBrowserEngine(e4) && (t4.browserEngine = this.getBrowserEngine(e4)), Object.keys(t4).length > 0 ? t4 : void 0;
    }, getDeviceCode: function(e4) {
      return this._getGenericOptionsValue("device.code", e4);
    }, getModel: function(e4) {
      return this._getGenericOptionsValue("device.model", e4) ? this._getGenericOptionsValue("device.model", e4) : this.lgDeviceModel ? this.lgDeviceModel : this.samsungDeviceModel ? this.samsungDeviceModel : void 0;
    }, getBrand: function(e4) {
      return this._getGenericOptionsValue("device.brand", e4);
    }, getDeviceType: function(e4) {
      return this._getGenericOptionsValue("device.type", e4);
    }, getDeviceName: function(e4) {
      return this._getGenericOptionsValue("device.name", e4);
    }, getOsName: function(e4) {
      return this._getGenericOptionsValue("device.osName", e4);
    }, getOsVersion: function(e4) {
      let t4 = this._getGenericOptionsValue("device.osVersion", e4);
      return void 0 === t4 && navigator && navigator.userAgentData && this.majorPlatformVersion && "Windows" === navigator.userAgentData.platform && this.majorPlatformVersion >= 13 && (t4 = "11"), t4;
    }, getBrowserName: function(e4) {
      return this._getGenericOptionsValue("device.browserName", e4);
    }, getBrowserVersion: function(e4) {
      return this._getGenericOptionsValue("device.browserVersion", e4);
    }, getBrowserType: function(e4) {
      return this._getGenericOptionsValue("device.browserType", e4);
    }, getBrowserEngine: function(e4) {
      return this._getGenericOptionsValue("device.browserEngine", e4);
    }, getIsBlocked: function(e4) {
      return this._getGenericOptionsValue("ad.blockerDetected", e4);
    }, isMethodPostEnabled: function() {
      return this.options.method && this.options.method.toUpperCase() === n2.POST;
    }, getDeviceUUID: function(e4) {
      let t4;
      return !e4["device.isAnonymous"] && e4["device.id"] ? e4["device.id"] : (this.options["device.isAnonymous"] || (t4 = this.options["device.id"] || this.uuidGenerator.getKey()), t4);
    }, getLibVersion: function() {
      return r2.getPluginVersion();
    }, getAppName: function(e4) {
      return this._getGenericOptionsValue("app.name", e4);
    }, getAppReleaseVersion: function(e4) {
      return this._getGenericOptionsValue("app.releaseVersion", e4);
    }, getIp: function(e4) {
      return this._getGenericOptionsValue("network.ip", e4);
    }, getIsp: function(e4) {
      return this._getGenericOptionsValue("network.isp", e4);
    }, getConnectionType: function(e4) {
      return this._getGenericOptionsValue("network.connectionType", e4);
    }, getEDID: function(e4) {
      const t4 = this._getGenericOptionsValue("device.EDID", e4);
      return t4 ? t4.toString() : void 0;
    }, getObfuscateIp: function(e4) {
      return this._getGenericOptionsValue("user.obfuscateIp", e4);
    }, getPrivacyProtocol: function(e4) {
      let t4 = this._getGenericOptionsValue("user.privacyProtocol", e4);
      return "string" == typeof t4 && (t4 = t4.toLowerCase()), "optin" === t4 || "optout" === t4 ? t4 : void 0;
    }, getCustomDimensions: function(e4) {
      const t4 = this._getGenericOptionsValue("content.customDimensions", e4);
      return "object" == typeof t4 ? t4 : void 0;
    }, getExtraparam1: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.1", e4);
    }, getExtraparam2: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.2", e4);
    }, getExtraparam3: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.3", e4);
    }, getExtraparam4: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.4", e4);
    }, getExtraparam5: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.5", e4);
    }, getExtraparam6: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.6", e4);
    }, getExtraparam7: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.7", e4);
    }, getExtraparam8: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.8", e4);
    }, getExtraparam9: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.9", e4);
    }, getExtraparam10: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.10", e4);
    }, getExtraparam11: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.11", e4);
    }, getExtraparam12: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.12", e4);
    }, getExtraparam13: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.13", e4);
    }, getExtraparam14: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.14", e4);
    }, getExtraparam15: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.15", e4);
    }, getExtraparam16: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.16", e4);
    }, getExtraparam17: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.17", e4);
    }, getExtraparam18: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.18", e4);
    }, getExtraparam19: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.19", e4);
    }, getExtraparam20: function(e4) {
      return this._getGenericOptionsValue("content.customDimension.20", e4);
    }, isParseManifest: function(e4) {
      return this._getGenericOptionsValue("parse.manifest", e4);
    }, isParseLocationHeaderGetRequest: function(e4) {
      return this._getGenericOptionsValue("parse.locationHeader.get", e4);
    }, isParseCdnNode: function(e4) {
      return this._getGenericOptionsValue("parse.cdnNode", e4);
    }, isCDNParserHeaderGetRequest: function(e4) {
      return this._getGenericOptionsValue("parse.cdnParser.get", e4);
    }, isCdnSwitch: function(e4) {
      return this._getGenericOptionsValue("parse.cdnSwitchHeader", e4);
    }, getParseCdnNodeList: function(e4) {
      return this._getGenericOptionsValue("parse.cdnNode.list", e4);
    }, getParseCdnNodeNameHeader: function(e4) {
      return this._getGenericOptionsValue("parse.cdnNameHeader", e4);
    }, getParseNodeHeader: function(e4) {
      return this._getGenericOptionsValue("parse.cdnNodeHeader", e4);
    }, canOverwriteAdapters: function(e4) {
      return s3.parseBoolean(this._getGenericOptionsValue("adapters.overwrite", e4));
    }, getAdaptersProperties: function(e4) {
      return this._getGenericOptionsValue("adapters.properties", e4);
    }, getNetworkConnectionType: function() {
      if (!this.options.enableExtraMetricCollection || !navigator || !navigator.connection) return;
      const e4 = navigator.connection.type;
      return ["wimax"].includes(e4) ? void 0 : e4;
    }, getNetworkCellType: function() {
      if (this.options.enableExtraMetricCollection && navigator && navigator.connection) return this.getNetworkConnectionType() && "wifi" !== this.getNetworkConnectionType() ? navigator.connection.effectiveType : "none";
    }, getNetworkSignalStrength: function() {
    }, getCpuUsed: function() {
    }, getMemoryUsed: function() {
      if (this.options.enableExtraMetricCollection && performance && performance.memory) return performance.memory.usedJSHeapSize / 1024 / 1024;
    }, getCacheStorageUsed: function() {
      if (!this.options.enableExtraMetricCollection) return;
      let e4 = 0;
      if ("undefined" != typeof localStorage && localStorage) for (const t4 in localStorage) localStorage.hasOwnProperty(t4) && (e4 += 2 * (localStorage[t4].length + t4.length));
      if ("undefined" != typeof sessionStorage && sessionStorage) for (const t4 in sessionStorage) sessionStorage.hasOwnProperty(t4) && (e4 += 2 * (sessionStorage[t4].length + t4.length));
      return 0 != e4 ? e4 : void 0;
    }, getTransferredTraffic: function() {
      if (this.options.enableExtraMetricCollection) return r2.getInstance().getCommonVariable(a2.Products.BALANCER, a2.BalancerVariables.BALANCER_TRAFFIC);
    }, getImprovedBandwidth: function() {
      if (this.options.enableExtraMetricCollection) return r2.getInstance().getCommonVariable(a2.Products.BALANCER, a2.BalancerVariables.BALANCER_BITRATE);
    }, isAppAnalyticsAutoBegin: function(e4) {
      return s3.parseBoolean(this._getGenericOptionsValue("check.appAnalytics.autoBegin", e4));
    }, isAppAnalyticsEnabled: function(e4) {
      return s3.parseBoolean(this._getGenericOptionsValue("check.appAnalytics.enabled", e4));
    }, isVideoAnalyticsEnabled: function(e4) {
      return s3.parseBoolean(this._getGenericOptionsValue("check.videoAnalytics.enabled", e4));
    }, isRefreshLMAConfigurationEnabled: function(e4) {
      return s3.parseBoolean(this._getGenericOptionsValue("lma.refresh.configuration.enabled", e4));
    }, isPluginLogsEnabled: function(e4) {
      return s3.parseBoolean(this._getGenericOptionsValue("debug.pluginLogs.enabled", e4));
    }, isPlayerLogsEnabled: function(e4) {
      return s3.parseBoolean(this._getGenericOptionsValue("debug.playerLogs.enabled", e4));
    }, refreshLMAConfigurationSeconds: function(e4) {
      return this._getGenericOptionsValue("lma.refresh.configuration.seconds", e4);
    }, getPlayheadMonitorEnabled: function(e4) {
      return this._getGenericOptionsValue("playhead.monitor", e4);
    }, getReadyStateMonitorEnabled: function(e4) {
      return this._getGenericOptionsValue("readyState.monitor", e4);
    }, getPageName: function() {
      return this.options["content.title"];
    }, _getGenericOptionsValue: function(e4, t4) {
      return t4 && t4[e4] ? t4[e4] : this.options[e4];
    } };
    e3.exports = o;
  }, 2047(e3) {
    e3.exports = { cdnName: "HIGHNEGR", parsers: [{ element: "host+type", headerName: "X-HW", regex: /.+,[0-9]+\.(.+)\.(.+)/ }], parseType: function(e4) {
      switch (e4) {
        case "c":
        case "x":
          return 1;
        default:
          return 2;
      }
    } };
  }, 2071(e3, t3, i3) {
    var s3 = i3(3948);
    const { default: n2 } = i3(7276), { AnalyticsTag: r2 } = i3(2784);
    var a2 = ["accountCode", "username", "profileId", "anonymousUser", "rendition", "deviceInfo", "player", "title", "title2", "live", "segmentDuration", "mediaDuration", "mediaResource", "parsedResource", "transactionCode", "properties", "cdn", "profile", "bucket", "playerVersion", "param1", "param2", "param3", "param4", "param5", "param6", "param7", "param8", "param9", "param10", "param11", "param12", "param13", "param14", "param15", "param16", "param17", "param18", "param19", "param20", "dimensions", "playerStartupTime", "obfuscateIp", "privacyProtocol", "p2pEnabled", "pluginVersion", "pluginInfo", "isp", "connectionType", "ip", "referer", "referral", "userType", "streamingProtocol", "transportFormat", "householdId", "adsBlocked", "adsExpected", "deviceUUID", "smartswitchConfigCode", "smartswitchGroupCode", "smartswitchContractCode", "libVersion", "nodeHost", "nodeType", "appName", "appReleaseVersion", "package", "saga", "tvshow", "season", "titleEpisode", "channel", "imdbID", "gracenoteID", "contentType", "genre", "contentLanguage", "subtitles", "cost", "price", "playbackType", "email", "drm", "videoCodec", "audioCodec", "codecSettings", "codecProfile", "containerFormat", "contentId", "contractedResolution", "linkedViewId", "edid", "cdnBalancerResponseUUID", "accur_geo_location", "network_type", "network_cell_type", "network_signal_strengh", "cpu_used", "mem_used", "cache_used"], o = ["player", "playhead", "adTitle", "position", "adDuration", "adCampaign", "adCreativeId", "adProvider", "adResource", "adPlayerVersion", "adProperties", "adAdapterVersion", "adInsertionType", "extraparam1", "extraparam2", "extraparam3", "extraparam4", "extraparam5", "extraparam6", "extraparam7", "extraparam8", "extraparam9", "extraparam10", "fullscreen", "audio", "skippable", "adNumber", "adNumberInBreak", "breakNumber"], c = s3.extend({ constructor: function() {
      this.lastSent = {};
    }, fetchParams: function(e4, t4, i4, s4, a3) {
      e4 = e4 || {}, t4 = t4 || [];
      for (let o2 = 0; o2 < t4.length; o2++) {
        const l = t4[o2];
        if (e4[l]) continue;
        const d = c.getters[l];
        let u = false;
        for (const t5 in s4) if (s4[t5] && s4[t5][d]) {
          const n3 = s4[t5][d](a3);
          void 0 === n3 || i4 && this.lastSent[l] === n3 || (e4[l] = n3, this.lastSent[l] = n3), u = true;
          break;
        }
        u || n2.warn(r2, "Trying to call undefined getter " + l + ":" + d);
      }
      return e4;
    }, getGetters: function() {
      return c.getters;
    }, getRequiredMetadataParams: function() {
      return ["live", "rendition"];
    }, buildBody: function(e4, t4) {
      return this.fetchParams(void 0, c.bodyParams[e4], false, t4);
    }, buildParams: function(e4, t4, i4, s4) {
      return e4 = e4 || {}, this.fetchParams(e4, c.params[t4], false, i4, s4), this.fetchParams(e4, c.differentParams[t4], true, i4, s4), e4;
    }, getChangedEntities: function(e4, t4) {
      return this.fetchParams({}, c.differentParams.entities, true, e4, t4);
    } }, { params: { "/data": ["system", "pluginVersion", "requestNumber", "username"], "/adapters": ["system", "pluginVersion", "requestNumber"], "/configuration": ["system", "pluginVersion", "requestNumber", "appName", "appReleaseVersion"], "/infinity/session/pluginLogs": ["logAction", "logType"], "/infinity/video/pluginLogs": ["logAction", "logType"], "/init": a2, "/start": a2, "/joinTime": ["joinDuration", "playhead", "bitrate", "accountCode", "pluginVersion"], "/pause": ["playhead", "accountCode", "pluginVersion"], "/resume": ["pauseDuration", "playhead", "accountCode", "pluginVersion"], "/seek": ["seekDuration", "playhead", "accountCode", "pluginVersion"], "/bufferUnderrun": ["bufferDuration", "playhead", "accountCode", "pluginVersion", "bitrate", "throughput"], "/error": ["player", "playhead"].concat(a2), "/stop": ["accur_geo_location", "bitrate", "totalBytes", "playhead", "pauseDuration", "metrics", "cdnDownloadedTraffic", "multiCdnInfo", "p2pDownloadedTraffic", "uploadTraffic", "profile", "bucket", "accountCode", "pluginVersion"], "/infinity/video/event": ["playhead"], "/adInit": o, "/adStart": o, "/adJoin": ["playhead", "position", "adJoinDuration", "adPlayhead", "adNumber", "adNumberInBreak", "breakNumber"], "/adPause": ["playhead", "position", "adPlayhead", "adNumber", "adNumberInBreak", "breakNumber"], "/adResume": ["playhead", "position", "adPlayhead", "adPauseDuration", "adNumber", "adNumberInBreak", "breakNumber"], "/adBufferUnderrun": ["playhead", "position", "adPlayhead", "adBufferDuration", "adNumber", "adNumberInBreak", "breakNumber"], "/adStop": ["playhead", "position", "adPlayhead", "adTotalDuration", "adViewedDuration", "adViewability", "adNumber", "adNumberInBreak", "breakNumber"], "/adClick": ["playhead", "position", "adPlayhead", "adNumber", "adNumberInBreak", "breakNumber"], "/adError": ["adPlayhead"].concat(o), "/adManifest": ["givenBreaks", "expectedBreaks", "expectedPattern", "breaksTime"], "/adBreakStart": ["position", "givenAds", "expectedAds", "breakNumber", "adInsertionType"], "/adBreakStop": ["position", "breakNumber"], "/adQuartile": ["position", "adViewedDuration", "adViewability", "adNumber", "adNumberInBreak", "breakNumber"], "/ping": ["real_traffic", "improved_bandwidth_estimation", "network_type", "network_cell_type", "network_signal_strengh", "cpu_used", "mem_used", "cache_used", "accountCode", "pluginVersion", "droppedFrames", "playrate", "cdnDownloadedTraffic", "multiCdnInfo", "p2pDownloadedTraffic", "uploadTraffic", "latency", "packetLoss", "packetSent", "metrics", "totalBytes", "segmentDuration"], "/infinity/session/start": ["accountCode", "username", "profileId", "userType", "anonymousUser", "route", "page", "referer", "referral", "screenResolution", "language", "deviceInfo", "adsBlocked", "deviceUUID", "libVersion", "appName", "appReleaseVersion", "isp", "connectionType", "ip", "obfuscateIp", "privacyProtocol", "dimensions", "param1", "param2", "param3", "param4", "param5", "param6", "param7", "param8", "param9", "param10", "param11", "param12", "param13", "param14", "param15", "param16", "param17", "param18", "param19", "param20", "edid"], "/infinity/session/stop": ["sessionMetrics"], "/infinity/session/nav": ["route", "page", "scrollDepth"], "/infinity/session/beat": ["sessionMetrics"], "/infinity/session/event": ["accountCode"], "/offlineEvents": {} }, bodyParams: { "/offlineEvents": ["viewJson"] }, differentParams: { entities: ["pluginInfo", "rendition", "title", "title2", "param1", "param2", "param3", "param4", "param5", "param6", "param7", "param8", "param9", "param10", "param11", "param12", "param13", "param14", "param15", "param16", "param17", "param18", "param19", "param20", "cdn", "nodeHost", "nodeType", "nodeTypeString", "subtitles", "contentLanguage", "contentId", "accur_geo_location", "titleEpisode", "season", "audioCodec"] }, getters: { requestNumber: "getRequestNumber", playhead: "getPlayhead", playrate: "getPlayrate", fps: "getFramesPerSecond", segmentDuration: "getSegmentDuration", droppedFrames: "getDroppedFrames", mediaDuration: "getDuration", bitrate: "getBitrate", totalBytes: "getTotalBytes", throughput: "getThroughput", rendition: "getRendition", title: "getTitle", title2: "getTitle2", live: "getIsLive", mediaResource: "getResource", parsedResource: "getParsedResource", transactionCode: "getTransactionCode", properties: "getMetadata", playerVersion: "getPlayerVersion", player: "getPlayerName", cdn: "getCdn", profile: "getProfileName", bucket: "getBucketName", pluginVersion: "getPluginVersion", libVersion: "getLibVersion", userType: "getUserType", streamingProtocol: "getStreamingProtocol", transportFormat: "getTransportFormat", obfuscateIp: "getObfuscateIp", privacyProtocol: "getPrivacyProtocol", householdId: "getHouseholdId", latency: "getLatency", packetLoss: "getPacketLoss", packetSent: "getPacketSent", metrics: "getVideoMetrics", dimensions: "getCustomDimensions", accur_geo_location: "getAccurateGeoLocation", network_type: "getNetworkConnectionType", network_cell_type: "getNetworkCellType", network_signal_strengh: "getNetworkSignalStrength", cpu_used: "getCpuUsed", mem_used: "getMemoryUsed", cache_used: "getCacheStorageUsed", real_traffic: "getTransferredTraffic", improved_bandwidth_estimation: "getImprovedBandwidth", param1: "getExtraparam1", param2: "getExtraparam2", param3: "getExtraparam3", param4: "getExtraparam4", param5: "getExtraparam5", param6: "getExtraparam6", param7: "getExtraparam7", param8: "getExtraparam8", param9: "getExtraparam9", param10: "getExtraparam10", param11: "getExtraparam11", param12: "getExtraparam12", param13: "getExtraparam13", param14: "getExtraparam14", param15: "getExtraparam15", param16: "getExtraparam16", param17: "getExtraparam17", param18: "getExtraparam18", param19: "getExtraparam19", param20: "getExtraparam20", extraparam1: "getAdExtraparam1", extraparam2: "getAdExtraparam2", extraparam3: "getAdExtraparam3", extraparam4: "getAdExtraparam4", extraparam5: "getAdExtraparam5", extraparam6: "getAdExtraparam6", extraparam7: "getAdExtraparam7", extraparam8: "getAdExtraparam8", extraparam9: "getAdExtraparam9", extraparam10: "getAdExtraparam10", position: "getAdPosition", adNumber: "getAdNumber", adNumberInBreak: "getAdNumberInBreak", breakNumber: "getBreakNumber", adPlayhead: "getAdPlayhead", adDuration: "getAdDuration", adCampaign: "getAdCampaign", adCreativeId: "getAdCreativeId", adBitrate: "getAdBitrate", adTitle: "getAdTitle", adResource: "getAdResource", adPlayerVersion: "getAdPlayerVersion", adProperties: "getAdMetadata", adAdapterVersion: "getAdAdapterVersion", givenBreaks: "getGivenBreaks", expectedBreaks: "getExpectedBreaks", expectedPattern: "getExpectedPattern", breaksTime: "getBreaksTime", givenAds: "getGivenAds", expectedAds: "getExpectedAds", adsExpected: "getAdsExpected", adViewedDuration: "getAdViewedDuration", adViewability: "getAdViewability", fullscreen: "getIsFullscreen", audio: "getAudioEnabled", skippable: "getIsSkippable", adProvider: "getAdProvider", adInsertionType: "getAdInsertionType", pluginInfo: "getPluginInfo", isp: "getIsp", connectionType: "getConnectionType", ip: "getIp", deviceInfo: "getDeviceInfo", edid: "getEDID", system: "getAccountCode", accountCode: "getAccountCode", username: "getUsername", profileId: "getProfileId", anonymousUser: "getAnonymousUser", joinDuration: "getJoinDuration", bufferDuration: "getBufferDuration", seekDuration: "getSeekDuration", pauseDuration: "getPauseDuration", adJoinDuration: "getAdJoinDuration", adBufferDuration: "getAdBufferDuration", adPauseDuration: "getAdPauseDuration", adTotalDuration: "getAdTotalDuration", referer: "getReferer", referral: "getReferral", language: "getLanguage", screenResolution: "getScreenResolution", nodeHost: "getNodeHost", nodeType: "getNodeType", nodeTypeString: "getNodeTypeString", route: "getReferer", page: "getPageName", playerStartupTime: "getPlayerStartupTime", pageLoadTime: "getPageLoadTime", cdnDownloadedTraffic: "getCdnTraffic", multiCdnInfo: "getMultiCdnInfo", p2pDownloadedTraffic: "getP2PTraffic", p2pEnabled: "getIsP2PEnabled", uploadTraffic: "getUploadTraffic", cdnBalancerResponseUUID: "getBalancerResponseId", viewJson: "getOfflineView", deviceUUID: "getDeviceUUID", sessionMetrics: "getSessionMetrics", scrollDepth: "getScrollDepth", adsBlocked: "getIsBlocked", linkedViewId: "getLinkedViewId", smartswitchConfigCode: "getSmartswitchConfigCode", smartswitchGroupCode: "getSmartswitchGroupCode", smartswitchContractCode: "getSmartswitchContractCode", appName: "getAppName", appReleaseVersion: "getAppReleaseVersion", package: "getPackage", saga: "getSaga", tvshow: "getTvShow", season: "getSeason", titleEpisode: "getEpisodeTitle", channel: "getChannel", drm: "getDRM", videoCodec: "getVideoCodec", audioCodec: "getAudioCodec", codecSettings: "getCodecSettings", codecProfile: "getCodecProfile", containerFormat: "getContainerFormat", contentId: "getID", imdbID: "getImdbId", gracenoteID: "getGracenoteID", contentType: "getType", genre: "getGenre", contentLanguage: "getVideoLanguage", subtitles: "getSubtitles", contractedResolution: "getContractedResolution", cost: "getCost", price: "getPrice", playbackType: "getPlaybackType", email: "getEmail" } });
    e3.exports = c;
  }, 2101(e3, t3, i3) {
    var s3 = i3(3948), n2 = i3(9474), r2 = s3.extend({ constructor: function(e4) {
      if (this.appAnalytics = e4, this.timeObject = void 0, this.playerSetup = void 0, this.myTimesObject = {}, this.perfObject = void 0, "undefined" != typeof window && "function" == typeof window.addEventListener && (window.addEventListener("load", this._windowLoaded.bind(this)), window.performance && window.performance.timing)) {
        try {
          "function" == typeof window.performance.getEntriesByType && (this.perfObject = window.performance);
        } catch (t4) {
        }
        this.timeObject = window.performance.timing;
      }
      try {
        if ("function" == typeof PerformanceObserver) {
          const e5 = new PerformanceObserver((e6, t4) => {
            const i4 = e6.getEntries();
            this.myTimesObject.largestContentfulPaint = i4[i4.length - 1].renderTime;
          });
          PerformanceObserver.supportedEntryTypes.indexOf("largest-contentful-paint") > -1 && e5.observe({ entryTypes: ["largest-contentful-paint"] });
        }
      } catch (t4) {
      }
    }, _windowLoaded: function() {
      this.myTimesObject.onLoad = (/* @__PURE__ */ new Date()).getTime(), this._getEnoughFPS(), setTimeout(this._fireLoadTimesEvent.bind(this), 1e3);
    }, _fireLoadTimesEvent: function() {
      this._getLastMetrics(), this.appAnalytics && this.appAnalytics.isActive() && this.appAnalytics.isStarted() && this.appAnalytics.fireEvent("loadTimes", {}, this._getAllValues());
    }, _getAllValues: function() {
      const e4 = { PageLoadTime: this.getPageLoadTime(), DNSTime: this.getDnsTime(), TCPTime: this.getTcpTime(), HandshakeTime: this.getHandshakeTime(), DomReadyTime: this.getDomReadyTime(), BackendTime: this.getBackendTime(), FrontendTime: this.getFrontendTime(), VisualReady: this.getTimeToVisuallyReady(), TimeToInteractive: this.getTimeToInteractive(), JsTime: this.getJSTime(), CssTime: this.getCSSTime(), ImageTime: this.getImageTime(), FontTime: this.getFontTime(), AvgReqLatency: this.getAvgReqLatency(), MaxReqLatency: this.getMaxReqLatency(), FirstPaint: this.getFirstPaint(), FirstContentfulPaint: this.getFirstContentfulPaint(), LargestContentfulPaint: this.getLargestContentfulPaint(), SpeedIndex: this.getSpeedIndex() };
      for (const t4 in e4) null === e4[t4] || void 0 === e4[t4] || e4[t4] < 0 ? delete e4[t4] : e4[t4] = Math.round(e4[t4]);
      return e4;
    }, getPageLoadTime: function() {
      let e4;
      return this.timeObject && (e4 = this.timeObject.loadEventEnd - this.timeObject.navigationStart), e4;
    }, getPlayerStartupTime: function() {
      let e4;
      return this.timeObject && this.playerSetup && (e4 = this.playerSetup - this.timeObject.navigationStart), e4;
    }, getDnsTime: function() {
      let e4;
      return this.timeObject && (e4 = this.timeObject.domainLookupEnd - this.timeObject.domainLookupStart), e4;
    }, getTcpTime: function() {
      let e4;
      return this.timeObject && (e4 = this.timeObject.connectEnd - this.timeObject.connectStart), e4;
    }, getHandshakeTime: function() {
      let e4;
      return this.timeObject && this.timeObject.secureConnectionStart && (e4 = this.timeObject.connectEnd - this.timeObject.secureConnectionStart), e4;
    }, getDomReadyTime: function() {
      let e4;
      return this.timeObject && (e4 = this.timeObject.domComplete - this.timeObject.navigationStart), e4;
    }, getBackendTime: function() {
      let e4;
      return this.timeObject && (e4 = this.timeObject.responseStart - this.timeObject.navigationStart), e4;
    }, getFrontendTime: function() {
      let e4;
      return this.timeObject && (e4 = this.myTimesObject.onLoad - this.timeObject.responseStart), e4;
    }, getTimeToVisuallyReady: function() {
      const e4 = this.myTimesObject.firstPaint || 0;
      return this.timeObject ? Math.max(e4, this.timeObject.domContentLoadedEventEnd - this.timeObject.navigationStart || 0) : e4 || void 0;
    }, getTimeToInteractive: function() {
      if (this.myTimesObject.fps && this.getTimeToVisuallyReady()) return Math.max(this.myTimesObject.fps, this.getTimeToVisuallyReady());
      setTimeout(() => {
        this.getTimeToInteractive();
      }, 500);
    }, getJSTime: function() {
      return this._getXTime("script");
    }, getCSSTime: function() {
      return this._getXTime("css");
    }, getImageTime: function() {
      return this._getXTime("img");
    }, getFontTime: function() {
      return this._getXTime("css", [".woff", ".otf", ".ttf"]);
    }, getAvgReqLatency: function() {
      try {
        if (this.perfObject && "function" == typeof this.perfObject.getEntriesByType) {
          let t4 = 0, i4 = 0;
          const s4 = this.perfObject.getEntriesByType("resource");
          for (var e4 in s4) s4[e4].requestStart && s4[e4].responseStart && (i4 += s4[e4].responseStart - s4[e4].requestStart), t4++;
          return i4 / t4;
        }
      } catch (t4) {
      }
    }, getFirstPaint: function() {
      return this.myTimesObject ? this.myTimesObject.firstPaint : void 0;
    }, getFirstContentfulPaint: function() {
      return this.myTimesObject ? this.myTimesObject.firstContentfulPaint : void 0;
    }, getLargestContentfulPaint: function() {
      return this.myTimesObject ? this.myTimesObject.largestContentfulPaint : void 0;
    }, getMaxReqLatency: function() {
      try {
        if (this.perfObject && "function" == typeof this.perfObject.getEntriesByType) {
          const e4 = this.perfObject.getEntriesByType("resource");
          let t4 = 0;
          for (const i4 in e4) e4[i4].requestStart && e4[i4].responseStart && (t4 = Math.max(t4, e4[i4].responseStart - e4[i4].requestStart));
          return t4;
        }
      } catch (e4) {
      }
    }, getSpeedIndex: function() {
      let e4;
      if ("undefined" != typeof window && window.performance && "function" == typeof window.performance.getEntriesByType) try {
        e4 = n2();
      } catch (t4) {
      }
      return e4;
    }, _getXTime: function(e4, t4) {
      let i4 = 0;
      try {
        if (this.perfObject && "function" == typeof this.perfObject.getEntriesByType) {
          const n3 = this.perfObject.getEntriesByType("resource");
          for (const r3 in n3) if (n3[r3].initiatorType === e4) if (t4) {
            let e5 = false;
            for (var s4 in t4) n3[r3].name.indexOf(t4[s4] > 0) && (e5 = true);
            e5 && (i4 += n3[r3].duration);
          } else i4 += n3[r3].duration;
        }
      } catch (n3) {
      }
      return Math.round(i4) || void 0;
    }, _getLastMetrics: function() {
      let e4, t4;
      try {
        if (this.perfObject && "function" == typeof this.perfObject.getEntriesByType) {
          const i4 = this.perfObject.getEntriesByType("paint");
          for (const s4 in i4) "first-paint" === i4[s4].name ? e4 = i4[s4].startTime : "first-contentful-paint" === i4[s4].name && (t4 = i4[s4].startTime);
        }
      } catch (i4) {
      }
      !e4 && this.timeObject && (e4 = this.timeObject.msFirstPaint - this.timeObject.navigationStart), this.myTimesObject.firstPaint = e4, this.myTimesObject.firstContentfulPaint = t4, this.getTimeToInteractive();
    }, _getEnoughFPS: function() {
      if (!this.timeObject || "undefined" == typeof window) return true;
      {
        const e4 = window.requestAnimationFrame || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame || window.msRequestAnimationFrame || function() {
        };
        this.preFPS = (/* @__PURE__ */ new Date()).getTime(), e4(() => {
          const e5 = (/* @__PURE__ */ new Date()).getTime();
          e5 < this.preFPS + 50 ? this.myTimesObject.fps = e5 - this.timeObject.navigationStart : setTimeout(() => this._getEnoughFPS(), 50);
        });
      }
    }, setPlayerSetupTime: function() {
      this.playerSetup = this.playerSetup || (/* @__PURE__ */ new Date()).getTime();
    } });
    e3.exports = r2;
  }, 2133(e3, t3, i3) {
    var s3 = i3(525).NAMESPACE, n2 = /[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/, r2 = new RegExp("[\\-\\.0-9" + n2.source.slice(1, -1) + "\\u00B7\\u0300-\\u036F\\u203F-\\u2040]"), a2 = new RegExp("^" + n2.source + r2.source + "*(?::" + n2.source + r2.source + "*)?$");
    function o(e4, t4) {
      this.message = e4, this.locator = t4, Error.captureStackTrace && Error.captureStackTrace(this, o);
    }
    function c() {
    }
    function l(e4, t4) {
      return t4.lineNumber = e4.lineNumber, t4.columnNumber = e4.columnNumber, t4;
    }
    function d(e4, t4, i4, n3, r3, a3) {
      function o2(e5, t5, s4) {
        i4.attributeNames.hasOwnProperty(e5) && a3.fatalError("Attribute " + e5 + " redefined"), i4.addValue(e5, t5.replace(/[\t\n\r]/g, " ").replace(/&#?\w+;/g, r3), s4);
      }
      for (var c2, l2 = ++t4, d2 = 0; ; ) {
        var u2 = e4.charAt(l2);
        switch (u2) {
          case "=":
            if (1 === d2) c2 = e4.slice(t4, l2), d2 = 3;
            else {
              if (2 !== d2) throw new Error("attribute equal must after attrName");
              d2 = 3;
            }
            break;
          case "'":
          case '"':
            if (3 === d2 || 1 === d2) {
              if (1 === d2 && (a3.warning('attribute value must after "="'), c2 = e4.slice(t4, l2)), t4 = l2 + 1, !((l2 = e4.indexOf(u2, t4)) > 0)) throw new Error("attribute value no end '" + u2 + "' match");
              o2(c2, h2 = e4.slice(t4, l2), t4 - 1), d2 = 5;
            } else {
              if (4 != d2) throw new Error('attribute value must after "="');
              o2(c2, h2 = e4.slice(t4, l2), t4), a3.warning('attribute "' + c2 + '" missed start quot(' + u2 + ")!!"), t4 = l2 + 1, d2 = 5;
            }
            break;
          case "/":
            switch (d2) {
              case 0:
                i4.setTagName(e4.slice(t4, l2));
              case 5:
              case 6:
              case 7:
                d2 = 7, i4.closed = true;
              case 4:
              case 1:
                break;
              case 2:
                i4.closed = true;
                break;
              default:
                throw new Error("attribute invalid close char('/')");
            }
            break;
          case "":
            return a3.error("unexpected end of input"), 0 == d2 && i4.setTagName(e4.slice(t4, l2)), l2;
          case ">":
            switch (d2) {
              case 0:
                i4.setTagName(e4.slice(t4, l2));
              case 5:
              case 6:
              case 7:
                break;
              case 4:
              case 1:
                "/" === (h2 = e4.slice(t4, l2)).slice(-1) && (i4.closed = true, h2 = h2.slice(0, -1));
              case 2:
                2 === d2 && (h2 = c2), 4 == d2 ? (a3.warning('attribute "' + h2 + '" missed quot(")!'), o2(c2, h2, t4)) : (s3.isHTML(n3[""]) && h2.match(/^(?:disabled|checked|selected)$/i) || a3.warning('attribute "' + h2 + '" missed value!! "' + h2 + '" instead!!'), o2(h2, h2, t4));
                break;
              case 3:
                throw new Error("attribute value missed!!");
            }
            return l2;
          case "\x80":
            u2 = " ";
          default:
            if (u2 <= " ") switch (d2) {
              case 0:
                i4.setTagName(e4.slice(t4, l2)), d2 = 6;
                break;
              case 1:
                c2 = e4.slice(t4, l2), d2 = 2;
                break;
              case 4:
                var h2 = e4.slice(t4, l2);
                a3.warning('attribute "' + h2 + '" missed quot(")!!'), o2(c2, h2, t4);
              case 5:
                d2 = 6;
            }
            else switch (d2) {
              case 2:
                i4.tagName, s3.isHTML(n3[""]) && c2.match(/^(?:disabled|checked|selected)$/i) || a3.warning('attribute "' + c2 + '" missed value!! "' + c2 + '" instead2!!'), o2(c2, c2, t4), t4 = l2, d2 = 1;
                break;
              case 5:
                a3.warning('attribute space is required"' + c2 + '"!!');
              case 6:
                d2 = 1, t4 = l2;
                break;
              case 3:
                d2 = 4, t4 = l2;
                break;
              case 7:
                throw new Error("elements closed character '/' and '>' must be connected to");
            }
        }
        l2++;
      }
    }
    function u(e4, t4, i4) {
      for (var n3 = e4.tagName, r3 = null, a3 = e4.length; a3--; ) {
        var o2 = e4[a3], c2 = o2.qName, l2 = o2.value;
        if ((p2 = c2.indexOf(":")) > 0) var d2 = o2.prefix = c2.slice(0, p2), u2 = c2.slice(p2 + 1), h2 = "xmlns" === d2 && u2;
        else u2 = c2, d2 = null, h2 = "xmlns" === c2 && "";
        o2.localName = u2, false !== h2 && (null == r3 && (r3 = {}, g(i4, i4 = {})), i4[h2] = r3[h2] = l2, o2.uri = s3.XMLNS, t4.startPrefixMapping(h2, l2));
      }
      for (a3 = e4.length; a3--; ) (d2 = (o2 = e4[a3]).prefix) && ("xml" === d2 && (o2.uri = s3.XML), "xmlns" !== d2 && (o2.uri = i4[d2 || ""]));
      var p2;
      (p2 = n3.indexOf(":")) > 0 ? (d2 = e4.prefix = n3.slice(0, p2), u2 = e4.localName = n3.slice(p2 + 1)) : (d2 = null, u2 = e4.localName = n3);
      var f2 = e4.uri = i4[d2 || ""];
      if (t4.startElement(f2, u2, n3, e4), !e4.closed) return e4.currentNSMap = i4, e4.localNSMap = r3, true;
      if (t4.endElement(f2, u2, n3), r3) for (d2 in r3) Object.prototype.hasOwnProperty.call(r3, d2) && t4.endPrefixMapping(d2);
    }
    function h(e4, t4, i4, s4, n3) {
      if (/^(?:script|textarea)$/i.test(i4)) {
        var r3 = e4.indexOf("</" + i4 + ">", t4), a3 = e4.substring(t4 + 1, r3);
        if (/[&<]/.test(a3)) return /^script$/i.test(i4) ? (n3.characters(a3, 0, a3.length), r3) : (a3 = a3.replace(/&#?\w+;/g, s4), n3.characters(a3, 0, a3.length), r3);
      }
      return t4 + 1;
    }
    function p(e4, t4, i4, s4) {
      var n3 = s4[i4];
      return null == n3 && ((n3 = e4.lastIndexOf("</" + i4 + ">")) < t4 && (n3 = e4.lastIndexOf("</" + i4)), s4[i4] = n3), n3 < t4;
    }
    function g(e4, t4) {
      for (var i4 in e4) Object.prototype.hasOwnProperty.call(e4, i4) && (t4[i4] = e4[i4]);
    }
    function f(e4, t4, i4, s4) {
      if ("-" === e4.charAt(t4 + 2)) return "-" === e4.charAt(t4 + 3) ? (n3 = e4.indexOf("-->", t4 + 4)) > t4 ? (i4.comment(e4, t4 + 4, n3 - t4 - 4), n3 + 3) : (s4.error("Unclosed comment"), -1) : -1;
      if ("CDATA[" == e4.substr(t4 + 3, 6)) {
        var n3 = e4.indexOf("]]>", t4 + 9);
        return i4.startCDATA(), i4.characters(e4, t4 + 9, n3 - t4 - 9), i4.endCDATA(), n3 + 3;
      }
      var r3 = (function(e5, t5) {
        var i5, s5 = [], n4 = /'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;
        for (n4.lastIndex = t5, n4.exec(e5); i5 = n4.exec(e5); ) if (s5.push(i5), i5[1]) return s5;
      })(e4, t4), a3 = r3.length;
      if (a3 > 1 && /!doctype/i.test(r3[0][0])) {
        var o2 = r3[1][0], c2 = false, l2 = false;
        a3 > 3 && (/^public$/i.test(r3[2][0]) ? (c2 = r3[3][0], l2 = a3 > 4 && r3[4][0]) : /^system$/i.test(r3[2][0]) && (l2 = r3[3][0]));
        var d2 = r3[a3 - 1];
        return i4.startDTD(o2, c2, l2), i4.endDTD(), d2.index + d2[0].length;
      }
      return -1;
    }
    function m(e4, t4, i4) {
      var s4 = e4.indexOf("?>", t4);
      if (s4) {
        var n3 = e4.substring(t4, s4).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);
        return n3 ? (n3[0].length, i4.processingInstruction(n3[1], n3[2]), s4 + 2) : -1;
      }
      return -1;
    }
    function v() {
      this.attributeNames = {};
    }
    o.prototype = new Error(), o.prototype.name = o.name, c.prototype = { parse: function(e4, t4, i4) {
      var n3 = this.domBuilder;
      n3.startDocument(), g(t4, t4 = {}), (function(e5, t5, i5, n4, r3) {
        function a3(e6) {
          var t6 = e6.slice(1, -1);
          return Object.hasOwnProperty.call(i5, t6) ? i5[t6] : "#" === t6.charAt(0) ? (function(e7) {
            if (e7 > 65535) {
              var t7 = 55296 + ((e7 -= 65536) >> 10), i6 = 56320 + (1023 & e7);
              return String.fromCharCode(t7, i6);
            }
            return String.fromCharCode(e7);
          })(parseInt(t6.substr(1).replace("x", "0x"))) : (r3.error("entity not found:" + e6), e6);
        }
        function c2(t6) {
          if (t6 > w) {
            var i6 = e5.substring(w, t6).replace(/&#?\w+;/g, a3);
            E && g2(w), n4.characters(i6, 0, t6 - w), w = t6;
          }
        }
        function g2(t6, i6) {
          for (; t6 >= T && (i6 = S.exec(e5)); ) y = i6.index, T = y + i6[0].length, E.lineNumber++;
          E.columnNumber = t6 - y + 1;
        }
        for (var y = 0, T = 0, S = /.*(?:\r\n?|\n)|.*$/g, E = n4.locator, b = [{ currentNSMap: t5 }], A = {}, w = 0; ; ) {
          try {
            var _ = e5.indexOf("<", w);
            if (_ < 0) {
              if (!e5.substr(w).match(/^\s*$/)) {
                var I = n4.doc, P = I.createTextNode(e5.substr(w));
                I.appendChild(P), n4.currentElement = P;
              }
              return;
            }
            switch (_ > w && c2(_), e5.charAt(_ + 1)) {
              case "/":
                var R = e5.indexOf(">", _ + 3), D = e5.substring(_ + 2, R).replace(/[ \t\n\r]+$/g, ""), N = b.pop();
                R < 0 ? (D = e5.substring(_ + 2).replace(/[\s<].*/, ""), r3.error("end tag name: " + D + " is not complete:" + N.tagName), R = _ + 1 + D.length) : D.match(/\s</) && (D = D.replace(/[\s<].*/, ""), r3.error("end tag name: " + D + " maybe not complete"), R = _ + 1 + D.length);
                var L = N.localNSMap, C = N.tagName == D;
                if (C || N.tagName && N.tagName.toLowerCase() == D.toLowerCase()) {
                  if (n4.endElement(N.uri, N.localName, D), L) for (var O in L) Object.prototype.hasOwnProperty.call(L, O) && n4.endPrefixMapping(O);
                  C || r3.fatalError("end tag name: " + D + " is not match the current start tagName:" + N.tagName);
                } else b.push(N);
                R++;
                break;
              case "?":
                E && g2(_), R = m(e5, _, n4);
                break;
              case "!":
                E && g2(_), R = f(e5, _, n4, r3);
                break;
              default:
                E && g2(_);
                var B = new v(), k = b[b.length - 1].currentNSMap, x = (R = d(e5, _, B, k, a3, r3), B.length);
                if (!B.closed && p(e5, R, B.tagName, A) && (B.closed = true, i5.nbsp || r3.warning("unclosed xml attribute")), E && x) {
                  for (var M = l(E, {}), U = 0; U < x; U++) {
                    var V = B[U];
                    g2(V.offset), V.locator = l(E, {});
                  }
                  n4.locator = M, u(B, n4, k) && b.push(B), n4.locator = E;
                } else u(B, n4, k) && b.push(B);
                s3.isHTML(B.uri) && !B.closed ? R = h(e5, R, B.tagName, a3, n4) : R++;
            }
          } catch (q) {
            if (q instanceof o) throw q;
            r3.error("element parse error: " + q), R = -1;
          }
          R > w ? w = R : c2(Math.max(_, w) + 1);
        }
      })(e4, t4, i4, n3, this.errorHandler), n3.endDocument();
    } }, v.prototype = { setTagName: function(e4) {
      if (!a2.test(e4)) throw new Error("invalid tagName:" + e4);
      this.tagName = e4;
    }, addValue: function(e4, t4, i4) {
      if (!a2.test(e4)) throw new Error("invalid attribute:" + e4);
      this.attributeNames[e4] = this.length, this[this.length++] = { qName: e4, value: t4, offset: i4 };
    }, length: 0, getLocalName: function(e4) {
      return this[e4].localName;
    }, getLocator: function(e4) {
      return this[e4].locator;
    }, getQName: function(e4) {
      return this[e4].qName;
    }, getURI: function(e4) {
      return this[e4].uri;
    }, getValue: function(e4) {
      return this[e4].value;
    } }, t3.XMLReader = c, t3.ParseError = o;
  }, 2254(e3, t3, i3) {
    const s3 = i3(2507), { default: n2 } = i3(7276), r2 = i3(3782), { AnalyticsTag: a2 } = i3(2784);
    var o = { getAdPlayerVersion: function() {
      return this._safeGetterAdsAdapter("getPlayerVersion") || "";
    }, getAdPosition: function() {
      let e4 = r2.AdPosition.Preroll, t4 = false;
      if (this._adsAdapter) try {
        var i4 = this._adsAdapter.getPosition();
        r2.AdPosition.Preroll !== i4 && r2.AdPosition.Midroll !== i4 && r2.AdPosition.Postroll !== i4 || (e4 = i4, t4 = true);
      } catch (s4) {
        n2.warn(a2, "An error occured while calling getAdPosition", s4);
      }
      return !t4 && this._adapter && (e4 = this._adapter.flags.isJoined ? r2.AdPosition.Midroll : r2.AdPosition.Preroll), e4;
    }, getAdNumber: function() {
      return this.requestBuilder.lastSent.adNumber || 0;
    }, getAdNumberInBreak: function() {
      return this.requestBuilder.lastSent.adNumberInBreak || 0;
    }, getBreakNumber: function() {
      return this.requestBuilder.lastSent.breakNumber || 0;
    }, getAdPlayhead: function() {
      const e4 = this._safeGetterAdsAdapter("getPlayhead");
      return s3.parseNumber(e4, 0);
    }, getAdDuration: function() {
      const e4 = this._safeGetterAdsAdapter("getDuration", "ad.duration");
      return s3.parseNumber(e4, 0);
    }, getAdBitrate: function() {
      let e4 = this._safeGetterAdsAdapter("getBitrate");
      return e4 && -1 !== e4 || (e4 = this.getWebkitAdBitrate()), s3.parseNumber(e4, -1);
    }, getWebkitAdBitrate: function() {
      try {
        if (this._adsAdapter && this._adsAdapter.tag && this._adsAdapter.tag.webkitVideoDecodedByteCount) {
          let e4 = this._adsAdapter.tag.webkitVideoDecodedByteCount;
          if (this._lastWebkitAdBitrate) {
            const t4 = this._adsAdapter.tag.webkitVideoDecodedByteCount - this._lastWebkitAdBitrate;
            e4 = Math.round(t4 / this.plugin.fastDataTransform.response.pingTime * 8);
          }
          return this._lastWebkitAdBitrate = this._adsAdapter.tag.webkitVideoDecodedByteCount, 0 !== e4 ? e4 : -1;
        }
      } catch (e4) {
      }
      return -1;
    }, getAdTitle: function() {
      return this._safeGetterAdsAdapter("getTitle", "ad.title");
    }, getAdResource: function() {
      return this._safeGetterAdsAdapter("getResource", "ad.resource");
    }, getAdCampaign: function() {
      return this._safeGetterAdsAdapter("getCampaign", "ad.campaign");
    }, getAdCreativeId: function() {
      return this._safeGetterAdsAdapter("getCreativeId", "ad.creativeId");
    }, getAdProvider: function() {
      return this._safeGetterAdsAdapter("getProvider", "ad.provider");
    }, getAdAdapterVersion: function() {
      return this._safeGetterAdsAdapter("getVersion");
    }, getAdMetadata: function() {
      return this.options["ad.metadata"];
    }, getAdInsertionType: function() {
      return this._safeGetterAdsAdapter("getAdInsertionType");
    }, getGivenBreaks: function() {
      return this._safeGetterAdsAdapter("getGivenBreaks", "ad.givenBreaks");
    }, getExpectedBreaks: function() {
      let e4;
      const t4 = this.options["ad.expectedBreaks"], i4 = this.options["ad.expectedPattern"];
      if (t4) e4 = t4;
      else if (i4) e4 = 0, e4 = i4.pre ? i4.pre.length : 0, e4 += i4.mid ? i4.mid.length : 0, e4 += i4.post ? i4.post.length : 0;
      else if (this._adsAdapter) try {
        e4 = this._adsAdapter.getExpectedBreaks();
      } catch (s4) {
        n2.warn(a2, "An error occured while calling expectedBreaks", s4);
      }
      return e4;
    }, getExpectedPattern: function() {
      return this._safeGetterAdsAdapter("getExpectedPattern", "ad.expectedPattern");
    }, getBreaksTime: function() {
      return this._safeGetterAdsAdapter("getBreaksTime", "ad.breaksTime");
    }, getGivenAds: function() {
      return this._safeGetterAdsAdapter("getGivenAds", "ad.givenAds");
    }, getExpectedAds: function() {
      let e4;
      try {
        if (this._adsAdapter) {
          const t4 = this.options["ad.expectedPattern"];
          if (t4 && this.getAdPosition()) {
            let i4 = [];
            if (t4.pre && (i4 = i4.concat(t4.pre)), t4.mid && (i4 = i4.concat(t4.mid)), t4.post && (i4 = i4.concat(t4.post)), i4.length > 0) {
              let t5 = this.requestBuilder.lastSent.breakNumber;
              t5 > i4.length && (t5 = i4.length), e4 = i4[t5 - 1];
            }
          } else e4 = this._adsAdapter.getExpectedAds();
        }
      } catch (t4) {
        n2.warn(a2, "An error occured while calling expectedAds", t4);
      }
      return e4;
    }, getAdsExpected: function() {
      let e4;
      try {
        e4 = this.getExpectedPattern() || this.getGivenAds() || false;
      } catch (t4) {
        n2.warn(a2, "An error occured while calling givenAds or expectedPattern", t4);
      }
      return e4;
    }, getAdJoinDuration: function() {
      if (!this._adsAdapter) return n2.warn(a2, "[" + this.getViewCode() + "] getAdJoinDuration called but NO ADS ADAPTER exists!"), -1;
      const e4 = this._adsAdapter.chronos.join.getDeltaTime(false);
      if (true === this.getJoinTimeMeasureAfterAdBreak() && this.requestBuilder.lastSent.position === r2.AdPosition.Preroll && this._initialPrerollTime > 0) {
        const t4 = e4 >= 0 ? e4 : 0, i4 = this._initialPrerollTime + t4;
        return n2.debug(a2, "[" + this.getViewCode() + "] getAdJoinDuration - NEW calculation: T1(" + this._initialPrerollTime + ") + T2(" + t4 + ") = " + i4), i4;
      }
      return n2.debug(a2, "[" + this.getViewCode() + "] getAdJoinDuration - OLD calculation: T2(" + e4 + "), measureAfterAdBreak=" + this.getJoinTimeMeasureAfterAdBreak() + ", position=" + this.requestBuilder.lastSent.position + ", T1=" + this._initialPrerollTime), e4;
    }, getAdBufferDuration: function() {
      return this._adsAdapter ? this._adsAdapter.chronos.buffer.getDeltaTime(false) : -1;
    }, getAdPauseDuration: function() {
      return this._adsAdapter ? this._adsAdapter.chronos.pause.getDeltaTime(false) : 0;
    }, getAdTotalDuration: function() {
      return this._adsAdapter ? this._adsAdapter.chronos.total.getDeltaTime(false) : -1;
    }, getAdViewedDuration: function() {
      return this._getTimeMaxOrAcum(true);
    }, getAdViewability: function() {
      return this._getTimeMaxOrAcum();
    }, _getTimeMaxOrAcum: function(e4) {
      let t4 = 0;
      return this._adsAdapter && this._adsAdapter.chronos.viewedMax.forEach(function(i4) {
        e4 ? t4 += i4.getDeltaTime(false) : t4 = Math.max(i4.getDeltaTime(false), t4);
      }), t4;
    }, getAudioEnabled: function() {
      return this._safeGetterAdsAdapter("getAudioEnabled");
    }, getIsSkippable: function() {
      return this._safeGetterAdsAdapter("getIsSkippable");
    }, getIsFullscreen: function() {
      return this._safeGetterAdsAdapter("getIsFullscreen");
    }, _safeGetterAdsAdapter: function(e4, t4) {
      let i4;
      if (t4 && this.options[t4]) i4 = this.options[t4];
      else try {
        this._adsAdapter && "function" == typeof this._adsAdapter[e4] && (i4 = this._adsAdapter[e4]());
      } catch (s4) {
        n2.warn(a2, "An error occured while calling " + e4, s4);
      }
      return i4;
    }, getNewAdNumber: function() {
      let e4 = this.requestBuilder.lastSent.adNumber;
      return e4 && this.requestBuilder.lastSent.position === this.getAdPosition() ? e4 += 1 : e4 = 1, this.requestBuilder.lastSent.adNumber = e4, e4;
    }, getNewAdNumberInBreak: function() {
      return this._adNumberInBreak++, this.requestBuilder.lastSent.adNumberInBreak = this._adNumberInBreak, this._adNumberInBreak;
    }, getNewBreakNumber: function() {
      let e4 = 1;
      return this._adNumberInBreak = 0, this.requestBuilder.lastSent.breakNumber && (e4 = this.requestBuilder.lastSent.breakNumber + 1), e4 && this.requestBuilder.lastSent.position !== this.getAdPosition() && (e4 = 1), this.requestBuilder.lastSent.breakNumber = e4, e4;
    }, getAdExtraparam1: function() {
      return this.options["ad.customDimension.1"];
    }, getAdExtraparam2: function() {
      return this.options["ad.customDimension.2"];
    }, getAdExtraparam3: function() {
      return this.options["ad.customDimension.3"];
    }, getAdExtraparam4: function() {
      return this.options["ad.customDimension.4"];
    }, getAdExtraparam5: function() {
      return this.options["ad.customDimension.5"];
    }, getAdExtraparam6: function() {
      return this.options["ad.customDimension.6"];
    }, getAdExtraparam7: function() {
      return this.options["ad.customDimension.7"];
    }, getAdExtraparam8: function() {
      return this.options["ad.customDimension.8"];
    }, getAdExtraparam9: function() {
      return this.options["ad.customDimension.9"];
    }, getAdExtraparam10: function() {
      return this.options["ad.customDimension.10"];
    } };
    e3.exports = o;
  }, 2370(e3) {
    e3.exports = { cdnName: "AMAZON", parsers: [{ element: "host", headerName: "x-amz-cf-pop", regex: /(.+)/ }, { element: "type", headerName: "x-cache", regex: /(.+)\sfrom.+/ }], parseType: function(e4) {
      return -1 !== e4.toLowerCase().indexOf("hit") ? 1 : -1 !== e4.toLowerCase().indexOf("miss") ? 2 : 0;
    } };
  }, 2467(e3) {
    e3.exports = function(e4) {
      return "[object Array]" === Object.prototype.toString.call(e4);
    };
  }, 2477(e3) {
    e3.exports = { INIT: "init", START: "start", JOIN: "join", JOIN_TIME: "joinTime", DATA_OBJECT: "data", PAUSE: "pause", RESUME: "resume", SEEK_BEGIN: "seek-begin", SEEK_END: "seek-end", BUFFER_BEGIN: "buffer-begin", BUFFER_END: "buffer-end", ERROR: "error", STOP: "stop", CLICK: "click", MANIFEST: "manifest", PODSTART: "break-start", PODSTOP: "break-stop", QUARTILE: "quartile", VIDEO_EVENT: "video-event", VIDEO_EVENT_END: "video-event-end" };
  }, 2503(e3, t3, i3) {
    var s3 = i3(1593).extend({ constructor: function() {
      this._isBusy = true, this._sendRequest = true, this.transformName = "Transform";
    }, parse: function(e4) {
    }, isBlocking: function(e4) {
      return this._isBusy;
    }, done: function() {
      this._isBusy = false, this.emit(s3.Event.DONE);
    }, hasToSend: function(e4) {
      return this._sendRequest;
    }, getState: function() {
      return this._sendRequest ? this._isBusy ? this.STATE_BLOCKED : this.STATE_NO_BLOCKED : this.STATE_OFFLINE;
    } }, { STATE_OFFLINE: 2, STATE_BLOCKED: 1, STATE_NO_BLOCKED: 0, Event: { DONE: "done" } });
    e3.exports = s3;
  }, 2507(e3, t3, i3) {
    const { default: s3, LogLevel: n2 } = i3(7276), { AnalyticsTag: r2 } = i3(2784);
    var a2 = { stripProtocol: function(e4) {
      var t4 = e4;
      try {
        t4 = e4.replace(/^(.*?:\/\/|\/\/)/i, "");
      } catch (i4) {
        s3.warn(r2, i4);
      }
      return t4;
    }, parseBoolean: function(e4) {
      return "string" == typeof e4 || e4 instanceof String ? "true" === e4.toLowerCase() : !!e4;
    }, elementIsInPage: function(e4) {
      try {
        return "undefined" != typeof document && document.body && "function" == typeof document.body.contains ? e4 !== document.body && document.body.contains(e4) : e4 && ("object" == typeof e4 || "function" == typeof e4);
      } catch (t4) {
        s3.warn(r2, t4);
      }
      return true;
    }, addProtocol: function(e4, t4) {
      var i4 = "http://localhost/";
      try {
        i4 = "http://" + e4, t4 || "undefined" != typeof window && 0 === window.location.protocol.indexOf("https") ? i4 = "https://" + e4 : "undefined" != typeof window && 0 === window.location.protocol.indexOf("http") && (i4 = "//" + e4);
      } catch (n3) {
        s3.warn(r2, n3);
      }
      return i4;
    }, parseNumber: function(e4, t4) {
      return !isNaN(e4) && e4 >= 0 && e4 !== 1 / 0 && e4 !== -1 / 0 && null != e4 ? e4 : t4;
    }, logAllEvents: function(e4, t4, i4) {
      try {
        if (s3.logLevel <= n2.DEBUG) {
          i4 = i4 || function(e5) {
            s3.debug(r2, "Event: " + e5.type);
          };
          var a3 = ["canplay", "buffering", "waiting", "ended", "play", "playing", "pause", "resume", "error", "abort", "seek", "seeking", "seeked", "stalled", "dispose", "loadeddata", "loadstart"];
          t4 && (null === t4[0] ? (t4.shift(), a3 = t4) : a3 = a3.concat(t4));
          for (var o = 0; o < a3.length; o++) "function" == typeof e4 ? e4.call(window, a3[o], i4) : e4.on ? e4.on(a3[o], i4) : e4.addEventListener && e4.addEventListener(a3[o], i4);
        }
      } catch (c) {
        s3.error(r2, c);
      }
    }, buildRenditionString: function(e4, t4, i4) {
      1 === arguments.length && (i4 = e4, e4 = null, t4 = null);
      var s4 = null;
      return e4 && t4 && (s4 = e4 + "x" + t4), "number" == typeof i4 && !isNaN(i4) && i4 >= 1 && (s4 ? s4 += "@" : s4 = "", s4 += i4 < 1e3 ? Math.round(i4) + "bps" : i4 < 1e6 ? (i4 = Math.round(i4 / 1e3)) + "Kbps" : (i4 = Math.round(i4 / 1e4) / 100) + "Mbps"), s4;
    }, buildErrorParams: function(e4, t4, i4, s4) {
      var n3 = {};
      return s4 = null == s4 ? 0 : s4, "object" == typeof e4 && null !== e4 ? n3 = e4 : (n3.errorCode = e4 || "FAILURE", n3.msg = t4 || n3.errorCode, n3.errorMetadata = i4, s4 && s4 > 0 && (n3.errorDuration = s4)), n3;
    }, calculateAdViewability: function(e4, t4) {
      var i4 = true;
      if ("undefined" != typeof window && e4 && "function" == typeof e4.getBoundingClientRect) {
        var s4 = e4.getBoundingClientRect();
        if (s4.top >= window.innerHeight || s4.bottom <= 0 || s4.right <= 0 || s4.left >= window.innerWidth) i4 = false;
        else {
          var n3 = Math.trunc(s4.height * s4.width), r3 = s4.top > 0 ? s4.top : 0, a3 = s4.bottom > window.innerHeight ? window.innerHeight : s4.bottom, o = s4.left > 0 ? s4.left : 0;
          i4 = ((s4.right > window.innerWidth ? window.innerWidth : s4.right) - o) * (a3 - r3) * 100 > n3 * (t4 || 50);
        }
      }
      return i4;
    }, filterChangedMetrics: function(e4, t4) {
      if (!t4) return e4;
      var i4 = false, n3 = null;
      try {
        for (var a3 in e4) if (Object.prototype.hasOwnProperty.call(e4, a3)) {
          var o = e4[a3], c = t4[a3];
          (!Object.prototype.hasOwnProperty.call(t4, a3) || ("object" == typeof o && null !== o && Object.prototype.hasOwnProperty.call(o, "value") && "object" == typeof c && null !== c && Object.prototype.hasOwnProperty.call(c, "value") ? c.value !== o.value : c !== o)) && (i4 = true, n3 || (n3 = {}), n3[a3] = o);
        }
        return i4 ? n3 : {};
      } catch (l) {
        return s3.warn(r2, "Error during metric filtering in Util.filterChangedMetrics.", l), e4;
      }
    }, getMetricsFrom: function(e4, t4) {
      var i4 = e4 || t4;
      for (var s4 in i4) if ("object" != typeof i4[s4] || !i4[s4].value) {
        var n3 = {};
        n3.value = i4[s4], i4[s4] = n3;
      }
      return i4;
    }, assign: i3(4173), isArray: i3(2467) };
    e3.exports = a2;
  }, 2553(e3, t3, i3) {
    var s3;
    s3 = "undefined" != typeof window ? window : void 0 !== i3.g ? i3.g : "undefined" != typeof self ? self : {}, e3.exports = s3;
  }, 2580(e3) {
    e3.exports = { parsers: [{ element: "name", headerName: null, regex: /(.+)/ }, { element: "host", headerName: null, regex: /(.+)/ }] };
  }, 2602(e3, t3, i3) {
    i3.d(t3, { A: () => s3 });
    class s3 {
      constructor() {
        this.host = "lma.npaw.com", this.components = {}, this.host = "lma.npaw.com", this.components = {};
      }
    }
  }, 2635(e3, t3, i3) {
    var s3 = i3(3948).extend({ constructor: function() {
      "undefined" != typeof navigator && navigator.userAgent && (this._isSmartTVDevice = navigator.userAgent.toLowerCase().match(/smarttv/) || navigator.userAgent.toLowerCase().match(/smart-tv/) || navigator.userAgent.toLowerCase().match(/appletv/) || navigator.userAgent.toLowerCase().match(/apple tv/), this._isPlaystationDevice = null !== navigator.userAgent.match(/PlayStation/), this._isIphoneDevice = null !== navigator.userAgent.match(/iPhone|iPad|iPod/i), this._isAndroidDevice = null !== navigator.userAgent.match(/Android/), this._isSmartphoneDevice = !this._isSmartTVDevice && !this._isPlaystationDevice && (this._isIphoneDevice || this._isAndroidDevice), this._isDesktopDevice = !this._isSmartphoneDevice && !this._isSmartTVDevice && !this._isPlaystationDevice);
    }, isIphone: function() {
      return this._isIphoneDevice;
    }, isAndroid: function() {
      return this._isAndroidDevice;
    }, isSmartphone: function() {
      return this._isSmartphoneDevice;
    }, isDesktop: function() {
      return this._isDesktopDevice;
    }, isSmartTV: function() {
      return this._isSmartTVDevice;
    }, isPlayStation: function() {
      return this._isPlaystationDevice;
    } });
    e3.exports = s3;
  }, 2784(e3, t3, i3) {
    var s3, n2, r2, a2;
    i3.r(t3), i3.d(t3, { AnalyticsTag: () => c, AppAnalyticsTag: () => l, BalancerTag: () => u, CoreEvents: () => r2, CoreTag: () => h, ExpireDefault: () => n2, Method: () => s3, ProductAnalyticsTag: () => d, SessionsTag: () => o }), (a2 = s3 || (s3 = {})).GET = "GET", a2.POST = "POST", (function(e4) {
      e4[e4.DEFAULT_VIEW_TIMEOUT_MS = 12e4] = "DEFAULT_VIEW_TIMEOUT_MS", e4[e4.DEFAULT_MAX_DURATION_VIEW_MS = 864e5] = "DEFAULT_MAX_DURATION_VIEW_MS", e4[e4.DEFAULT_SESSION_TIMEOUT_MS = 18e4] = "DEFAULT_SESSION_TIMEOUT_MS", e4[e4.DEFAULT_MAX_DURATION_SESSION_MS = 1728e5] = "DEFAULT_MAX_DURATION_SESSION_MS", e4[e4.STOP_VIEWS_AFTER_SESSION_EXPIRE_MS = 2e3] = "STOP_VIEWS_AFTER_SESSION_EXPIRE_MS";
    })(n2 || (n2 = {})), (function(e4) {
      e4.SESSION_EXPIRE = "SessionExpire", e4.FAST_DATA_READY = "FastDataReady";
    })(r2 || (r2 = {}));
    const o = "Sessions", c = "Analytics", l = "AppAnalytics", d = "ProductAnalytics", u = "Balancer", h = "Core";
  }, 2995(e3, t3, i3) {
    var s3 = i3(3948).extend({ getCdnTraffic: function() {
      let e4;
      if ("undefined" != typeof CdnBalancerStats && CdnBalancerStats.cdn) e4 = CdnBalancerStats.cdn.totalDownloadedBytes;
      else if ("undefined" != typeof Streamroot) e4 = this._getStreamrootPeerObject("cdn", false) || this._getStreamrootInstanceObject("cdnDownload");
      else if ("undefined" != typeof peer5 && peer5.getStats) e4 = peer5.getStats().totalHttpDownloaded;
      else if ("undefined" != typeof teltoo && teltoo.getStats) {
        var t4 = teltoo.getStats();
        e4 = t4.totalReceivedBytes - t4.p2pReceivedBytes;
      }
      return e4;
    }, getMultiCdnInfo: function() {
      let e4;
      if ("undefined" != typeof CdnBalancerStats && CdnBalancerStats.cdn && CdnBalancerStats.cdn.cdns) {
        const t4 = CdnBalancerStats.p2p;
        e4 = { P2P: { downloaded_bytes: t4.downloadedBytes, uploaded_bytes: t4.uploadedBytes, downloaded_chunks: t4.downloadedSegments, uploaded_chunks: t4.uploadedSegments, errors: t4.failedRequests ? t4.failedRequests.total : 0, missed_downloaded_chunks: t4.failedRequests ? t4.failedRequests.absent : 0, timeout_errors: t4.failedRequests ? t4.failedRequests.timeout : 0, other_errors: t4.failedRequests ? t4.failedRequests.error : 0, late_uploaded_chunks: t4.discardedUploadedSegments, late_uploaded_bytes: t4.discardedUploadedBytes, late_downloaded_bytes: t4.discardedDownloadedBytes, time: t4.downloadMillis, active_peers: t4.activePeers, peers: t4.totalPeers } }, CdnBalancerStats.cdn.cdns.forEach(function(t5) {
          e4[t5.name] = { downloaded_bytes: t5.bytes, downloaded_chunks: t5.chunks, errors: t5.failures, time: t5.downloadMillis };
        });
      }
      return e4;
    }, getSegmentDuration: function() {
      if ("undefined" != typeof CdnBalancerStats && CdnBalancerStats.segmentDuration) return CdnBalancerStats.segmentDuration;
    }, getBalancerResponseId: function() {
      if ("undefined" != typeof CdnBalancerStats && CdnBalancerStats.cdn) return CdnBalancerStats.cdn.responseUUID;
    }, getP2PTraffic: function() {
      let e4;
      return "undefined" != typeof CdnBalancerStats && CdnBalancerStats.p2p ? e4 = CdnBalancerStats.p2p.downloadedBytes : "undefined" != typeof Streamroot ? e4 = this._getStreamrootPeerObject("p2p", true) || this._getStreamrootInstanceObject("dnaDownload") : "undefined" != typeof peer5 && peer5.getStats ? e4 = peer5.getStats().totalP2PDownloaded : "undefined" != typeof teltoo && teltoo.getStats && (e4 = teltoo.getStats().p2pReceivedBytes), e4;
    }, getUploadTraffic: function() {
      let e4;
      return "undefined" != typeof CdnBalancerStats && CdnBalancerStats.p2p ? e4 = CdnBalancerStats.p2p.uploadedBytes : "undefined" != typeof Streamroot ? e4 = this._getStreamrootPeerObject("upload", true) || this._getStreamrootInstanceObject("dnaUpload") : "undefined" != typeof peer5 && peer5.getStats && (e4 = peer5.getStats().totalP2PUploaded), e4;
    }, getIsP2PEnabled: function() {
      let e4 = false;
      if ("undefined" != typeof CdnBalancerStats && CdnBalancerStats.p2p) e4 = CdnBalancerStats.p2p.downloadEnabled;
      else if ("undefined" != typeof Streamroot) if (Streamroot.p2pAvailable && Streamroot.peerAgents) for (var t4 in Streamroot.peerAgents) e4 = e4 || Streamroot.peerAgents[t4].isP2PEnabled;
      else Streamroot.instances && Streamroot.instances.forEach(function(t5) {
        e4 = e4 || t5.dnaDownloadEnabled || t5.dnaUploadEnabled;
      });
      else "undefined" != typeof peer5 && peer5.isEnabled ? e4 = peer5.isEnabled() : "undefined" != typeof teltoo && (e4 = true);
      return e4;
    }, _getStreamrootPeerObject: function(e4, t4) {
      let i4 = "";
      if (Streamroot.p2pAvailable && Streamroot.peerAgents) for (const s4 in Streamroot.peerAgents) {
        const n2 = Streamroot.peerAgents[s4];
        !n2.stats || t4 && !n2.isP2PEnabled || (i4 += n2.stats[e4]);
      }
      return i4.length > 0 ? i4 : void 0;
    }, _getStreamrootInstanceObject: function(e4) {
      let t4 = "";
      return Streamroot.instances && Streamroot.instances.forEach(function(i4) {
        i4.stats && i4.stats.currentContent && (t4 += i4.stats.currentContent[e4]);
      }), t4.length > 0 ? t4 : void 0;
    } });
    e3.exports = s3;
  }, 3003(e3) {
    e3.exports = { WILL_SEND_INIT: "will-send-init", WILL_SEND_START: "will-send-start", WILL_SEND_JOIN: "will-send-join", WILL_SEND_PAUSE: "will-send-pause", WILL_SEND_RESUME: "will-send-resume", WILL_SEND_SEEK: "will-send-seek", WILL_SEND_DATA_OBJECT: "will-send-data", WILL_SEND_BUFFER: "will-send-buffer", WILL_SEND_ERROR: "will-send-error", WILL_SEND_FATAL_ERROR: "will-send-fatal-error", WILL_SEND_STOP: "will-send-stop", WILL_SEND_PING: "will-send-ping", WILL_SEND_VIDEO_EVENT: "will-send-video-event", WILL_SEND_VIDEO_EVENT_END: "will-send-video-event-end", WILL_SEND_AD_START: "will-send-ad-start", WILL_SEND_AD_JOIN: "will-send-ad-join", WILL_SEND_AD_PAUSE: "will-send-ad-pause", WILL_SEND_AD_RESUME: "will-send-ad-resume", WILL_SEND_AD_BUFFER: "will-send-ad-buffer", WILL_SEND_AD_STOP: "will-send-ad-stop", WILL_SEND_AD_CLICK: "will-send-ad-click", WILL_SEND_AD_ERROR: "will-send-ad-error", WILL_SEND_AD_MANIFEST: "will-send-ad-manifest", WILL_SEND_AD_POD_START: "will-send-ad-break-start", WILL_SEND_AD_POD_STOP: "will-send-ad-break-stop", WILL_SEND_AD_QUARTILE: "will-send-ad-quartile", WILL_SEND_SESSION_START: "will-send-session-start", WILL_SEND_SESSION_STOP: "will-send-session-stop", WILL_SEND_NAV: "will-send-nav", WILL_SEND_BEAT: "will-send-beat", WILL_SEND_EVENT: "will-send-event", WILL_SEND_EVENT_END: "will-send-event-end", WILL_SEND_OFFLINE_EVENTS: "will-send-offline-events" };
  }, 3051(e3, t3, i3) {
    var s3 = i3(3782), n2 = i3(2507), r2 = i3(5292);
    const { AnalyticsTag: a2 } = i3(2784), { default: o } = i3(7276);
    var c = { getAdsAdapter: function() {
      return this._adsAdapter;
    }, setAdsAdapter: function(e4, t4, i4) {
      if (i4 = i4 || false, e4.isSetAdapter()) o.warn(a2, "Adapters can only be added to a single plugin");
      else try {
        for (var s4 in this.removeAdsAdapter(), this.plugin = t4, this._adsAdapter = e4, this._adsAdapter.setIsAds(true), this.adsAdapterListeners = {}, this.adsAdapterListeners[r2.Event.START] = this._adStartListener.bind(this), this.adsAdapterListeners[r2.Event.JOIN] = this._adJoinListener.bind(this), this.adsAdapterListeners[r2.Event.DATA_OBJECT] = this._adAdvancedDataListener.bind(this), this.adsAdapterListeners[r2.Event.PAUSE] = this._adPauseListener.bind(this), this.adsAdapterListeners[r2.Event.RESUME] = this._adResumeListener.bind(this), this.adsAdapterListeners[r2.Event.BUFFER_BEGIN] = this._adBufferBeginListener.bind(this), this.adsAdapterListeners[r2.Event.BUFFER_END] = this._adBufferEndListener.bind(this), this.adsAdapterListeners[r2.Event.STOP] = this._adStopListener.bind(this), this.adsAdapterListeners[r2.Event.ERROR] = this._adErrorListener.bind(this), this.adsAdapterListeners[r2.Event.CLICK] = this._adClickListener.bind(this), this.adsAdapterListeners[r2.Event.MANIFEST] = this._adManifestListener.bind(this), this.adsAdapterListeners[r2.Event.PODSTART] = this._adBreakStartListener.bind(this), this.adsAdapterListeners[r2.Event.PODSTOP] = this._adBreakStopListener.bind(this), this.adsAdapterListeners[r2.Event.QUARTILE] = this._adQuartileListener.bind(this), this.adsAdapterListeners) this._adsAdapter.on(s4, this.adsAdapterListeners[s4]);
        i4 && (o.notice(a2, "Registering listeners for registered AdsAdapter"), this._adsAdapter.registerListeners());
      } catch (n3) {
        o.warn(a2, "Problem during setAdsAdapter process");
      }
    }, removeAdsAdapter: function() {
      if (this._adsAdapter) {
        if (this._adsAdapter.dispose(), this.adsAdapterListeners) {
          for (var e4 in this.adsAdapterListeners) this._adsAdapter.off(e4, this.adsAdapterListeners[e4]);
          delete this.adsAdapterListeners;
        }
        this.resizeScrollDetector.stopDetection(), this._adsAdapter = void 0;
      }
    }, _adStartListener: function(e4) {
      this._adapter ? (this._adapter.fireBufferEnd(null, "adStartListener"), this._adapter.fireSeekEnd(null, "adStartListener"), this.isInitiated || this._adapter.flags.isStarted || this._adapter.fireStart(), this._adapter.flags.isPaused && this._adapter.chronos.pause.reset()) : this.fireInit(), this._adsAdapter && (this._adsAdapter.chronos.viewedMax = []);
      const t4 = e4.data.params || {};
      t4.adNumber = this.getNewAdNumber(), (this.getAdResource() || this.getAdTitle()) && "number" == typeof this.getAdDuration() ? (this.adStartSent = true, this._adsAdapter.fireManifest(), this._adsAdapter.fireAdBreakStart(), t4.adNumberInBreak = this.getNewAdNumberInBreak(), this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_START, s3.Service.AD_START, t4)) : (this.adInitSent = true, t4.adNumberInBreak = this.getNewAdNumberInBreak(), this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_INIT, s3.Service.AD_INIT, t4));
    }, _adJoinListener: function(e4) {
      let t4 = {};
      n2.assign(t4, e4.data.params || {}), this.adInitSent && !this.adStartSent && (this._adsAdapter.fireManifest(), this._adsAdapter.fireAdBreakStart(), this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_START, s3.Service.AD_START, t4)), this._adsAdapter.startChronoView(), this.adConnected && (this._adsAdapter.chronos.join.startTime = this.adConnectedTime, this._adsAdapter.chronos.total.startTime = this.adConnectedTime, this.adConnectedTime = 0, this.adConnected = false), this._adsAdapter.chronos.adPlayTime.start(), t4 = e4.data.params || {}, this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_JOIN, s3.Service.AD_JOIN, t4), this.adInitSent = false, this.adStartSent = false, this.requestBuilder.lastSent.position === s3.AdPosition.Preroll && (this.isAdsPreJoined = true);
    }, _adAdvancedDataListener: function(e4) {
      var t4 = e4.data.params || {};
      this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_DATA_OBJECT, s3.Service.DATA_OBJECT, t4);
    }, _adPauseListener: function(e4) {
      const t4 = e4.data.params || {};
      this._adsAdapter.stopChronoView(), this._adsAdapter.chronos.adPlayTime.stop(), this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_PAUSE, s3.Service.AD_PAUSE, t4);
    }, _adResumeListener: function(e4) {
      const t4 = e4.data.params || {};
      this._adsAdapter.startChronoView(), this._adsAdapter.chronos.adPlayTime.resume(), this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_RESUME, s3.Service.AD_RESUME, t4);
    }, _adBufferBeginListener: function(e4) {
      o.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") Ad Buffer Begin"), this._adsAdapter.stopChronoView(), this._adsAdapter.chronos.adPlayTime.stop(), this._adsAdapter && this._adsAdapter.flags.isPaused && this._adsAdapter.chronos.pause.reset();
    }, _adBufferEndListener: function(e4) {
      const t4 = e4.data.params || {};
      this._adsAdapter.startChronoView(), this._adsAdapter.chronos.adPlayTime.resume(), this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_BUFFER, s3.Service.AD_BUFFER, t4);
    }, _adStopListener: function(e4) {
      const t4 = e4.data.params || {};
      if (this._adsAdapter.stopChronoView(), this._adsAdapter.chronos.adPlayTime.stop(), this._adsAdapter.flags.reset(), this._totalPrerollsTime = (this._totalPrerollsTime || 0) + this._adsAdapter.chronos.total.getDeltaTime(), t4.position = this.requestBuilder.lastSent.position, this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_STOP, s3.Service.AD_STOP, t4), this.requestBuilder.lastSent.position === s3.AdPosition.Postroll) {
        const e5 = this.options["ad.expectedPattern"];
        this.playedPostrolls++, (this.requestBuilder.lastSent.givenAds && this.requestBuilder.lastSent.givenAds <= this.playedPostrolls || !this.requestBuilder.lastSent.givenAds && e5 && e5.post && e5.post[0] && e5.post[0] <= this.playedPostrolls) && this._adapter.fireStop({}, "_adStopListener");
      }
      this.adConnected = true, this.adConnectedTime = (/* @__PURE__ */ new Date()).getTime();
    }, _adErrorListener: function(e4) {
      const t4 = e4.data.params || {};
      !this._adapter || this._adapter.flags.isStarted || this.isInitiated ? this._blockAdError(e4.data.params) || (this._adsAdapter && (this._adsAdapter.fireManifest(), this._adsAdapter.fireAdBreakStart()), this._adsAdapter && this._adsAdapter.flags.isStarted || (t4.adNumber = this.getNewAdNumber(), t4.adNumberInBreak = this.getNewAdNumberInBreak()), this.isBreakStarted || (t4.breakNumber = this.getNewBreakNumber()), this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_ERROR, s3.Service.AD_ERROR, t4)) : this._savedAdError = e4;
    }, _adSavedError: function() {
      this._savedAdError && (this._adErrorListener(this._savedAdError), this._savedAdError = null);
    }, _adSavedManifest: function() {
      this._savedAdManifest && (this._adManifestListener(this._savedAdManifest), this._savedAdManifest = null);
    }, _blockAdError: function(e4) {
      const t4 = Date.now(), i4 = this._adsAdapter && this._adsAdapter.getResource ? this._adsAdapter.getResource() : null;
      return this._lastAdErrorParams && this._lastAdErrorParams.errorCode === e4.errorCode && this._lastAdErrorParams.msg === e4.msg && this._lastAdErrorParams.adCreativeId === this.getAdCreativeId() && this._lastAdErrorResource === i4 && this._lastAdErrorTime + 5e3 > t4 ? (this._lastAdErrorTime = t4, true) : (this._lastAdErrorTime = t4, this._lastAdErrorParams = e4, this._lastAdErrorResource = i4, false);
    }, _adClickListener: function(e4) {
      const t4 = e4.data.params || {};
      this._adsAdapter.stopChronoView(), this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_CLICK, s3.Service.AD_CLICK, t4);
    }, _adManifestListener: function(e4) {
      if (!this.isAdsManifestSent) {
        if (this._adapter && !this._adapter.flags.isStarted && !this.isInitiated) return void (this._savedAdManifest = e4);
        const t4 = e4.data.params || {};
        this.isAdsManifestSent = true, this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_MANIFEST, s3.Service.AD_MANIFEST, t4);
      }
    }, _adBreakStartListener: function(e4) {
      if (!this.isBreakStarted) {
        this.isBreakStarted = true, this._adapter && this._adapter.firePause();
        const t4 = e4.data.params || {};
        if (t4.breakNumber = this.getNewBreakNumber(), this.getAdPosition() === s3.AdPosition.Preroll && 0 === this._initialPrerollTime) {
          const e5 = this.initChrono.getDeltaTime(false);
          e5 >= 0 && (this._initialPrerollTime = e5, o.debug(a2, "[" + this.getViewCode() + "] Captured T1 for pre-roll: " + this._initialPrerollTime + "ms (measureAfterAdBreak=" + this.getJoinTimeMeasureAfterAdBreak() + ")"));
        }
        this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_POD_START, s3.Service.AD_POD_START, t4), this.adConnected = false;
      }
    }, _adBreakStopListener: function(e4) {
      if (this.isBreakStarted) {
        this.isBreakStarted = false;
        const t4 = e4.data.params || {};
        t4.position = this.requestBuilder.lastSent.position, this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_POD_STOP, s3.Service.AD_POD_STOP, t4), this.adConnected = false, t4.position === s3.AdPosition.Preroll && (this.isAdsPreJoined && true === this.getJoinTimeMeasureAfterAdBreak() && this._adapter && !this._adapter.flags.isJoined && (this._adapter.chronos.join.reset(), this._adapter.chronos.join.start()), this.isAdsPreFinished = true), this._adapter && this._adapter.fireResume();
      }
    }, _adQuartileListener: function(e4) {
      const t4 = e4.data.params || {};
      t4.quartile && this._sendAdEventIfAllowed(s3.WillSendEvent.WILL_SEND_AD_QUARTILE, s3.Service.AD_QUARTILE, t4);
    }, _joinTimeMeasureAfterAdBreakAvailable: function() {
      return this.isAdsPreFinished && this.isAdsPreJoined && true === this.getJoinTimeMeasureAfterAdBreak();
    }, _sendAdEventIfAllowed: function(e4, t4, i4) {
      this.options["ad.ignore"] || this._send(e4, t4, i4, void 0, void 0, () => {
      }), o.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + t4);
    } };
    e3.exports = c;
  }, 3147(e3) {
    e3.exports = function(e4) {
      e4["app.name"] = void 0, e4["app.releaseVersion"] = void 0, e4["app.https"] = true;
    };
  }, 3168(e3, t3, i3) {
    var s3 = i3(3821), n2 = i3(4387), r2 = i3(7939);
    const { AnalyticsTag: a2 } = i3(2784), { default: o } = i3(7276);
    var c = n2.extend({ parse: function(e4, t4, i4) {
      i4 = i4 || "";
      var n3 = null;
      try {
        var c2 = this._findVideoStreamUrl(e4);
        if (c2) n3 = c2;
        else {
          var l = e4.replaceAll(",URI=", "\n").replaceAll('"', "").replaceAll(",", "\n");
          if (this._parseLastChunk) {
            for (var d, u = [], h = /((\S*?)(\.m3u8|\.m3u|\.ts|\.m4s|\.mp4|\.cmfv|\.fmp4)((\?|;)\S*|\n|\r|$))/gi; null !== (d = h.exec(l)); ) u.push(d);
            if (u.length > 0) n3 = u[u.length - 1];
            else {
              var p = /((\S*?)(\.m4a|\.aac|\.mp3|\.ac3|\.ec3)((\?|;)\S*|\n|\r|$))/gi;
              for (u = []; null !== (d = p.exec(l)); ) u.push(d);
              u.length > 0 && (n3 = u[u.length - 1]);
            }
          } else (n3 = /((\S*?)(\.m3u8|\.m3u|\.ts|\.m4s|\.mp4|\.cmfv|\.fmp4)((\?|;)\S*|\n|\r|$))/i.exec(l)) || (n3 = /((\S*?)(\.m4a|\.aac|\.mp3|\.ac3|\.ec3)((\?|;)\S*|\n|\r|$))/i.exec(l));
        }
      } catch (T) {
        o.warn(a2, "Parse HLS Regex failed", T), this.done();
      }
      if (null !== n3) {
        var g = n3[1].trim(), f = "", m = i4.lastIndexOf("/");
        if (0 !== g.indexOf("http") && -1 !== m) {
          if ("/" === g[0] && "/" !== g[1]) {
            var v = i4.indexOf("/") + 1;
            v += i4.substr(v, i4.length).indexOf("/") + 1, v += i4.substr(v, i4.length).indexOf("/"), g = i4.slice(0, v) + g;
          } else g = i4.slice(0, m) + "/" + g;
          f = i4.slice(0, m) + "/";
        }
        if (".m3u8" === n3[3] || ".m3u" === n3[3]) if (t4) this._parseWithManifest(t4, f, n3);
        else {
          var y = new s3(g, null, null, { cache: true, requestHeaders: this._headers });
          y.on(s3.Event.SUCCESS, function(e5) {
            this._parseWithManifest(e5, f, n3);
          }.bind(this)), y.on(s3.Event.ERROR, function(e5) {
            this.done();
          }.bind(this)), y.send();
        }
        else {
          switch (n3[3]) {
            case ".mp4":
            case ".m4s":
            case ".fmp4":
            case ".m4a":
            case ".aac":
            case ".mp3":
            case ".ac3":
            case ".ec3":
              this._transportFormat = r2.MP4;
              break;
            case ".ts":
              this._transportFormat = r2.MPEG2;
              break;
            case ".cmfv":
              this._transportFormat = r2.CMF;
          }
          this._realResource = g, this.done();
        }
      } else this.done();
    }, _parseWithManifest: function(e4, t4, i4) {
      this._lastManifest = e4, this.parse(e4.getResponseText(), null, t4 + i4[2]);
    }, shouldExecute: function(e4) {
      var t4 = true;
      return e4 && (t4 = -1 !== e4.getResponseText().indexOf("#EXTM3U")), t4;
    }, _findVideoStreamUrl: function(e4) {
      if (-1 === e4.indexOf("#EXTM3U")) return null;
      for (var t4 = e4.split("\n"), i4 = 0; i4 < t4.length - 1; i4++) {
        var s4 = t4[i4].trim();
        if (0 === s4.indexOf("#EXT-X-STREAM-INF:")) {
          var n3 = -1 !== s4.indexOf("RESOLUTION="), r3 = -1 !== s4.indexOf("avc1.") || -1 !== s4.indexOf("hev1.") || -1 !== s4.indexOf("hvc1.");
          if (n3 || r3) {
            var a3 = t4[i4 + 1].trim(), o2 = /((\S*?)(\.m3u8|\.m3u)((\?|;)\S*|$))/i.exec(a3);
            if (o2) return o2;
          }
        }
      }
      return null;
    } });
    e3.exports = c;
  }, 3199(e3, t3, i3) {
    var s3 = i3(1593);
    const { default: n2 } = i3(7276), { AnalyticsTag: r2 } = i3(2784);
    var a2 = s3.extend({ constructor: function(e4) {
      this.plugin = e4, this.videos = {};
    }, existsVideo: function(e4) {
      return e4 = e4 || "default", !!this.videos[e4];
    }, getVideo: function(e4) {
      if (e4 = e4 || "default", this.videos[e4]) return this.videos[e4];
    }, setVideo: function(e4) {
      this.videos[this._parseVideoKey(e4.getVideoKey())] = e4;
    }, getVideoKeys: function() {
      return Object.keys(this.videos);
    }, existsAdapter: function(e4) {
      return e4 = e4 || "default", !(!this.videos[e4] || !this.videos[e4]._adapter);
    }, getAdapter: function(e4) {
      if (e4 = e4 || "default", this.videos[e4]) return this.videos[e4].getAdapter();
    }, setAdapter: function(e4, t4) {
      t4 = t4 || "default", this.videos[t4] && this.videos[t4].setAdapter(e4, this.plugin);
    }, getAdsAdapter: function(e4) {
      if (e4 = e4 || "default", this.videos[e4]) return this.videos[e4].getAdsAdapter();
    }, removeAdapter: function(e4, t4) {
      t4 = t4 || "default";
      try {
        this.videos[t4] && this.videos[t4].removeAdapter();
      } catch (i4) {
        n2.error(r2, "Is not possible to remove adapter for video: " + t4);
      }
    }, removeAllAdapters: function() {
      for (const e4 of Object.keys(this.videos)) this.videos[e4].removeAdapter(), this.videos[e4].removeAdsAdapter();
    }, sendRequest: function(e4, t4, i4, s4, a3, o, c, l) {
      e4 = e4 || "default", this.videos[e4] ? this.videos._send(this._key, t4, i4, s4, a3, o, c, l) : n2.error(r2, "Can't send request for not existent video object");
    }, updateAllOptions: function(e4) {
      for (const t4 in this.videos) for (const i4 in e4) this.videos[t4].options[i4] = e4[i4];
      e4["adapters.templates"] && (this.plugin._setAdapterTemplates(e4["adapters.templates"]), this.updateAdapterTemplates(e4["adapters.templates"]));
    }, updatePingInterval: function(e4) {
      for (var t4 in this.videos) this.videos[t4]._ping.interval = e4;
    }, updateAdapterTemplates: function(e4) {
      if (e4 && this.videos) for (var t4 in this.videos) this.videos[t4]._adapter && this.videos[t4]._adapter.updateAdapterTemplates(e4);
    }, resetVideo: function(e4) {
      e4 = e4 || "default", this.video[e4] && this.video[e4]._reset();
    }, _parseVideoKey: function(e4) {
      return e4 || "default";
    } });
    e3.exports = a2;
  }, 3381(e3, t3, i3) {
    var s3 = i3(3948), n2 = i3(4954), r2 = i3(7680), a2 = s3.extend({ constructor: function(e4, t4, i4) {
      this._adapter = e4, this._seekEnabled = t4 & a2.Type.SEEK, this._bufferEnabled = t4 & a2.Type.BUFFER, i4 = i4 || 800, this._chrono = new r2(), this._lastPlayhead = 0, i4 > 0 && (this._timer = new n2(this.progress.bind(this), i4));
    }, start: function() {
      this.stop(), this.canBeUsed() && this._timer.start();
    }, stop: function() {
      this._lastPlayhead = 0, this._timer && this._timer.stop();
    }, skipNextTick: function() {
      this._lastPlayhead = 0;
    }, progress: function() {
      var e4 = this._chrono.stop();
      this._chrono.start();
      var t4 = e4 * a2.kBUFFER_THRESHOLD_RATIO, i4 = e4 * a2.kSEEK_THRESHOLD_RATIO;
      this._adapter.getPlayrate && this._adapter.getPlayrate() && 1 !== this._adapter.getPlayrate() && (t4 *= this._adapter.getPlayrate(), i4 *= this._adapter.getPlayrate());
      var s4 = this._getPlayhead(), n3 = 1e3 * Math.abs(this._lastPlayhead - s4), r3 = "function" == typeof this._adapter.getVideoBufferLength ? this._adapter.getVideoBufferLength() : null;
      if (n3 < t4) {
        if (this._bufferEnabled && this._lastPlayhead > 0 && !this._adapter.flags.isPaused && !this._adapter.flags.isSeeking) {
          const e5 = this._adapter.getPlugin();
          e5 && e5.options && e5.options.checkVideoBufferInPlayheadMonitor ? (null === r3 || r3 <= 0) && this._adapter.fireBufferBegin(null, false, "playheadMonitor") : this._adapter.fireBufferBegin(null, false, "playheadMonitor");
        }
      } else n3 > i4 ? this._seekEnabled && this._lastPlayhead > 0 && this._adapter.fireSeekBegin(null, false, "playheadMonitor") : (this._seekEnabled && this._adapter.fireSeekEnd(null, "playheadMonitor"), this._bufferEnabled && this._adapter.fireBufferEnd(null, "playheadMonitor"));
      this._lastPlayhead = s4;
    }, canBeUsed: function() {
      const e4 = this._adapter.getVideo(), t4 = this._adapter.getPlugin();
      return !(!t4 || !t4.getPlayheadMonitorEnabled() || !this._seekEnabled && !this._bufferEnabled || e4 && e4.getIsLive() && t4.options["content.isLive.noMonitor"]);
    }, _getPlayhead: function() {
      return this._adapter.getPlayhead();
    } }, { Type: { NONE: 0, BUFFER: 1, SEEK: 2 }, kBUFFER_THRESHOLD_RATIO: 0.5, kSEEK_THRESHOLD_RATIO: 2 });
    e3.exports = a2;
  }, 3455(e3, t3, i3) {
    var s3 = i3(3948), n2 = i3(470), r2 = s3.extend({ constructor: function() {
      this.storage = new n2("npawOffline", true), this.actualView = null, this.viewList = [], this.givenIds = [], this._getOldViewList();
    }, _newView: function() {
      var e4 = this._getValidId();
      this.storage.setLocal(e4, ""), this.viewList.push(e4), this.storage.setLocal("views", this.viewList), this.actualView = e4;
    }, addEvent: function(e4, t4) {
      if ("/start" === e4 && this._newView(), "/init" === e4) return null;
      if (!this.actualView) return null;
      var i4 = '{"request":"' + e4.slice(1) + '",';
      for (var s4 in i4 += '"unixtime":' + Date.now() + ",", t4) {
        if (void 0 === t4[s4]) break;
        i4 += '"' + s4 + '":', "code" === s4 ? i4 += '"CODE_PLACEHOLDER",' : "sessionId" === s4 ? i4 += '"SESSION_PLACEHOLDER",' : "sessionRoot" === s4 ? i4 += '"ROOT_PLACEHOLDER",' : "string" == typeof t4[s4] ? i4 += '"' + t4[s4] + '",' : "object" == typeof t4[s4] ? i4 += '"' + JSON.stringify(t4[s4]).replace(/"/g, '\\"') + '",' : i4 += t4[s4] + ",";
      }
      i4 = i4.slice(0, -1), i4 += "}";
      var n3 = this.storage.getLocal(this.actualView);
      "" !== n3 && (n3 += ","), this.storage.setLocal(this.actualView, n3 + i4);
    }, getView: function() {
      if (this.viewList.length > this.givenIds.length) for (var e4 = 0; ; ) {
        var t4 = this.viewList[e4];
        if (this.givenIds.indexOf(t4) < 0) return this.givenIds.push(t4), ["[" + this.storage.getLocal(t4) + "]", t4];
        e4++;
      }
      return [null, null];
    }, removeView: function(e4) {
      this.storage.removeLocal(e4);
      var t4 = this.viewList.indexOf(e4);
      -1 !== t4 && this.viewList.splice(t4, 1), -1 !== (t4 = this.givenIds.indexOf(e4)) && this.givenIds.splice(t4, 1), this.storage.setLocal("views", this.viewList.toString()), e4 === this.actualView && (this.actualView = null);
    }, _getOldViewList: function() {
      var e4 = "";
      this.storage.getLocal("views") ? e4 = this.storage.getLocal("views") : this.storage.setLocal("views", ""), "" === e4 ? this.viewList = [] : "function" == typeof e4.split && (this.viewList = e4.split(","));
    }, _getValidId: function() {
      var e4 = Math.floor(1e8 * Math.random()).toString();
      return this.viewList.indexOf(e4) >= 0 ? this._getValidId() : e4;
    }, sent: function() {
      this.givenIds = [];
    } });
    e3.exports = r2;
  }, 3473(e3, t3, i3) {
    i3.r(t3), i3.d(t3, { default: () => r2 });
    var s3 = i3(7276), n2 = i3(2784);
    class r2 {
      constructor(e4, t4, i4) {
        if (this.timeoutMs = e4, this.maxDurationMs = t4, this.coreStorage = i4, this.expired = false, i4) try {
          const e5 = i4.getLocal("firstRequestTime");
          this.firstRequestTime = e5 ? Number(e5) : void 0;
          const t5 = i4.getLocal("lastRequestTime");
          this.lastRequestTime = t5 ? Number(t5) : void 0;
        } catch (r3) {
          s3.default.debug(n2.CoreTag, "Error loading expiration times from storage:", r3);
        }
      }
      onRequestSent() {
        const e4 = Date.now();
        void 0 === this.firstRequestTime && (this.firstRequestTime = e4), this.lastRequestTime = e4, this.coreStorage && (void 0 !== this.firstRequestTime && this.coreStorage.setLocal("firstRequestTime", this.firstRequestTime.toString()), void 0 !== this.lastRequestTime && this.coreStorage.setLocal("lastRequestTime", this.lastRequestTime.toString()));
      }
      reset() {
        this.coreStorage && (this.coreStorage.removeLocal("firstRequestTime"), this.coreStorage.removeLocal("lastRequestTime")), this.firstRequestTime = void 0, this.lastRequestTime = void 0, this.expired = false;
      }
      checkExpiration(e4) {
        void 0 !== e4 && e4 !== this.timeoutMs && (this.timeoutMs = e4);
        const t4 = Date.now();
        let i4 = this.lastRequestTime, r3 = this.firstRequestTime;
        if (this.coreStorage) try {
          const e5 = this.coreStorage.getLocal("lastRequestTime");
          i4 = e5 ? Number(e5) : i4;
          const t5 = this.coreStorage.getLocal("firstRequestTime");
          r3 = t5 ? Number(t5) : r3;
        } catch (c) {
          s3.default.debug(n2.CoreTag, "Error reading expiration times from storage:", c);
        }
        const a2 = void 0 !== i4 && t4 - i4 > this.timeoutMs, o = void 0 !== r3 && t4 - r3 > this.maxDurationMs;
        !a2 && !o || this.expired || (this.expired = true);
      }
      isExpired() {
        return this.checkExpiration(), this.expired;
      }
      isStarted() {
        return void 0 !== this.firstRequestTime && this.firstRequestTime > 0;
      }
      isActive() {
        return void 0 !== this.firstRequestTime && this.firstRequestTime > 0 && (this.checkExpiration(), !this.expired);
      }
    }
  }, 3555(e3, t3, i3) {
    i3.r(t3), i3.d(t3, { default: () => n2 });
    var s3 = i3(2784);
    class n2 {
      constructor(e4, t4, i4, n3, r2, a2, o, c) {
        this.method = s3.Method.GET, this.videoKey = i4, this.service = e4, this.method = n3, this.params = t4 || {}, this.expirationManager = c, this.body = r2, this.onSuccessCallback = a2, this.onFailCallback = o;
      }
      getService() {
        return this.service;
      }
      getMethod() {
        var e4;
        return null !== (e4 = this.method) && void 0 !== e4 ? e4 : s3.Method.GET;
      }
      setMethod(e4) {
        this.method = e4;
      }
      getParams() {
        return this.params;
      }
      getOnSuccess() {
        return this.onSuccessCallback;
      }
      getOnFail() {
        return this.onFailCallback;
      }
      getVideoKey() {
        return this.videoKey;
      }
      getExpirationManager() {
        return this.expirationManager;
      }
      getParam(e4) {
        return this.params[e4];
      }
      setParam(e4, t4) {
        return this.params[e4] = t4, this;
      }
      setParams(e4) {
        this.params = e4;
      }
      getBody() {
        return this.body;
      }
      setBody(e4) {
        this.body = e4;
      }
      isPost() {
        return this.method === s3.Method.POST;
      }
    }
  }, 3713(e3) {
    e3.exports = { cdnName: "LEVEL3", parsers: [{ element: "host+type", headerName: "X-WR-Diag", regex: /Host:(.+)\sType:(.+)/ }], requestHeaders: { "X-WR-Diag": "host" }, parseType: function(e4) {
      if (e4) {
        if (0 === e4.indexOf("TCP_HIT") || 0 === e4.indexOf("TCP_MEM_HIT") || 0 === e4.indexOf("TCP_IMS_HIT")) return 1;
        if (0 === e4.indexOf("TCP_MISS")) return 2;
      }
      return 0;
    } };
  }, 3782(e3, t3, i3) {
    const s3 = i3(703), n2 = i3(7086), r2 = { AdPosition: s3, ManifestError: i3(8932), RequestMethod: i3(9637), Service: i3(7062), WillSendEvent: i3(3003), WillSendLog: i3(825), AdInsertionType: i3(1083), Adapter: n2, Metadata: i3(8424) };
    e3.exports = r2;
  }, 3813(e3) {
    e3.exports = function(e4) {
      e4["smartswitch.configCode"] = void 0, e4["smartswitch.groupCode"] = void 0, e4["smartswitch.contractCode"] = void 0;
    };
  }, 3821(e3, t3, i3) {
    var s3 = i3(3948);
    const { default: n2, LogLevel: r2 } = i3(7276);
    var a2 = i3(2507);
    const { AnalyticsTag: o } = i3(2784);
    var c = s3.extend({ constructor: function(e4, t4, i4, s4, n3) {
      this.videoKey = n3, this.xhr = this.createXHR(), this.host = e4 || "", this.service = t4 || "", this.params = i4 || {}, this.options = a2.assign({}, c.defaultOptions, s4), this.retries = 0, this.sendPostRequest = false, this.preparedPostRequest = false, this.options.cache || this.params.timemark || this.setParam("timemark", (/* @__PURE__ */ new Date()).getTime());
    }, createXHR: function() {
      var e4 = {};
      try {
        e4 = XMLHttpRequest ? new XMLHttpRequest() : new ActiveXObject("Microsoft.XMLHTTP");
      } catch (t4) {
        n2.error(o, t4);
      }
      return e4;
    }, getXHR: function() {
      return this.xhr;
    }, getResponse: function() {
      return this.xhr.response;
    }, getResponseText: function() {
      return this.xhr.responseText;
    }, getResponseHeaders: function() {
      return this.xhr.getAllResponseHeaders();
    }, getUrl: function() {
      return this.host + this.service + this.getParamString();
    }, getVideoKey: function() {
      return this.videoKey;
    }, on: function(e4, t4, i4) {
      return this.xhr.addEventListener ? this.xhr.addEventListener(e4, t4.bind(this, this, i4)) : e4 === c.Event.SUCCESS && (this.xhr.onreadystatechange = function() {
        4 === this.xhr.readyState && t4.bind(this, this, i4);
      }.bind(this)), this;
    }, off: function(e4, t4) {
      return this.xhr.removeEventListener(e4, t4), this;
    }, getParamString: function() {
      try {
        var e4 = "?";
        for (var t4 in this.params) {
          var i4 = this.params[t4];
          if (null !== i4 && "object" == typeof i4) {
            var s4 = JSON.stringify(i4);
            "{}" !== s4 && (e4 += encodeURIComponent(t4) + "=" + encodeURIComponent(s4) + "&");
          } else null != i4 && "" !== i4 && (e4 += encodeURIComponent(t4) + "=" + encodeURIComponent(i4) + "&");
        }
        return e4.slice(0, -1);
      } catch (r3) {
        return n2.error(o, r3), "";
      }
    }, getParam: function(e4) {
      return this.params[e4];
    }, setParam: function(e4, t4) {
      return this.params[e4] = t4, this;
    }, setBody: function(e4) {
      this.body = e4;
    }, setPostRequest: function(e4) {
      this.sendPostRequest = e4;
    }, getParamsForPostMessages: function() {
      var e4 = {};
      try {
        var t4 = this.getParam("timemark"), i4 = this.getParam("code"), s4 = this.getParam("sessionRoot"), r3 = this.getParam("sessionId");
        t4 && (e4.timemark = t4), i4 && (e4.code = i4), s4 && (e4.sessionRoot = s4), r3 && (e4.sessionId = r3);
      } catch (a3) {
        n2.error(o, a3);
      }
      return e4;
    }, send: function() {
      try {
        try {
          this.sendPostRequest && !this.preparedPostRequest && (this.options.method = "POST", this.body = JSON.stringify(this.params), this.params = this.getParamsForPostMessages(), this.preparedPostRequest = true);
        } catch (i4) {
          n2.debug(o, "Error preparing POST request:", i4);
        }
        if (this.xhr.open(this.options.method, this.getUrl(), true), this.options.requestHeaders) for (var e4 in this.options.requestHeaders) this.options.requestHeaders.hasOwnProperty(e4) && this.xhr.setRequestHeader(e4, this.options.requestHeaders[e4]);
        for (var t4 in this.options.retryAfter > 0 && this.options.maxRetries > 0 && 0 === this.retries && this.on(c.Event.ERROR, function() {
          if (this.retries >= this.options.maxRetries) n2.error(o, 'Aborting failed request "' + this.service + '". Max retries reached.');
          else {
            n2.warn(o, 'YBRequest "' + this.service + '" failed. Retry ' + (this.retries + 1) + " of " + this.options.maxRetries + " in " + this.options.retryAfter + "ms.");
            try {
              setTimeout(function() {
                this.retries += 1, this.send();
              }.bind(this), this.options.retryAfter);
            } catch (i4) {
              "undefined" != typeof atv ? atv.setTimeout(function() {
                this.retries += 1, this.send();
              }.bind(this), this.options.retryAfter) : n2.error(o, i4);
            }
          }
        }.bind(this)), n2.logLevel <= r2.VERBOSE && n2.verbose(o, "XHR Req: " + this.getUrl()), c._globalListeners) c._globalListeners[t4].forEach(function(e5) {
          this.on(t4, e5);
        }.bind(this));
        return this.xhr.send(this.body);
      } catch (i4) {
        n2.error(o, i4);
      }
    } }, { Event: { SUCCESS: "load", LOAD: "load", ERROR: "error", ABORT: "abort" }, defaultOptions: { method: "GET", requestHeaders: {}, maxRetries: 3, retryAfter: 5e3, cache: false }, _globalListeners: {}, onEvery: function(e4, t4) {
      c._globalListeners[e4] = c._globalListeners[e4] || [], c._globalListeners[e4].push(t4);
    }, offEvery: function(e4, t4) {
      if (c._globalListeners[e4]) {
        var i4 = c._globalListeners[e4].indexOf(t4);
        -1 !== i4 && c._globalListeners[e4].splice(i4, 1);
      }
    } });
    e3.exports = c;
  }, 3831(e3, t3, i3) {
    var s3 = i3(3821), n2 = i3(4387), r2 = i3(7939);
    const { AnalyticsTag: a2 } = i3(2784), { default: o } = i3(7276);
    var c = n2.extend({ parse: function(e4, t4) {
      if (t4) this.parseLocation(t4, e4);
      else {
        var i4 = new s3(e4, null, null, { cache: true, requestHeaders: this._headers });
        i4.on(s3.Event.SUCCESS, function(t5) {
          this.parseLocation(t5, e4);
        }.bind(this)), i4.on(s3.Event.ERROR, function(e5) {
          this.done();
        }.bind(this)), i4.send();
      }
    }, parseLocation: function(e4, t4) {
      this.iterations--;
      var i4 = new RegExp(/<Location>([\s\S]+)<\/Location>/);
      try {
        this._lastManifest = e4;
        var s4 = e4.getResponseText(), n3 = i4.exec(s4);
        if (n3 && n3[1]) var r3 = this._htmlDecode(n3[1].replace("\n", ""));
        r3 && r3 !== t4 && this.iterations > 0 ? this.parse(r3) : this.parseFinalResource(s4, t4);
      } catch (c2) {
        o.warn(a2, "Dash parse failed"), this.done();
      }
    }, _htmlDecode: function(e4) {
      if ("undefined" != typeof document && "function" == typeof document.createElement) {
        var t4 = document.createElement("textarea");
        return t4.innerHTML = e4, t4.childNodes && t4.childNodes.length ? t4.childNodes[0].nodeValue : e4;
      }
      return e4;
    }, parseFinalResource: function(e4, t4) {
      var i4 = new RegExp(/<BaseURL>[\r\n]*(.*?)[\r\n]*<\/BaseURL>/g), s4 = new RegExp(/<SegmentTemplate[\s\S]*?media="([^"]+)"/g), n3 = new RegExp(/<SegmentURL[\s\S]*?media="([^"]+)"/g), r3 = null;
      try {
        if (this._parseLastChunk) {
          for (var c2, l = []; null !== (c2 = i4.exec(e4)); ) c2[1] && this._isFullUrl(c2[1]) && l.push(c2);
          if (0 === l.length) for (; null !== (c2 = s4.exec(e4)); ) c2[1] && l.push(c2);
          if (0 === l.length) for (; null !== (c2 = n3.exec(e4)); ) c2[1] && l.push(c2);
          l.length > 0 && (r3 = l[l.length - 1]);
        } else {
          var d = /<BaseURL>[\r\n]*(.*?)[\r\n]*<\/BaseURL>/.exec(e4), u = /<SegmentTemplate[\s\S]*media="([^"]+)/.exec(e4), h = /<SegmentURL[\s\S]*media="([^"]+)/.exec(e4);
          r3 = d || u || h;
        }
        this._getManifestMetadata(e4), r3 && r3[1] && this._isFullUrl(r3[1]) ? r3[1].indexOf('"') > 0 ? this._realResource = r3[1].substr(0, r3[1].indexOf('"')).replace("\n", "") : this._realResource = r3[1].replace("\n", "") : this._realResource = t4;
      } catch (p) {
        o.warn(a2, "Dash manifest parse failed");
      }
      this.done();
    }, _getManifestMetadata: function(e4) {
      try {
        var t4 = new RegExp(/<AdaptationSet[\s\S]*mimeType="video\/([^"]+)/).exec(e4), i4 = null;
        switch (t4[1]) {
          case "mp4":
          case "m4s":
            i4 = r2.MP4;
            break;
          case "mp2t":
            i4 = r2.MPEG2;
            break;
          case "cmfv":
            i4 = r2.CMF;
        }
        this._transportFormat = i4;
      } catch (s4) {
        o.warn(a2, "Couldnt find the transport format");
      }
    }, _isFullUrl: function(e4) {
      return -1 !== e4.indexOf("http");
    }, shouldExecute: function(e4) {
      var t4 = true;
      return e4 && (t4 = -1 !== e4.getResponseText().indexOf("<MPD")), t4;
    } });
    e3.exports = c;
  }, 3908(e3, t3, i3) {
    var s3 = i3(1593), n2 = i3(2507);
    i3(3821);
    const { AnalyticsTag: r2 } = i3(2784), { default: a2 } = i3(7276);
    var o = s3.extend({ constructor: function(e4) {
      this._options = n2.assign({ cdnName: null, parsers: [], requestMethod: "HEAD", requestHeaders: {}, parseType: function() {
        return 0;
      } }, e4), this._responses = {};
    }, done: function() {
      this.emit(o.Event.DONE);
    }, addParser: function(e4) {
      return this._options.parsers.push(e4), this;
    }, setCdnName: function(e4) {
      return this._options.cdnName = e4, this;
    }, setRequestMethod: function(e4) {
      return this._options.requestMethod = e4, this;
    }, setRequestHeader: function(e4, t4) {
      return this._options.requestHeaders[e4] = t4, this;
    }, setParseType: function(e4) {
      return this._options.parseType = e4, this;
    }, getParsedCdnName: function() {
      return this._cdnName;
    }, getParsedNodeHost: function() {
      return this._cdnNodeHost;
    }, getParsedNodeTypeString: function() {
      return this._cdnNodeTypeString;
    }, getParsedNodeType: function() {
      return this._cdnNodeType;
    }, getResponses: function() {
      return this._responses;
    }, parse: function(e4, t4) {
      this._responses = t4 || {};
      var i4 = JSON.stringify(this._options.requestHeaders);
      this._responses[i4] ? this._parseResponse(this._responses[i4]) : this._requestResponse(e4);
    }, _requestResponse: function(e4) {
      var t4 = JSON.stringify(this._options.requestHeaders), i4 = "{}" !== t4;
      const s4 = new XMLHttpRequest();
      s4.open(this._options.requestMethod, e4);
      for (const n3 in this._options.requestHeaders) Object.prototype.hasOwnProperty(this._options.requestHeaders, n3) && s4.setRequestHeader(n3, this._options.requestHeaders[n3]);
      s4.onreadystatechange = () => {
        4 === s4.readyState && (s4.status >= 200 && s4.status < 400 ? (this._responses[t4] = s4.getAllResponseHeaders(), this._parseResponse(this._responses[t4])) : i4 ? (this._options.requestHeaders = {}, this._requestResponse(e4)) : this.done());
      }, s4.send();
    }, _parseResponse: function(e4) {
      this._options.parsers.forEach(function(t4) {
        if ("string" == typeof t4.headerName) this._parseHeaderResponse(e4, t4, t4.headerName);
        else if (Array.isArray(t4.headerName)) for (var i4 = 0, s4 = t4.headerName.length; i4 < s4; i4++) {
          var n3 = t4.headerName[i4];
          "string" == typeof n3 && this._parseHeaderResponse(e4, t4, n3);
        }
      }.bind(this)), this.done();
    }, _parseHeaderResponse: function(e4, t4, i4) {
      i4 && (i4 = i4 ? i4.toLowerCase() : "", e4.split("\n").forEach(function(e5) {
        var s4 = e5.indexOf(":");
        -1 !== s4 && e5.slice(0, s4).toLowerCase() === i4 && this._executeParser(t4, e5.slice(s4 + 1));
      }.bind(this)));
    }, _executeParser: function(e4, t4) {
      try {
        var i4 = e4.regex.exec(t4.trim());
        if (null !== i4) switch (this._options.cdnName && (this._cdnName = this._options.cdnName), e4.element) {
          case o.ElementType.HOST:
            this._cdnNodeHost = i4[1];
            break;
          case o.ElementType.TYPE:
            this._cdnNodeTypeString = i4[1], this._cdnNodeType = this._options.parseType(this._cdnNodeTypeString);
            break;
          case o.ElementType.HOST_AND_TYPE:
            this._cdnNodeHost = i4[1], this._cdnNodeTypeString = i4[2], this._cdnNodeType = this._options.parseType(this._cdnNodeTypeString);
            break;
          case o.ElementType.TYPE_AND_HOST:
            this._cdnNodeTypeString = i4[1], this._cdnNodeType = this._options.parseType(this._cdnNodeTypeString), this._cdnNodeHost = i4[2];
            break;
          case o.ElementType.NAME:
            this._cdnName = i4[1].toUpperCase();
        }
      } catch (s4) {
        a2.warn(r2, "CDN parsing for " + this._options.cdnName + " could not parse header value " + t4);
      }
    }, shouldExecute: function() {
      return true;
    } }, { Event: { DONE: "done" }, ElementType: { HOST: "host", TYPE: "type", HOST_AND_TYPE: "host+type", TYPE_AND_HOST: "type+host", NAME: "name" }, _cdnConfigs: {}, setBalancerHeaderName: function(e4, t4) {
      o._cdnConfigs.Balancer.parsers[0].headerName = e4, o._cdnConfigs.Balancer.parsers[1].headerName = t4;
    }, create: function(e4) {
      if (o._cdnConfigs[e4]) return new o(o._cdnConfigs[e4]);
      a2.warn(r2, "Tried to create an unexisting CdnParser named " + e4);
    }, add: function(e4, t4) {
      o._cdnConfigs[e4] = t4;
    } });
    o.add("Level3", i3(3713)), o.add("Cloudfront", i3(7286)), o.add("Akamai", i3(5298)), o.add("Highwinds", i3(2047)), o.add("Fastly", i3(563)), o.add("Telefonica", i3(5040)), o.add("Amazon", i3(2370)), o.add("Edgecast", i3(7660)), o.add("Balancer", i3(2580)), o.add("NosOtt", i3(4335)), e3.exports = o;
  }, 3948(e3, t3, i3) {
    var s3 = i3(4173), n2 = i3(9600), r2 = function() {
    };
    r2.prototype = { constructor: function() {
    } }, r2.extend = function(e4, t4) {
      var i4, r3 = this;
      return i4 = e4 && e4.hasOwnProperty("constructor") ? e4.constructor : function() {
        return r3.apply(this, arguments);
      }, s3(i4, r3, t4), i4.prototype = n2(r3.prototype), e4 && s3(i4.prototype, e4), i4.prototype.constructor = i4, i4.__super__ = r3.prototype, i4;
    }, e3.exports = r2;
  }, 4173(e3) {
    e3.exports = function(e4) {
      if (null == e4) throw new TypeError("Cannot convert undefined or null to object");
      for (var t3 = Object(e4), i3 = 1; i3 < arguments.length; i3++) {
        var s3 = arguments[i3];
        if (null != s3) for (var n2 in s3) s3.hasOwnProperty(n2) && (t3[n2] = s3[n2]);
      }
      return t3;
    };
  }, 4335(e3) {
    e3.exports = { cdnName: "NOSOTT", parsers: [{ element: "host", headerName: "X-NOS-Server", regex: /(.+)/ }, { element: "type", headerName: "X-Cache", regex: /(.*)/ }], parseType: function(e4) {
      switch (e4) {
        case "Hit":
          return 1;
        case "Miss":
          return 2;
        default:
          return 0;
      }
    } };
  }, 4387(e3, t3, i3) {
    const s3 = i3(1593).extend({ constructor: function(e4) {
      this._realResource = void 0, this._lastManifest = void 0, this._transportFormat = void 0, this.iterations = 3, this._headers = e4, this._parseLastChunk = false;
    }, setParseLastChunk: function(e4) {
      this._parseLastChunk = e4;
    }, done: function() {
      this.iterations = 3, this.emit(s3.Event.DONE);
    }, parse: function(e4, t4) {
    }, getResource: function() {
      return this._realResource;
    }, getTransportFormat: function() {
      return this._transportFormat;
    }, getLastManifest: function() {
      return this._lastManifest;
    }, shouldExecute: function(e4) {
      return true;
    } }, { Event: { DONE: "done" } });
    e3.exports = s3;
  }, 4392(e3, t3, i3) {
    const { default: s3 } = i3(7276);
    var n2 = i3(3782);
    const { default: r2 } = i3(7686), { default: a2 } = i3(3555), { AnalyticsTag: o, Method: c } = i3(2784), { default: l } = i3(1577), { default: d } = i3(61);
    var u = { _startPings: function() {
      if (!this.sendingPings) {
        var e4 = this.plugin.isMethodPostEnabled() ? c.POST : c.GET;
        const t4 = 1e3 * r2.getInstance().getFastDataService().getPingTime();
        this._currentPingTime = t4, r2.getInstance().pushPeriodicDataFromCallback(this.plugin.options.offline ? d.Consumer.PERSISTENT : d.Consumer.NQS, this.getVideoKey(), n2.Service.PING, t4, e4, this._sendPing.bind(this), this._onPingSuccess.bind(this), void 0, this.expirationManager), this.sendingPings = true;
      }
    }, _onPingSuccess: function() {
      this.lastEventTime = (/* @__PURE__ */ new Date()).getTime();
    }, _stopPings: function() {
      r2.getInstance().unregisterPeriodicPush(this.getVideoKey()), this.sendingPings = false;
    }, _sendPing: function() {
      if (!this.plugin.analyticsRequestHandler.shouldSendStats()) return;
      if (!this._adapter || !this.isInitiated && !this._adapter.flags.isStarted || this._adapter.flags.isStopped) return;
      if (this._expiredSession()) return;
      const e4 = (/* @__PURE__ */ new Date()).getTime(), t4 = this._currentPingTime || 1e3 * r2.getInstance().getFastDataService().getPingTime() || 5e3, i4 = this.timeSinceLastPing ? e4 - this.timeSinceLastPing : t4;
      this.timeSinceLastPing = e4;
      var l2 = { diffTime: i4, entities: this.requestBuilder.getChangedEntities([this, this.plugin], this.options) };
      if (this._adapter && (l2 = this._adapter.flags.isPaused ? this.requestBuilder.fetchParams(l2, ["pauseDuration"], false, [this, this.plugin], this.options) : this.requestBuilder.fetchParams(l2, ["bitrate", "throughput", "fps"], false, [this, this.plugin], this.options), this._adapter.flags.isJoined && (l2 = this.requestBuilder.fetchParams(l2, ["playhead"], false, [this, this.plugin], this.options)), this._adapter.flags.isBuffering && (l2 = this.requestBuilder.fetchParams(l2, ["bufferDuration"], false, [this, this.plugin], this.options)), this._adapter.flags.isSeeking && (l2 = this.requestBuilder.fetchParams(l2, ["seekDuration"], false, [this, this.plugin], this.options))), this._adsAdapter && !this.options["ad.ignore"] && (this._adsAdapter.flags.isStarted && (l2 = this.requestBuilder.fetchParams(l2, ["adPlayhead", "adViewedDuration", "adViewability"], false, [this, this.plugin], this.options), l2 = this._adsAdapter.flags.isPaused ? this.requestBuilder.fetchParams(l2, ["adPauseDuration"], false, [this, this.plugin], this.options) : this.requestBuilder.fetchParams(l2, ["adBitrate"], false, [this, this.plugin], this.options)), this._adsAdapter.flags.isBuffering && (l2 = this.requestBuilder.fetchParams(l2, ["adBufferDuration"], false, [this, this.plugin], this.options))), l2 = this.requestBuilder.buildParams(l2, n2.Service.PING, [this, this.plugin], this.options), this.controlPlayerExists() && this._adapter && !this._adapter.checkExistsPlayer()) return s3.debug(o, "Detected player no exists, and fire stop event"), void this._adapter.fireStop();
      var d2 = this.plugin.isMethodPostEnabled() ? c.POST : c.GET;
      const u2 = new a2(n2.Service.PING, l2, this.getVideoKey(), d2, void 0, void 0, void 0, this.expirationManager);
      let h = u2.getVideoKey(), p = u2.getService();
      const g = this.plugin.analyticsRequestHandler.onWillSendVideoRequestListeners;
      for (const s4 of g) s4(p, h, l2);
      return this.plugin.analyticsRequestHandler.prepareParams(u2), s3.verbose(o, n2.Service.PING), this.startDelayed && this._retryStart(), u2.getParams();
    } };
    e3.exports = u;
  }, 4607(e3) {
    e3.exports = function() {
      Function.prototype.bind = Function.prototype.bind || function(e4) {
        var t3 = Array.prototype.slice, i3 = this, s3 = t3.call(arguments, 1);
        function n2() {
          var n3 = i3.prototype && this instanceof i3;
          return i3.apply(!n3 && e4 || this, s3.concat(t3.call(arguments)));
        }
        return n2.prototype = i3.prototype, n2;
      }, Array.prototype.forEach = Array.prototype.forEach || function(e4, t3) {
        if ("function" != typeof e4) throw new TypeError(e4 + " is not a function!");
        for (var i3 = this.length, s3 = 0; s3 < i3; s3++) e4.call(t3, this[s3], s3, this);
      }, Math.trunc = Math.trunc || function(e4) {
        return isNaN(e4) ? NaN : e4 > 0 ? Math.floor(e4) : Math.ceil(e4);
      };
    };
  }, 4671(e3, t3, i3) {
    var s3 = i3(3948);
    const { default: n2 } = i3(7276), { AnalyticsTag: r2 } = i3(2784);
    var a2 = s3.extend({ exists: function(e4) {
      return a2.Dictionary.hasOwnProperty(e4);
    }, getNewName: function(e4) {
      var t4 = a2.Dictionary[e4];
      return n2.warn(r2, 'The option "' + e4 + '" is deprecated, use "' + t4 + '" instead'), t4;
    } }, { Dictionary: { httpSecure: "app.https", username: "user.name", anonymousUser: "user.anonymousId", obfuscateIp: "user.obfuscateIp", userType: "user.type", "content.title2": "content.program", "background.settings.iphone": "background.settings.iOS", "parse.hls": "parse.manifest", "parse.dash": "parse.manifest", "parse.locationHeader": "parse.manifest", "extraparam.1": "content.customDimension.1", "extraparam.2": "content.customDimension.2", "extraparam.3": "content.customDimension.3", "extraparam.4": "content.customDimension.4", "extraparam.5": "content.customDimension.5", "extraparam.6": "content.customDimension.6", "extraparam.7": "content.customDimension.7", "extraparam.8": "content.customDimension.8", "extraparam.9": "content.customDimension.9", "extraparam.10": "content.customDimension.10", "extraparam.11": "content.customDimension.11", "extraparam.12": "content.customDimension.12", "extraparam.13": "content.customDimension.13", "extraparam.14": "content.customDimension.14", "extraparam.15": "content.customDimension.15", "extraparam.16": "content.customDimension.16", "extraparam.17": "content.customDimension.17", "extraparam.18": "content.customDimension.18", "extraparam.19": "content.customDimension.19", "extraparam.20": "content.customDimension.20", "ad.extraparam.1": "ad.customDimension.1", "ad.extraparam.2": "ad.customDimension.2", "ad.extraparam.3": "ad.customDimension.3", "ad.extraparam.4": "ad.customDimension.4", "ad.extraparam.5": "ad.customDimension.5", "ad.extraparam.6": "ad.customDimension.6", "ad.extraparam.7": "ad.customDimension.7", "ad.extraparam.8": "ad.customDimension.8", "ad.extraparam.9": "ad.customDimension.9", "ad.extraparam.10": "ad.customDimension.10" } });
    e3.exports = a2;
  }, 4830(e3) {
    e3.exports = function(e4) {
      e4["device.id"] = void 0, e4["device.code"] = void 0, e4["device.model"] = void 0, e4["device.brand"] = void 0, e4["device.type"] = void 0, e4["device.name"] = void 0, e4["device.osName"] = void 0, e4["device.osVersion"] = void 0, e4["device.browserName"] = void 0, e4["device.browserVersion"] = void 0, e4["device.browserType"] = void 0, e4["device.browserEngine"] = void 0, e4["device.EDID"] = void 0, e4["device.isAnonymous"] = false;
    };
  }, 4954(e3, t3, i3) {
    var s3 = i3(3948), n2 = i3(7680), r2 = s3.extend({ constructor: function(e4, t4) {
      this.callback = e4, this.interval = t4 || 5e3, this.isRunning = false, this._timer = null, this.chrono = new n2();
    }, start: function() {
      this.isRunning || (this.isRunning = true, this._setTick());
    }, stop: function() {
      if (this.isRunning = false, this._timer) try {
        clearTimeout(this._timer), this._timer = null;
      } catch (e4) {
        "undefined" != typeof atv && (atv.clearTimeout(this._timer), this._timer = null);
      }
    }, _setTick: function() {
      if (this.isRunning) {
        this.chrono.start();
        try {
          this._timer = setTimeout(function() {
            this.callback(this.chrono.stop()), this._setTick();
          }.bind(this), this.interval);
        } catch (e4) {
          "undefined" != typeof atv && (this._timer = atv.setTimeout(function() {
            this.callback(this.chrono.stop()), this._setTick();
          }.bind(this), this.interval));
        }
      }
    } });
    e3.exports = r2;
  }, 5040(e3) {
    e3.exports = { cdnName: "TELEFO", parsers: [{ element: "host+type", headerName: "x-tcdn", regex: /Host:(.+)\sType:(.+)/ }], requestHeaders: { "x-tcdn": "host" }, parseType: function(e4) {
      if (e4) {
        if (-1 !== e4.indexOf("p") || -1 !== e4.indexOf("c")) return 1;
        if (-1 !== e4.indexOf("i") || -1 !== e4.indexOf("m")) return 2;
      }
      return 0;
    } };
  }, 5200(e3, t3, i3) {
    var s3 = i3(3948), n2 = i3(7680), r2 = s3.extend({ constructor: function() {
      this.reset();
    }, reset: function() {
      this.join = new n2(), this.seek = new n2(), this.pause = new n2(), this.buffer = new n2(), this.total = new n2(), this.adPlayTime = new n2(), this.viewedMax = [];
    } });
    e3.exports = r2;
  }, 5292(e3, t3, i3) {
    const { default: s3 } = i3(7276);
    var n2 = i3(2507), r2 = i3(9835), a2 = i3(7160), o = i3(7086), c = i3(6777);
    const { AnalyticsTag: l } = i3(2784), { default: d } = i3(7686), { default: u } = i3(61);
    var h = a2.extend({ constructor: function(e4, t4, i4, n3, a3, o2) {
      this._initBase(e4, t4, i4, a3);
      const c2 = "object" != typeof o2;
      let d2;
      const u2 = c2 ? JSON.parse(o2) : void 0;
      if (this._adapterName = c2 ? this.getAdapterName(u2) : this.getAdapterNameFromClass(o2), c2 && this.plugin && this.plugin.canOverwriteAdapters() && (d2 = this._getAdapterFromTemplates(this._adapterName), d2 && s3.notice(l, "Overwrite Adapter: " + this._adapterName)), c2 && !d2) if (o2) try {
        d2 = u2;
      } catch (h2) {
        s3.warn(l, "Problem parsing adapter json code (to object conversion)");
      }
      else d2 = this._getAdapterFromTemplates(this._adapterName);
      this.tag = this.player, c2 && d2 ? (this.evalAdapterJson(d2, false), this.registerListeners()) : !c2 && o2 && (this.loadAdapterClasses(o2, false), this.registerListeners()), this.plugin.options.enableExtraMetricCollection && this._npawVideo.fetchLocation(), s3.notice(l, "Adapter " + this.getVersion() + " with Lib " + r2 + " is ready.");
    }, getAdapterName: function(e4) {
      if (e4 && e4["adapter,getVersion"]) try {
        return window.Function(e4["adapter,getVersion"])();
      } catch (t4) {
        s3.debug(l, "Error getting adapter version from class:", t4);
      }
      return "undefined";
    }, getAdapterNameFromClass: function(e4) {
      if (e4 && e4.getVersion) try {
        return e4.getVersion();
      } catch (t4) {
        s3.debug(l, "Error getting adapter version from class:", t4);
      }
      return "undefined";
    }, updateAdapterTemplates: function(e4) {
      if (this.plugin.canOverwriteAdapters()) {
        var t4 = this._getAdapterFromTemplates(this._adapterName, e4);
        t4 && (this.evalAdapterJson(t4, true), this.registerListeners());
      }
    }, _getAdapterFromTemplates: function(e4, t4) {
      var i4 = null;
      t4 || (t4 = this.plugin.adapterTemplates);
      try {
        e4 && t4 && t4[e4.toLowerCase()] && (i4 = JSON.parse(t4[e4.toLowerCase()]));
      } catch (n3) {
        s3.warn(l, "Adapter " + e4 + " not found on repository");
      }
      return i4;
    }, evalAdapterJson: function(e4, t4) {
      t4 = t4 || false;
      var i4 = 0, n3 = 0, r3 = "";
      try {
        for (var a3 in e4) {
          var o2 = a3.split(","), d2 = o2.shift(), u2 = o2.shift();
          r3 = u2;
          var p = null;
          if (o2 && o2.length >= 1) {
            var g = o2;
            p = window.Function(g, e4[a3]);
          } else p = window.Function(e4[a3]);
          p && ("adapter" === d2.toLowerCase() ? (this[u2] = p, i4++) : d2.indexOf(".adapter") > 0 ? (d2 = d2.replace(".adapter", ""), this.getAdapterClasses()[d2] || (this.getAdapterClasses()[d2] = new h(this._key, this._npawVideo, this.getPlugin(), null, this.player, null, null, {})), this.getAdapterClasses()[d2][u2] = p, n3++) : (this.getAdapterClasses()[d2] || (this.getAdapterClasses()[d2] = {}, this.getAdapterClasses()[d2].constructor = function() {
          }, this.getAdapterClasses()[d2].plugin = this.plugin, this.getAdapterClasses()[d2].getNpawUtils = function() {
            return this.plugin.utils;
          }), this.getAdapterClasses()[d2][u2] = p, n3++));
        }
        this._loadedAdapterImplementation = true, this._adapterEvaluatedCode = e4;
        try {
          this.adapterHash = c("string" == typeof e4 ? e4.trim() : JSON.stringify(e4).trim());
        } catch (f) {
          this.adapterHash = "Undefined";
        }
        s3.notice(l, "[" + this.getAdapterKey() + "] Loaded adapter (" + this.getVersion() + ") (Hash " + this.adapterHash + ") implementation from JSON; From templates: " + t4 + "; Integrated adapter methods: " + i4 + ", external methods: " + n3);
      } catch (f) {
        s3.error(l, "Can't be evaluated adapter json correctly; From templates: " + t4 + ", Last method evaluated: " + r3);
      }
    }, loadAdapterClasses: function(e4, t4) {
      t4 = t4 || false;
      let i4 = 0, n3 = 0, r3 = "", a3 = Object.getPrototypeOf(e4);
      try {
        let d2 = "";
        const u2 = /* @__PURE__ */ new Map();
        for (; a3 !== Object.prototype; ) Object.getOwnPropertyNames(a3).forEach((e5) => {
          "function" != typeof a3[e5] || "constructor" === e5 || u2.has(e5) || u2.set(e5, a3[e5]);
        }), a3 = Object.getPrototypeOf(a3);
        if (u2.forEach((e5, t5) => {
          this[t5] = e5, d2 += e5.toString(), i4++;
        }), r3 = "Adapter Class", void 0 !== e4.adsAdapters) for (const t5 of Object.keys(e4.adsAdapters)) this.getAdapterClasses()[t5] = new h(this._key, this._npawVideo, this.getPlugin(), null, this.player, new e4.adsAdapters[t5]()), r3 = "Ads Adapter -> " + t5;
        if (void 0 !== e4.additionalContexts) {
          for (const t5 of Object.keys(e4.additionalContexts)) {
            this.getAdapterClasses()[t5] || (this.getAdapterClasses()[t5] = {}, this.getAdapterClasses()[t5].constructor = function() {
            }, this.getAdapterClasses()[t5].plugin = this.plugin, this.getAdapterClasses()[t5].getNpawUtils = function() {
              return this.plugin.utils;
            });
            const i5 = new e4.additionalContexts[t5](), s4 = Object.getPrototypeOf(i5), r4 = Object.getOwnPropertyNames(s4).filter((e5) => "function" == typeof i5[e5] && "constructor" !== e5);
            for (const e5 of r4) this.getAdapterClasses()[t5][e5] = i5[e5], n3++;
          }
          r3 = "Additional Contexts";
        }
        this._loadedAdapterImplementation = true;
        try {
          this.adapterHash = c(d2.trim());
        } catch (o2) {
          this.adapterHash = "Undefined";
        }
        s3.notice(l, "[" + this.getAdapterKey() + "] Loaded adapter (" + this.getVersion() + ") (Hash " + this.adapterHash + ") implementation from class; From templates: " + t4 + "; Integrated adapter methods: " + i4 + ", external methods: " + n3);
      } catch (o2) {
        s3.error(l, "Can't be evaluated adapter class correctly; From templates: " + t4 + ", Last method evaluated: " + r3);
      }
    }, getLastUsedCdn: function() {
      return d.getInstance().getCommonVariable(u.Products.BALANCER, u.BalancerVariables.LAST_USED_CDN) || void 0;
    }, fireStart: function(e4, t4) {
      if (this._npawVideo && this._npawVideo.controlPlayerExists() && !this.checkExistsPlayer()) return s3.warn(l, "Cannot fire start event because player not exists on the document"), null;
      if (this.plugin && this.plugin.backgroundDetector && this.plugin.backgroundDetector.canBlockStartCalls()) return null;
      if (!this.flags.isStarted) {
        this.flags.isStarted = true, this.chronos.total.start();
        const i4 = !this._npawVideo || this._npawVideo._joinTimeMeasureAfterAdBreakAvailable();
        this._isAds() || i4 || this.chronos.join.start(), t4 && ((e4 = e4 || {}).triggeredEvents = [t4]), this.adapterHash && ((e4 = e4 || {}).pluginHash = this.adapterHash), this.startReadyStateMonitor(), this.emit(o.Event.START, { params: e4 }), this.plugin._logSetAdapterEvent(this._adapterEvaluatedCode);
      }
    } });
    n2.assign(h.prototype, i3(9393)), n2.assign(h.prototype, i3(594)), e3.exports = h;
  }, 5298(e3) {
    e3.exports = { cdnName: "AKAMAI", parsers: [{ element: "type+host", headerName: "X-Cache", regex: /(.+)\sfrom.+AkamaiGHost\/(.+)\).+/ }, { element: "host", headerName: "akamai-mon-iucid-del", regex: /(.*)/ }, { element: "type", headerName: "akamai-cache-status", regex: /(.+)\sfrom\schild/ }], requestHeaders: { Pragma: "akamai-x-cache-on" }, parseType: function(e4) {
      var t3 = e4.toLowerCase();
      return -1 !== t3.indexOf("hit") ? 1 : -1 !== t3.indexOf("miss") ? 2 : 0;
    } };
  }, 5804(e3, t3, i3) {
    var s3 = i3(245), n2 = i3(3948), r2 = i3(6777);
    const { default: a2 } = i3(7686);
    var o = n2.extend({ constructor: function() {
      this.dataExtractor = new s3(), this.key = this.getPreviousKey();
    }, generateHashKey: function() {
      if (!this.key) {
        var e4 = this.dataExtractor.getAllData();
        this.key = this._hashFunction(e4), a2.getInstance().getCoreStorage().setLocal("npawDeviceUUID", this.key);
      }
    }, getKey: function() {
      return this.key || this.generateHashKey(), this.key;
    }, _hashFunction: function(e4) {
      var t4 = e4;
      return "string" != typeof e4 && (t4 = JSON.stringify(e4)), r2(t4);
    }, _reset: function() {
      this.key = void 0;
    }, getPreviousKey: function() {
      return a2.getInstance().getCoreStorage().getLocal("npawDeviceUUID");
    } });
    e3.exports = o;
  }, 5823(e3, t3, i3) {
    var s3 = i3(3782);
    i3(2477);
    const { default: n2 } = i3(7276);
    var r2 = i3(2507);
    i3(5292);
    const { AnalyticsTag: a2 } = i3(2784), { default: o } = i3(61), { default: c } = i3(7686);
    var l = { _startListener: function(e4) {
      !this.plugin.options.enableExtraMetricCollection || this.lastKnownLocation || this.isFetchingLocation || this.fetchLocation(), this.isInitiated ? 0 !== this.initChrono.startTime && (this._joinTimeMeasureAfterAdBreakAvailable() || (this._adapter.chronos.join.startTime = this.initChrono.startTime)) : (this._viewIndex || this.plugin.getNextViewIndex(this), this._startPings(), 0 === this.initChrono.startTime && this.initChrono.start());
      var t4 = e4.data.params || {}, i4 = this.getResource() && "boolean" == typeof this.getIsLive() && (this.getIsLive() || "number" == typeof this.getDuration() && this.getDuration() > 0) && this.getTitle(), r3 = c.getInstance().getCommonVariable(o.Products.BALANCER, o.BalancerVariables.DECISION_FINISHED);
      void 0 === r3 && (r3 = true);
      var l2 = this.getChronosEventParam() || {};
      if (l2 && Object.keys(l2).length > 0 && (t4.chronos = l2), this.plugin.resourceTransform && this.getResource()) try {
        if (this.plugin.resourceTransform.init(this.getResource()), this.plugin.resourceTransform.isBlocking()) {
          var d = this.plugin.resourceTransform.getWaitParams();
          if (this.options.waitForMetadata = true, d && d.length > 0) {
            for (var u = this.options.pendingMetadata || [], h = 0; h < d.length; h++) -1 === u.indexOf(d[h]) && u.push(d[h]);
            this.options.pendingMetadata = u;
          } else this.options.pendingMetadata = [];
        }
      } catch (p) {
        n2.debug(a2, "Error processing pending metadata:", p);
      }
      (i4 = !this.options.forceInit && i4 && this._isExtraMetadataReady() && r3 && this._isRequiredMetadataReady()) && !this.isInitiated ? (this._send(s3.WillSendEvent.WILL_SEND_START, s3.Service.START, t4, void 0, void 0, () => {
      }), this._adSavedError(), this._adSavedManifest(), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.START + ", title/res: " + (t4.title || t4.mediaResource) + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : "")), this.isStarted = true) : this.isInitiated || (this.isInitiated = true, this._adapter.chronos.join.start(), this._send(s3.WillSendEvent.WILL_SEND_INIT, s3.Service.INIT, t4, void 0, void 0, () => {
      }), this._adSavedError(), this._adSavedManifest(), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.INIT + ", title/res: " + (t4.title || t4.mediaResource) + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : ""))), this.options.enableExtraMetricCollection && this.shouldStartRenditionTimer();
    }, _retryStart: function(e4) {
      var t4 = c.getInstance().getCommonVariable(o.Products.BALANCER, o.BalancerVariables.DECISION_FINISHED);
      void 0 === t4 && (t4 = true), this._isExtraMetadataReady() && t4 && this._isRequiredMetadataReady() && (this._send(s3.WillSendEvent.WILL_SEND_START, s3.Service.START, { triggeredEvents: ["retryStart"] }), this.startDelayed = false);
    }, _joinListener: function(e4) {
      var t4 = {};
      if (r2.assign(t4, e4.data.params || {}), this._adsAdapter && this._adsAdapter.flags.isStarted) this._adapter.monitor && this._adapter.monitor.stop(), this._adapter.flags.isJoined = false, this._adapter.chronos.join.stopTime = 0;
      else {
        if (this._adapter) {
          if (this._adsAdapter && this._adsAdapter.chronos.adPlayTime) {
            const e6 = this._adsAdapter.chronos.adPlayTime.getDeltaTime(false);
            e6 > 0 && (this._adapter.chronos.join.offset -= e6, n2.debug(a2, "[" + this.getViewCode() + "] Subtracting ad play time from content join: " + e6 + "ms"));
          }
          const e5 = this._joinTimeMeasureAfterAdBreakAvailable() ? 0 : this._totalPrerollsTime || 0;
          this._adapter.chronos.join.startTime = Math.min(this._adapter.chronos.join.startTime + e5, (/* @__PURE__ */ new Date()).getTime()), this._totalPrerollsTime = 0, this._initialPrerollTime = 0;
        }
        if (this.isInitiated && !this.isStarted) {
          var i4 = c.getInstance().getCommonVariable(o.Products.BALANCER, o.BalancerVariables.DECISION_FINISHED);
          if (void 0 === i4 && (i4 = true), this._isExtraMetadataReady() && i4 && this._isRequiredMetadataReady()) {
            var l2 = this.getChronosEventParam() || {};
            l2 && Object.keys(l2).length > 0 && (t4.chronos = l2), this._send(s3.WillSendEvent.WILL_SEND_START, s3.Service.START, t4, void 0, void 0, () => {
            });
          } else this.startDelayed = true;
          this._adSavedError(), this._adSavedManifest(), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.START + ", title/res: " + (t4.title || t4.mediaResource) + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : "")), this.isStarted = true;
        }
        t4 = e4.data.params || {}, this._adsAdapter && this.isBreakStarted && this._adsAdapter.fireAdBreakStop(), this._send(s3.WillSendEvent.WILL_SEND_JOIN, s3.Service.JOIN, t4, void 0, void 0, () => {
        }), this.resetChronos(), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.JOIN + ", duration: " + t4.joinDuration + "ms" + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : ""));
      }
    }, _advancedDataListener: function(e4) {
      var t4 = e4.data.params || {};
      this._send(s3.WillSendEvent.WILL_SEND_DATA_OBJECT, s3.Service.DATA_OBJECT, t4), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.DATA_OBJECT + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : ""));
    }, _pauseListener: function(e4) {
      this._adapter && (this._adapter.flags.isBuffering || this._adapter.flags.isSeeking || this._adsAdapter && this._adsAdapter.flags.isStarted) && this._adapter.chronos.pause.reset();
      var t4 = e4.data.params || {};
      this._send(s3.WillSendEvent.WILL_SEND_PAUSE, s3.Service.PAUSE, t4), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.PAUSE + " at " + t4.playhead + "s" + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : ""));
    }, _resumeListener: function(e4) {
      this._adsAdapter && this.isBreakStarted && !this._adsAdapter.flags.isStarted && this._adsAdapter.fireAdBreakStop();
      var t4 = e4.data.params || {};
      this._send(s3.WillSendEvent.WILL_SEND_RESUME, s3.Service.RESUME, t4), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.RESUME + ", duration: " + t4.pauseDuration + "ms" + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : "")), this._adapter.chronos.pause.reset();
    }, _seekBufferBeginListener: function(e4) {
      this._adapter && this._adapter.flags.isPaused && this._adapter.chronos.pause.pause(), e4.type && e4.type.includes("buffer") ? n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + e4.type + ", eventsTriggered: " + this._adapter.fireEventsStruct.buffer) : n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + e4.type + ", eventsTriggered: " + this._adapter.fireEventsStruct.seek);
    }, _seekEndListener: function(e4) {
      var t4 = e4.data.params || {};
      this._send(s3.WillSendEvent.WILL_SEND_SEEK, s3.Service.SEEK, t4), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.SEEK + " to " + t4.playhead + " in " + t4.seekDuration + "ms" + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : ""));
    }, _bufferEndListener: function(e4) {
      var t4 = e4.data.params || {};
      (t4 = this.requestBuilder.fetchParams(t4, ["throughput"], false, [this, this.plugin], this.options)).entities = this.requestBuilder.getChangedEntities([this, this.plugin], this.options), this._send(s3.WillSendEvent.WILL_SEND_BUFFER, s3.Service.BUFFER, t4), n2.notice(a2, "[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") " + s3.Service.BUFFER + " to " + t4.playhead + " in " + t4.bufferDuration + "ms" + (t4.triggeredEvents ? ", eventsTriggered: " + t4.triggeredEvents : ""));
    }, _errorListener: function(e4) {
      this._blockError(e4.data.params) || (this.fireError(e4.data.params || {}), this._adSavedError(), this._adSavedManifest());
    }, _blockError: function(e4) {
      var t4 = Date.now(), i4 = this.getResource();
      return this._lastErrorParams && this._lastErrorParams.errorCode === e4.errorCode && this._lastErrorParams.msg === e4.msg && this._lastErrorResource === i4 && this._lastErrorTime + 5e3 > t4 ? (this._lastErrorTime = t4, true) : (this._lastErrorTime = t4, this._lastErrorParams = e4, this._lastErrorResource = i4, false);
    }, _stopListener: function(e4) {
      try {
        this.resetChronos(this._viewIndex || 0);
      } catch (t4) {
        n2.debug(a2, "Error resetting chronos in stop listener:", t4);
      }
      this.fireStop(e4.data.params || {});
    }, _isStopReady: function(e4) {
      let t4 = false;
      if (!this.requestBuilder.lastSent.live && this._adsAdapter && this._adapter && (!this._adapter.getPlayhead() || this._adapter.getPlayhead() >= this.requestBuilder.lastSent.mediaDuration - 1)) {
        let e5 = 0;
        const i4 = this.options["ad.expectedPattern"];
        if (i4 && i4.post && i4.post[0]) e5 = i4.post[0];
        else if (this.requestBuilder.lastSent.breaksTime) {
          if (this.requestBuilder.lastSent.position === s3.AdPosition.Postroll && (e5 = this.requestBuilder.lastSent.givenAds), !e5 && this.requestBuilder.lastSent.breaksTime) {
            const t5 = this.requestBuilder.lastSent.breaksTime;
            t5.length > 0 && this.requestBuilder.lastSent.mediaDuration && Math.round(t5[t5.length - 1]) + 1 >= this.requestBuilder.lastSent.mediaDuration && (e5 = 1);
          }
        } else t4 = true;
        e5 <= this.playedPostrolls && (t4 = true);
      } else t4 = true;
      return t4;
    }, _videoEventListener: function(e4) {
      this._send(s3.WillSendEvent.WILL_SEND_VIDEO_EVENT, s3.Service.VIDEO_EVENT, e4.data.params);
    }, _videoEventEndListener: function(e4) {
      this._send(s3.WillSendEvent.WILL_SEND_VIDEO_EVENT_END, s3.Service.VIDEO_EVENT_END, e4.data.params);
    }, _isExtraMetadataReady: function(e4) {
      if (!this.options.waitForMetadata || this.options.pendingMetadata.length < 1) return true;
      try {
        if (this._adapter.chronos.join.startTime > 0 && (/* @__PURE__ */ new Date()).getTime() - this._adapter.chronos.join.startTime >= ("number" == typeof this.options["waitForMetadata.timeout.milliseconds"] ? this.options["waitForMetadata.timeout.milliseconds"] : s3.Metadata.REQUIRED_METADATA_TIMEOUT)) return true;
        const e5 = this.requestBuilder.getGetters();
        return this.options.pendingMetadata.map(function(t4) {
          if (e5.hasOwnProperty(t4)) {
            if (this[e5[t4]]) return !!this[e5[t4]]();
            if (this.plugin[e5[t4]]) return !!this.plugin[e5[t4]]();
          }
        }.bind(this)).indexOf(false) < 0;
      } catch (t4) {
        n2.warn("[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") Error processing isExtraMetadataReady method.");
      }
      return true;
    }, _isRequiredMetadataReady: function() {
      if ((/* @__PURE__ */ new Date()).getTime() - this._adapter.chronos.join.startTime < ("number" == typeof this.options["waitForMetadata.timeout.milliseconds"] ? this.options["waitForMetadata.timeout.milliseconds"] : s3.Metadata.REQUIRED_METADATA_TIMEOUT)) {
        try {
          const e4 = this.requestBuilder.getGetters();
          return this.requestBuilder.getRequiredMetadataParams().every(function(t4) {
            if (e4.hasOwnProperty(t4)) {
              if ("function" == typeof this[e4[t4]]) {
                const i4 = this[e4[t4]]();
                if (null != i4 && !Number.isNaN(i4)) return true;
              } else if (this.plugin && "function" == typeof this.plugin[e4[t4]]) {
                const i4 = this.plugin[e4[t4]]();
                if (null != i4 && !Number.isNaN(i4)) return true;
              }
            }
            return false;
          }.bind(this));
        } catch (e4) {
          n2.warn("[" + this.getViewCode() + "] (Video Space " + this.getVideoKey() + ") Error processing _isRequiredMetadataReady method.");
        }
        return false;
      }
      return true;
    } };
    e3.exports = l;
  }, 5901(e3, t3, i3) {
    var s3 = i3(5292), n2 = i3(1516), r2 = { registerAdsAdapter: function(e4, t4, i4, r3) {
      if (t4) if (r3 = r3 || "default", this.videos.existsVideo(r3)) this.videos.getVideo(r3).mergeOptions(i4), this.setAdsAdapter(new s3(r3, this.videos.getVideo(r3), this, this.adapterTemplates, e4, t4), r3);
      else {
        var a2 = new n2(r3, this, this.options, null, null);
        a2.mergeOptions(i4), this.videos.setVideo(a2);
        var o = new s3(r3, a2, this, this.adapterTemplates, e4, t4);
        this.setAdsAdapter(o, r3);
      }
      else Log.error(AnalyticsTag, "Register Ads Adapter needs an adapter to initialize");
    }, updateAdsAdapter: function(e4, t4) {
      t4 = t4 || "default", e4 && (videoObj = this.videos.getVideo(t4), videoObj && videoObj.getAdapter() && (adsAdapter = videoObj.getAdapter().getAdapterClass(e4), adsAdapter && videoObj.setAdsAdapter(adsAdapter, this, true)));
    }, getAdsAdapter: function(e4) {
      e4 = e4 || "default";
      const t4 = this.videos.getVideo(e4);
      return void 0 !== t4 ? t4.getAdsAdapter() : void 0;
    }, setAdsAdapter: function(e4, t4) {
      t4 = t4 || "default", this.videos.getVideo(t4).setAdsAdapter(e4, this);
    }, removeAdsAdapter: function(e4) {
      e4 = e4 || "default", this.videos.existsVideo(e4) && this.videos.getVideo(e4).removeAdsAdapter();
    } };
    e3.exports = r2;
  }, 6014(e3, t3, i3) {
    var s3 = n2, n2 = { noConflict: function() {
      return n2 = s3, this;
    } };
    n2.VERSION = i3(9835), n2.polyfills = i3(4607), n2.polyfills(), n2.Object = i3(3948), n2.Emitter = i3(1593);
    const { default: r2 } = i3(7276);
    n2.Log = r2, n2.Log.loadLevelFromUrl(), n2.Util = i3(2507), n2.HybridNetwork = i3(2995), n2.Chrono = i3(7680), n2.Timer = i3(4954), n2.Constants = i3(3782), n2.Transform = i3(2503), n2.ResourceTransform = i3(1151), n2.CdnParser = i3(3908), n2.HlsParser = i3(3168), n2.DashParser = i3(3831), n2.LocationheaderParser = i3(1657), n2.Options = i3(7061), n2.Plugin = i3(1527), n2.Storage = i3(470), n2.RequestBuilder = i3(2071), n2.PlayheadMonitor = i3(3381), n2.Adapter = i3(5292), n2.adapters = {}, n2.BackgroundDetector = i3(9773), n2.DeviceDetector = i3(2635), n2.UUIDGenerator = i3(5804), n2.registerAdapter = function(e4, t4) {
      this.adapters[e4] = t4;
    }.bind(n2), n2.unregisterAdapter = function(e4) {
      this.adapters[e4] = null;
    }.bind(n2), e3.exports = n2;
  }, 6075(e3, t3, i3) {
    i3.r(t3), i3.d(t3, { default: () => c });
    var s3 = i3(108), n2 = i3(7686), r2 = i3(3555), a2 = i3(2784), o = i3(61);
    class c {
      constructor(e4) {
        this.readyToSend = false, this.servicesToWait = [s3.A.Service.INIT, s3.A.Service.START], this.onWillSendVideoRequestListeners = [], this.pluginRef = e4, this._requests = [], this._waitingForToken = [], this._waitingForMetadata = [];
      }
      shouldSendStats() {
        return this.readyToSend;
      }
      sendRequest(e4) {
        if ("" === n2.default.getInstance().getFastDataSessionToken()) return void this._waitingForToken.push(e4);
        this._waitingForToken.forEach((e5) => this.prepareParams(e5)), this._requests.push(...this._waitingForToken), this._waitingForToken = [];
        let t4 = e4.getVideoKey(), i4 = e4.getParams(), s4 = e4.getService();
        for (const n3 of this.onWillSendVideoRequestListeners) n3(s4, t4, i4);
        this.prepareParams(e4), this._requests.push(e4), this._processRequests();
      }
      prepareParams(e4) {
        const t4 = e4.getService();
        t4 !== s3.A.Service.START && t4 !== s3.A.Service.PING || (e4.setParam("pingTime", e4.getParam("pingTime") || n2.default.getInstance().getFastDataService().getPingTime()), n2.default.getInstance().getCommonVariable("appAnalytics", "isEnabled") && e4.setParam("sessionParent", e4.getParam("sessionParent") || n2.default.getInstance().getFastDataSessionToken()));
        const i4 = e4.getVideoKey();
        this.pluginRef.videos.existsVideo(i4) && e4.setParam("code", e4.getParam("code") || this.pluginRef.videos.getVideo(i4).getViewCode()), t4 !== s3.A.Service.INIT && t4 !== s3.A.Service.START && t4 !== s3.A.Service.ERROR || n2.default.getInstance().getCommonVariable("appAnalytics", "isEnabled") && (e4.setParam("parentId", e4.getParam("sessionRoot")), e4.setParam("navContext", e4.getParam("navContext") || n2.default.getInstance().getCommonVariable("appAnalytics", "context")));
      }
      buildRequest(e4, t4, i4, s4, n3, o2, c2) {
        i4 = null != i4 ? i4 : a2.Method.GET;
        const l = new r2.default(e4, t4, "", i4, s4, n3, o2, c2);
        return l.setMethod(i4), l;
      }
      _processRequests() {
        const e4 = this._requests;
        this._requests = [], e4.forEach((e5) => {
          if (-1 !== this.servicesToWait.indexOf(e5.getService()) && (this.readyToSend = true), this.readyToSend) {
            for (; this._waitingForMetadata.length; ) {
              const e6 = this._waitingForMetadata.shift();
              n2.default.getInstance().pushData(n2.default.getInstance().getOptions().offline ? o.default.Consumer.PERSISTENT : o.default.Consumer.NQS, e6.getService(), e6.getMethod(), e6.getParams(), e6.getOnSuccess(), e6.getOnFail());
            }
            const t4 = e5.getExpirationManager();
            t4 && t4.onRequestSent(), n2.default.getInstance().pushData(n2.default.getInstance().getOptions().offline ? o.default.Consumer.PERSISTENT : o.default.Consumer.NQS, e5.getService(), e5.getMethod(), e5.getParams(), e5.getOnSuccess(), e5.getOnFail());
          } else this._waitingForMetadata.push(e5);
        });
      }
    }
  }, 6083(e3) {
    e3.exports = { setChronoDuration: function(e4, t3, i3) {
      i3 = i3 || "default", this.videos.existsVideo(i3) || this._createVideoSpace(i3, {}), this.videos.existsVideo(i3) && this.videos.getVideo(i3).setChronoDuration(e4, t3);
    }, startChrono: function(e4, t3) {
      t3 = t3 || "default", this.videos.existsVideo(t3) || this._createVideoSpace(t3, {}), this.videos.existsVideo(t3) && this.videos.getVideo(t3).startChrono(e4);
    }, stopChrono: function(e4, t3) {
      t3 = t3 || "default", this.videos.existsVideo(t3) || this._createVideoSpace(t3, {}), this.videos.existsVideo(t3) && this.videos.getVideo(t3).stopChrono(e4);
    }, fireInit: function(e4, t3, i3) {
      i3 = i3 || "default", this.videos.getVideo(i3).fireInit(e4, t3);
    }, fireError: function(e4, t3, i3, s3, n2, r2) {
      r2 = r2 || "default", this.videos.getVideo(r2).fireError(e4, t3, i3, s3, n2);
    }, fireFatalError: function(e4, t3, i3, s3, n2, r2) {
      r2 = r2 || "default", this.videos.getVideo(r2).fireFatalError(e4, t3, i3, s3, n2);
    }, fireStop: function(e4, t3, i3) {
      i3 = i3 || "default", this.videos.getVideo(i3).fireStop(e4, t3);
    }, fireOfflineEvents: function(e4, t3) {
      t3 = t3 || "default", this.videos.getVideo(t3).fireOfflineEvents(e4);
    } };
  }, 6424(e3, t3, i3) {
    var s3 = i3(3948).extend({ constructor: function(e4, t4) {
      this.plugin = e4, this.video = t4, this.listenerReference = this._changeListener.bind(this), this.loadReference = this._loadListener.bind(this), this.isEnabled = false, this.pageHeight = 0, this.maxHeight = 0, this.startDetection();
    }, startDetection: function() {
      this.isEnabled || "undefined" == typeof window || "function" != typeof window.addEventListener || (window.addEventListener("scroll", this.listenerReference), window.addEventListener("resize", this.listenerReference), window.addEventListener("load", this.loadReference), this.isEnabled = true);
    }, stopDetection: function() {
      this.isEnabled && "undefined" != typeof window && "function" == typeof window.removeEventListener && (window.removeEventListener("scroll", this.listenerReference), window.removeEventListener("resize", this.listenerReference), window.removeEventListener("load", this.loadReference), this.isEnabled = false);
    }, getScrollDepth: function() {
      var e4 = null;
      return this.maxHeight && this.pageHeight && (e4 = Math.min(Math.trunc(this.maxHeight / this.pageHeight * 100), 100)), e4;
    }, _loadListener: function() {
      if ("undefined" != typeof document) {
        var e4 = document.documentElement;
        e4 && (this.pageHeight = Math.round(e4.scrollHeight, e4.clientHeight, e4.offsetHeight), this.maxHeight = window.innerHeight, this._updateCompletionRate());
      }
    }, _changeListener: function() {
      if (this.pageHeight) {
        var e4 = this.maxHeight;
        this.maxHeight = Math.max(this.maxHeight, window.pageYOffset + window.innerHeight), e4 !== this.maxHeight && this._updateCompletionRate();
      }
      var t4 = this.video.getAdsAdapter();
      t4 && t4.flags.isStarted && (t4.getIsVisible() ? t4.startChronoView() : t4.stopChronoView());
    }, _updateCompletionRate: function() {
      setTimeout(function() {
        this.plugin.storage.setSession("pageScrollDepth", this.getScrollDepth());
      }.bind(this), 3e3);
    } });
    e3.exports = s3;
  }, 6598(e3, t3, i3) {
    var s3 = i3(525).freeze;
    t3.XML_ENTITIES = s3({ amp: "&", apos: "'", gt: ">", lt: "<", quot: '"' }), t3.HTML_ENTITIES = s3({ Aacute: "\xC1", aacute: "\xE1", Abreve: "\u0102", abreve: "\u0103", ac: "\u223E", acd: "\u223F", acE: "\u223E\u0333", Acirc: "\xC2", acirc: "\xE2", acute: "\xB4", Acy: "\u0410", acy: "\u0430", AElig: "\xC6", aelig: "\xE6", af: "\u2061", Afr: "\u{1D504}", afr: "\u{1D51E}", Agrave: "\xC0", agrave: "\xE0", alefsym: "\u2135", aleph: "\u2135", Alpha: "\u0391", alpha: "\u03B1", Amacr: "\u0100", amacr: "\u0101", amalg: "\u2A3F", AMP: "&", amp: "&", And: "\u2A53", and: "\u2227", andand: "\u2A55", andd: "\u2A5C", andslope: "\u2A58", andv: "\u2A5A", ang: "\u2220", ange: "\u29A4", angle: "\u2220", angmsd: "\u2221", angmsdaa: "\u29A8", angmsdab: "\u29A9", angmsdac: "\u29AA", angmsdad: "\u29AB", angmsdae: "\u29AC", angmsdaf: "\u29AD", angmsdag: "\u29AE", angmsdah: "\u29AF", angrt: "\u221F", angrtvb: "\u22BE", angrtvbd: "\u299D", angsph: "\u2222", angst: "\xC5", angzarr: "\u237C", Aogon: "\u0104", aogon: "\u0105", Aopf: "\u{1D538}", aopf: "\u{1D552}", ap: "\u2248", apacir: "\u2A6F", apE: "\u2A70", ape: "\u224A", apid: "\u224B", apos: "'", ApplyFunction: "\u2061", approx: "\u2248", approxeq: "\u224A", Aring: "\xC5", aring: "\xE5", Ascr: "\u{1D49C}", ascr: "\u{1D4B6}", Assign: "\u2254", ast: "*", asymp: "\u2248", asympeq: "\u224D", Atilde: "\xC3", atilde: "\xE3", Auml: "\xC4", auml: "\xE4", awconint: "\u2233", awint: "\u2A11", backcong: "\u224C", backepsilon: "\u03F6", backprime: "\u2035", backsim: "\u223D", backsimeq: "\u22CD", Backslash: "\u2216", Barv: "\u2AE7", barvee: "\u22BD", Barwed: "\u2306", barwed: "\u2305", barwedge: "\u2305", bbrk: "\u23B5", bbrktbrk: "\u23B6", bcong: "\u224C", Bcy: "\u0411", bcy: "\u0431", bdquo: "\u201E", becaus: "\u2235", Because: "\u2235", because: "\u2235", bemptyv: "\u29B0", bepsi: "\u03F6", bernou: "\u212C", Bernoullis: "\u212C", Beta: "\u0392", beta: "\u03B2", beth: "\u2136", between: "\u226C", Bfr: "\u{1D505}", bfr: "\u{1D51F}", bigcap: "\u22C2", bigcirc: "\u25EF", bigcup: "\u22C3", bigodot: "\u2A00", bigoplus: "\u2A01", bigotimes: "\u2A02", bigsqcup: "\u2A06", bigstar: "\u2605", bigtriangledown: "\u25BD", bigtriangleup: "\u25B3", biguplus: "\u2A04", bigvee: "\u22C1", bigwedge: "\u22C0", bkarow: "\u290D", blacklozenge: "\u29EB", blacksquare: "\u25AA", blacktriangle: "\u25B4", blacktriangledown: "\u25BE", blacktriangleleft: "\u25C2", blacktriangleright: "\u25B8", blank: "\u2423", blk12: "\u2592", blk14: "\u2591", blk34: "\u2593", block: "\u2588", bne: "=\u20E5", bnequiv: "\u2261\u20E5", bNot: "\u2AED", bnot: "\u2310", Bopf: "\u{1D539}", bopf: "\u{1D553}", bot: "\u22A5", bottom: "\u22A5", bowtie: "\u22C8", boxbox: "\u29C9", boxDL: "\u2557", boxDl: "\u2556", boxdL: "\u2555", boxdl: "\u2510", boxDR: "\u2554", boxDr: "\u2553", boxdR: "\u2552", boxdr: "\u250C", boxH: "\u2550", boxh: "\u2500", boxHD: "\u2566", boxHd: "\u2564", boxhD: "\u2565", boxhd: "\u252C", boxHU: "\u2569", boxHu: "\u2567", boxhU: "\u2568", boxhu: "\u2534", boxminus: "\u229F", boxplus: "\u229E", boxtimes: "\u22A0", boxUL: "\u255D", boxUl: "\u255C", boxuL: "\u255B", boxul: "\u2518", boxUR: "\u255A", boxUr: "\u2559", boxuR: "\u2558", boxur: "\u2514", boxV: "\u2551", boxv: "\u2502", boxVH: "\u256C", boxVh: "\u256B", boxvH: "\u256A", boxvh: "\u253C", boxVL: "\u2563", boxVl: "\u2562", boxvL: "\u2561", boxvl: "\u2524", boxVR: "\u2560", boxVr: "\u255F", boxvR: "\u255E", boxvr: "\u251C", bprime: "\u2035", Breve: "\u02D8", breve: "\u02D8", brvbar: "\xA6", Bscr: "\u212C", bscr: "\u{1D4B7}", bsemi: "\u204F", bsim: "\u223D", bsime: "\u22CD", bsol: "\\", bsolb: "\u29C5", bsolhsub: "\u27C8", bull: "\u2022", bullet: "\u2022", bump: "\u224E", bumpE: "\u2AAE", bumpe: "\u224F", Bumpeq: "\u224E", bumpeq: "\u224F", Cacute: "\u0106", cacute: "\u0107", Cap: "\u22D2", cap: "\u2229", capand: "\u2A44", capbrcup: "\u2A49", capcap: "\u2A4B", capcup: "\u2A47", capdot: "\u2A40", CapitalDifferentialD: "\u2145", caps: "\u2229\uFE00", caret: "\u2041", caron: "\u02C7", Cayleys: "\u212D", ccaps: "\u2A4D", Ccaron: "\u010C", ccaron: "\u010D", Ccedil: "\xC7", ccedil: "\xE7", Ccirc: "\u0108", ccirc: "\u0109", Cconint: "\u2230", ccups: "\u2A4C", ccupssm: "\u2A50", Cdot: "\u010A", cdot: "\u010B", cedil: "\xB8", Cedilla: "\xB8", cemptyv: "\u29B2", cent: "\xA2", CenterDot: "\xB7", centerdot: "\xB7", Cfr: "\u212D", cfr: "\u{1D520}", CHcy: "\u0427", chcy: "\u0447", check: "\u2713", checkmark: "\u2713", Chi: "\u03A7", chi: "\u03C7", cir: "\u25CB", circ: "\u02C6", circeq: "\u2257", circlearrowleft: "\u21BA", circlearrowright: "\u21BB", circledast: "\u229B", circledcirc: "\u229A", circleddash: "\u229D", CircleDot: "\u2299", circledR: "\xAE", circledS: "\u24C8", CircleMinus: "\u2296", CirclePlus: "\u2295", CircleTimes: "\u2297", cirE: "\u29C3", cire: "\u2257", cirfnint: "\u2A10", cirmid: "\u2AEF", cirscir: "\u29C2", ClockwiseContourIntegral: "\u2232", CloseCurlyDoubleQuote: "\u201D", CloseCurlyQuote: "\u2019", clubs: "\u2663", clubsuit: "\u2663", Colon: "\u2237", colon: ":", Colone: "\u2A74", colone: "\u2254", coloneq: "\u2254", comma: ",", commat: "@", comp: "\u2201", compfn: "\u2218", complement: "\u2201", complexes: "\u2102", cong: "\u2245", congdot: "\u2A6D", Congruent: "\u2261", Conint: "\u222F", conint: "\u222E", ContourIntegral: "\u222E", Copf: "\u2102", copf: "\u{1D554}", coprod: "\u2210", Coproduct: "\u2210", COPY: "\xA9", copy: "\xA9", copysr: "\u2117", CounterClockwiseContourIntegral: "\u2233", crarr: "\u21B5", Cross: "\u2A2F", cross: "\u2717", Cscr: "\u{1D49E}", cscr: "\u{1D4B8}", csub: "\u2ACF", csube: "\u2AD1", csup: "\u2AD0", csupe: "\u2AD2", ctdot: "\u22EF", cudarrl: "\u2938", cudarrr: "\u2935", cuepr: "\u22DE", cuesc: "\u22DF", cularr: "\u21B6", cularrp: "\u293D", Cup: "\u22D3", cup: "\u222A", cupbrcap: "\u2A48", CupCap: "\u224D", cupcap: "\u2A46", cupcup: "\u2A4A", cupdot: "\u228D", cupor: "\u2A45", cups: "\u222A\uFE00", curarr: "\u21B7", curarrm: "\u293C", curlyeqprec: "\u22DE", curlyeqsucc: "\u22DF", curlyvee: "\u22CE", curlywedge: "\u22CF", curren: "\xA4", curvearrowleft: "\u21B6", curvearrowright: "\u21B7", cuvee: "\u22CE", cuwed: "\u22CF", cwconint: "\u2232", cwint: "\u2231", cylcty: "\u232D", Dagger: "\u2021", dagger: "\u2020", daleth: "\u2138", Darr: "\u21A1", dArr: "\u21D3", darr: "\u2193", dash: "\u2010", Dashv: "\u2AE4", dashv: "\u22A3", dbkarow: "\u290F", dblac: "\u02DD", Dcaron: "\u010E", dcaron: "\u010F", Dcy: "\u0414", dcy: "\u0434", DD: "\u2145", dd: "\u2146", ddagger: "\u2021", ddarr: "\u21CA", DDotrahd: "\u2911", ddotseq: "\u2A77", deg: "\xB0", Del: "\u2207", Delta: "\u0394", delta: "\u03B4", demptyv: "\u29B1", dfisht: "\u297F", Dfr: "\u{1D507}", dfr: "\u{1D521}", dHar: "\u2965", dharl: "\u21C3", dharr: "\u21C2", DiacriticalAcute: "\xB4", DiacriticalDot: "\u02D9", DiacriticalDoubleAcute: "\u02DD", DiacriticalGrave: "`", DiacriticalTilde: "\u02DC", diam: "\u22C4", Diamond: "\u22C4", diamond: "\u22C4", diamondsuit: "\u2666", diams: "\u2666", die: "\xA8", DifferentialD: "\u2146", digamma: "\u03DD", disin: "\u22F2", div: "\xF7", divide: "\xF7", divideontimes: "\u22C7", divonx: "\u22C7", DJcy: "\u0402", djcy: "\u0452", dlcorn: "\u231E", dlcrop: "\u230D", dollar: "$", Dopf: "\u{1D53B}", dopf: "\u{1D555}", Dot: "\xA8", dot: "\u02D9", DotDot: "\u20DC", doteq: "\u2250", doteqdot: "\u2251", DotEqual: "\u2250", dotminus: "\u2238", dotplus: "\u2214", dotsquare: "\u22A1", doublebarwedge: "\u2306", DoubleContourIntegral: "\u222F", DoubleDot: "\xA8", DoubleDownArrow: "\u21D3", DoubleLeftArrow: "\u21D0", DoubleLeftRightArrow: "\u21D4", DoubleLeftTee: "\u2AE4", DoubleLongLeftArrow: "\u27F8", DoubleLongLeftRightArrow: "\u27FA", DoubleLongRightArrow: "\u27F9", DoubleRightArrow: "\u21D2", DoubleRightTee: "\u22A8", DoubleUpArrow: "\u21D1", DoubleUpDownArrow: "\u21D5", DoubleVerticalBar: "\u2225", DownArrow: "\u2193", Downarrow: "\u21D3", downarrow: "\u2193", DownArrowBar: "\u2913", DownArrowUpArrow: "\u21F5", DownBreve: "\u0311", downdownarrows: "\u21CA", downharpoonleft: "\u21C3", downharpoonright: "\u21C2", DownLeftRightVector: "\u2950", DownLeftTeeVector: "\u295E", DownLeftVector: "\u21BD", DownLeftVectorBar: "\u2956", DownRightTeeVector: "\u295F", DownRightVector: "\u21C1", DownRightVectorBar: "\u2957", DownTee: "\u22A4", DownTeeArrow: "\u21A7", drbkarow: "\u2910", drcorn: "\u231F", drcrop: "\u230C", Dscr: "\u{1D49F}", dscr: "\u{1D4B9}", DScy: "\u0405", dscy: "\u0455", dsol: "\u29F6", Dstrok: "\u0110", dstrok: "\u0111", dtdot: "\u22F1", dtri: "\u25BF", dtrif: "\u25BE", duarr: "\u21F5", duhar: "\u296F", dwangle: "\u29A6", DZcy: "\u040F", dzcy: "\u045F", dzigrarr: "\u27FF", Eacute: "\xC9", eacute: "\xE9", easter: "\u2A6E", Ecaron: "\u011A", ecaron: "\u011B", ecir: "\u2256", Ecirc: "\xCA", ecirc: "\xEA", ecolon: "\u2255", Ecy: "\u042D", ecy: "\u044D", eDDot: "\u2A77", Edot: "\u0116", eDot: "\u2251", edot: "\u0117", ee: "\u2147", efDot: "\u2252", Efr: "\u{1D508}", efr: "\u{1D522}", eg: "\u2A9A", Egrave: "\xC8", egrave: "\xE8", egs: "\u2A96", egsdot: "\u2A98", el: "\u2A99", Element: "\u2208", elinters: "\u23E7", ell: "\u2113", els: "\u2A95", elsdot: "\u2A97", Emacr: "\u0112", emacr: "\u0113", empty: "\u2205", emptyset: "\u2205", EmptySmallSquare: "\u25FB", emptyv: "\u2205", EmptyVerySmallSquare: "\u25AB", emsp: "\u2003", emsp13: "\u2004", emsp14: "\u2005", ENG: "\u014A", eng: "\u014B", ensp: "\u2002", Eogon: "\u0118", eogon: "\u0119", Eopf: "\u{1D53C}", eopf: "\u{1D556}", epar: "\u22D5", eparsl: "\u29E3", eplus: "\u2A71", epsi: "\u03B5", Epsilon: "\u0395", epsilon: "\u03B5", epsiv: "\u03F5", eqcirc: "\u2256", eqcolon: "\u2255", eqsim: "\u2242", eqslantgtr: "\u2A96", eqslantless: "\u2A95", Equal: "\u2A75", equals: "=", EqualTilde: "\u2242", equest: "\u225F", Equilibrium: "\u21CC", equiv: "\u2261", equivDD: "\u2A78", eqvparsl: "\u29E5", erarr: "\u2971", erDot: "\u2253", Escr: "\u2130", escr: "\u212F", esdot: "\u2250", Esim: "\u2A73", esim: "\u2242", Eta: "\u0397", eta: "\u03B7", ETH: "\xD0", eth: "\xF0", Euml: "\xCB", euml: "\xEB", euro: "\u20AC", excl: "!", exist: "\u2203", Exists: "\u2203", expectation: "\u2130", ExponentialE: "\u2147", exponentiale: "\u2147", fallingdotseq: "\u2252", Fcy: "\u0424", fcy: "\u0444", female: "\u2640", ffilig: "\uFB03", fflig: "\uFB00", ffllig: "\uFB04", Ffr: "\u{1D509}", ffr: "\u{1D523}", filig: "\uFB01", FilledSmallSquare: "\u25FC", FilledVerySmallSquare: "\u25AA", fjlig: "fj", flat: "\u266D", fllig: "\uFB02", fltns: "\u25B1", fnof: "\u0192", Fopf: "\u{1D53D}", fopf: "\u{1D557}", ForAll: "\u2200", forall: "\u2200", fork: "\u22D4", forkv: "\u2AD9", Fouriertrf: "\u2131", fpartint: "\u2A0D", frac12: "\xBD", frac13: "\u2153", frac14: "\xBC", frac15: "\u2155", frac16: "\u2159", frac18: "\u215B", frac23: "\u2154", frac25: "\u2156", frac34: "\xBE", frac35: "\u2157", frac38: "\u215C", frac45: "\u2158", frac56: "\u215A", frac58: "\u215D", frac78: "\u215E", frasl: "\u2044", frown: "\u2322", Fscr: "\u2131", fscr: "\u{1D4BB}", gacute: "\u01F5", Gamma: "\u0393", gamma: "\u03B3", Gammad: "\u03DC", gammad: "\u03DD", gap: "\u2A86", Gbreve: "\u011E", gbreve: "\u011F", Gcedil: "\u0122", Gcirc: "\u011C", gcirc: "\u011D", Gcy: "\u0413", gcy: "\u0433", Gdot: "\u0120", gdot: "\u0121", gE: "\u2267", ge: "\u2265", gEl: "\u2A8C", gel: "\u22DB", geq: "\u2265", geqq: "\u2267", geqslant: "\u2A7E", ges: "\u2A7E", gescc: "\u2AA9", gesdot: "\u2A80", gesdoto: "\u2A82", gesdotol: "\u2A84", gesl: "\u22DB\uFE00", gesles: "\u2A94", Gfr: "\u{1D50A}", gfr: "\u{1D524}", Gg: "\u22D9", gg: "\u226B", ggg: "\u22D9", gimel: "\u2137", GJcy: "\u0403", gjcy: "\u0453", gl: "\u2277", gla: "\u2AA5", glE: "\u2A92", glj: "\u2AA4", gnap: "\u2A8A", gnapprox: "\u2A8A", gnE: "\u2269", gne: "\u2A88", gneq: "\u2A88", gneqq: "\u2269", gnsim: "\u22E7", Gopf: "\u{1D53E}", gopf: "\u{1D558}", grave: "`", GreaterEqual: "\u2265", GreaterEqualLess: "\u22DB", GreaterFullEqual: "\u2267", GreaterGreater: "\u2AA2", GreaterLess: "\u2277", GreaterSlantEqual: "\u2A7E", GreaterTilde: "\u2273", Gscr: "\u{1D4A2}", gscr: "\u210A", gsim: "\u2273", gsime: "\u2A8E", gsiml: "\u2A90", Gt: "\u226B", GT: ">", gt: ">", gtcc: "\u2AA7", gtcir: "\u2A7A", gtdot: "\u22D7", gtlPar: "\u2995", gtquest: "\u2A7C", gtrapprox: "\u2A86", gtrarr: "\u2978", gtrdot: "\u22D7", gtreqless: "\u22DB", gtreqqless: "\u2A8C", gtrless: "\u2277", gtrsim: "\u2273", gvertneqq: "\u2269\uFE00", gvnE: "\u2269\uFE00", Hacek: "\u02C7", hairsp: "\u200A", half: "\xBD", hamilt: "\u210B", HARDcy: "\u042A", hardcy: "\u044A", hArr: "\u21D4", harr: "\u2194", harrcir: "\u2948", harrw: "\u21AD", Hat: "^", hbar: "\u210F", Hcirc: "\u0124", hcirc: "\u0125", hearts: "\u2665", heartsuit: "\u2665", hellip: "\u2026", hercon: "\u22B9", Hfr: "\u210C", hfr: "\u{1D525}", HilbertSpace: "\u210B", hksearow: "\u2925", hkswarow: "\u2926", hoarr: "\u21FF", homtht: "\u223B", hookleftarrow: "\u21A9", hookrightarrow: "\u21AA", Hopf: "\u210D", hopf: "\u{1D559}", horbar: "\u2015", HorizontalLine: "\u2500", Hscr: "\u210B", hscr: "\u{1D4BD}", hslash: "\u210F", Hstrok: "\u0126", hstrok: "\u0127", HumpDownHump: "\u224E", HumpEqual: "\u224F", hybull: "\u2043", hyphen: "\u2010", Iacute: "\xCD", iacute: "\xED", ic: "\u2063", Icirc: "\xCE", icirc: "\xEE", Icy: "\u0418", icy: "\u0438", Idot: "\u0130", IEcy: "\u0415", iecy: "\u0435", iexcl: "\xA1", iff: "\u21D4", Ifr: "\u2111", ifr: "\u{1D526}", Igrave: "\xCC", igrave: "\xEC", ii: "\u2148", iiiint: "\u2A0C", iiint: "\u222D", iinfin: "\u29DC", iiota: "\u2129", IJlig: "\u0132", ijlig: "\u0133", Im: "\u2111", Imacr: "\u012A", imacr: "\u012B", image: "\u2111", ImaginaryI: "\u2148", imagline: "\u2110", imagpart: "\u2111", imath: "\u0131", imof: "\u22B7", imped: "\u01B5", Implies: "\u21D2", in: "\u2208", incare: "\u2105", infin: "\u221E", infintie: "\u29DD", inodot: "\u0131", Int: "\u222C", int: "\u222B", intcal: "\u22BA", integers: "\u2124", Integral: "\u222B", intercal: "\u22BA", Intersection: "\u22C2", intlarhk: "\u2A17", intprod: "\u2A3C", InvisibleComma: "\u2063", InvisibleTimes: "\u2062", IOcy: "\u0401", iocy: "\u0451", Iogon: "\u012E", iogon: "\u012F", Iopf: "\u{1D540}", iopf: "\u{1D55A}", Iota: "\u0399", iota: "\u03B9", iprod: "\u2A3C", iquest: "\xBF", Iscr: "\u2110", iscr: "\u{1D4BE}", isin: "\u2208", isindot: "\u22F5", isinE: "\u22F9", isins: "\u22F4", isinsv: "\u22F3", isinv: "\u2208", it: "\u2062", Itilde: "\u0128", itilde: "\u0129", Iukcy: "\u0406", iukcy: "\u0456", Iuml: "\xCF", iuml: "\xEF", Jcirc: "\u0134", jcirc: "\u0135", Jcy: "\u0419", jcy: "\u0439", Jfr: "\u{1D50D}", jfr: "\u{1D527}", jmath: "\u0237", Jopf: "\u{1D541}", jopf: "\u{1D55B}", Jscr: "\u{1D4A5}", jscr: "\u{1D4BF}", Jsercy: "\u0408", jsercy: "\u0458", Jukcy: "\u0404", jukcy: "\u0454", Kappa: "\u039A", kappa: "\u03BA", kappav: "\u03F0", Kcedil: "\u0136", kcedil: "\u0137", Kcy: "\u041A", kcy: "\u043A", Kfr: "\u{1D50E}", kfr: "\u{1D528}", kgreen: "\u0138", KHcy: "\u0425", khcy: "\u0445", KJcy: "\u040C", kjcy: "\u045C", Kopf: "\u{1D542}", kopf: "\u{1D55C}", Kscr: "\u{1D4A6}", kscr: "\u{1D4C0}", lAarr: "\u21DA", Lacute: "\u0139", lacute: "\u013A", laemptyv: "\u29B4", lagran: "\u2112", Lambda: "\u039B", lambda: "\u03BB", Lang: "\u27EA", lang: "\u27E8", langd: "\u2991", langle: "\u27E8", lap: "\u2A85", Laplacetrf: "\u2112", laquo: "\xAB", Larr: "\u219E", lArr: "\u21D0", larr: "\u2190", larrb: "\u21E4", larrbfs: "\u291F", larrfs: "\u291D", larrhk: "\u21A9", larrlp: "\u21AB", larrpl: "\u2939", larrsim: "\u2973", larrtl: "\u21A2", lat: "\u2AAB", lAtail: "\u291B", latail: "\u2919", late: "\u2AAD", lates: "\u2AAD\uFE00", lBarr: "\u290E", lbarr: "\u290C", lbbrk: "\u2772", lbrace: "{", lbrack: "[", lbrke: "\u298B", lbrksld: "\u298F", lbrkslu: "\u298D", Lcaron: "\u013D", lcaron: "\u013E", Lcedil: "\u013B", lcedil: "\u013C", lceil: "\u2308", lcub: "{", Lcy: "\u041B", lcy: "\u043B", ldca: "\u2936", ldquo: "\u201C", ldquor: "\u201E", ldrdhar: "\u2967", ldrushar: "\u294B", ldsh: "\u21B2", lE: "\u2266", le: "\u2264", LeftAngleBracket: "\u27E8", LeftArrow: "\u2190", Leftarrow: "\u21D0", leftarrow: "\u2190", LeftArrowBar: "\u21E4", LeftArrowRightArrow: "\u21C6", leftarrowtail: "\u21A2", LeftCeiling: "\u2308", LeftDoubleBracket: "\u27E6", LeftDownTeeVector: "\u2961", LeftDownVector: "\u21C3", LeftDownVectorBar: "\u2959", LeftFloor: "\u230A", leftharpoondown: "\u21BD", leftharpoonup: "\u21BC", leftleftarrows: "\u21C7", LeftRightArrow: "\u2194", Leftrightarrow: "\u21D4", leftrightarrow: "\u2194", leftrightarrows: "\u21C6", leftrightharpoons: "\u21CB", leftrightsquigarrow: "\u21AD", LeftRightVector: "\u294E", LeftTee: "\u22A3", LeftTeeArrow: "\u21A4", LeftTeeVector: "\u295A", leftthreetimes: "\u22CB", LeftTriangle: "\u22B2", LeftTriangleBar: "\u29CF", LeftTriangleEqual: "\u22B4", LeftUpDownVector: "\u2951", LeftUpTeeVector: "\u2960", LeftUpVector: "\u21BF", LeftUpVectorBar: "\u2958", LeftVector: "\u21BC", LeftVectorBar: "\u2952", lEg: "\u2A8B", leg: "\u22DA", leq: "\u2264", leqq: "\u2266", leqslant: "\u2A7D", les: "\u2A7D", lescc: "\u2AA8", lesdot: "\u2A7F", lesdoto: "\u2A81", lesdotor: "\u2A83", lesg: "\u22DA\uFE00", lesges: "\u2A93", lessapprox: "\u2A85", lessdot: "\u22D6", lesseqgtr: "\u22DA", lesseqqgtr: "\u2A8B", LessEqualGreater: "\u22DA", LessFullEqual: "\u2266", LessGreater: "\u2276", lessgtr: "\u2276", LessLess: "\u2AA1", lesssim: "\u2272", LessSlantEqual: "\u2A7D", LessTilde: "\u2272", lfisht: "\u297C", lfloor: "\u230A", Lfr: "\u{1D50F}", lfr: "\u{1D529}", lg: "\u2276", lgE: "\u2A91", lHar: "\u2962", lhard: "\u21BD", lharu: "\u21BC", lharul: "\u296A", lhblk: "\u2584", LJcy: "\u0409", ljcy: "\u0459", Ll: "\u22D8", ll: "\u226A", llarr: "\u21C7", llcorner: "\u231E", Lleftarrow: "\u21DA", llhard: "\u296B", lltri: "\u25FA", Lmidot: "\u013F", lmidot: "\u0140", lmoust: "\u23B0", lmoustache: "\u23B0", lnap: "\u2A89", lnapprox: "\u2A89", lnE: "\u2268", lne: "\u2A87", lneq: "\u2A87", lneqq: "\u2268", lnsim: "\u22E6", loang: "\u27EC", loarr: "\u21FD", lobrk: "\u27E6", LongLeftArrow: "\u27F5", Longleftarrow: "\u27F8", longleftarrow: "\u27F5", LongLeftRightArrow: "\u27F7", Longleftrightarrow: "\u27FA", longleftrightarrow: "\u27F7", longmapsto: "\u27FC", LongRightArrow: "\u27F6", Longrightarrow: "\u27F9", longrightarrow: "\u27F6", looparrowleft: "\u21AB", looparrowright: "\u21AC", lopar: "\u2985", Lopf: "\u{1D543}", lopf: "\u{1D55D}", loplus: "\u2A2D", lotimes: "\u2A34", lowast: "\u2217", lowbar: "_", LowerLeftArrow: "\u2199", LowerRightArrow: "\u2198", loz: "\u25CA", lozenge: "\u25CA", lozf: "\u29EB", lpar: "(", lparlt: "\u2993", lrarr: "\u21C6", lrcorner: "\u231F", lrhar: "\u21CB", lrhard: "\u296D", lrm: "\u200E", lrtri: "\u22BF", lsaquo: "\u2039", Lscr: "\u2112", lscr: "\u{1D4C1}", Lsh: "\u21B0", lsh: "\u21B0", lsim: "\u2272", lsime: "\u2A8D", lsimg: "\u2A8F", lsqb: "[", lsquo: "\u2018", lsquor: "\u201A", Lstrok: "\u0141", lstrok: "\u0142", Lt: "\u226A", LT: "<", lt: "<", ltcc: "\u2AA6", ltcir: "\u2A79", ltdot: "\u22D6", lthree: "\u22CB", ltimes: "\u22C9", ltlarr: "\u2976", ltquest: "\u2A7B", ltri: "\u25C3", ltrie: "\u22B4", ltrif: "\u25C2", ltrPar: "\u2996", lurdshar: "\u294A", luruhar: "\u2966", lvertneqq: "\u2268\uFE00", lvnE: "\u2268\uFE00", macr: "\xAF", male: "\u2642", malt: "\u2720", maltese: "\u2720", Map: "\u2905", map: "\u21A6", mapsto: "\u21A6", mapstodown: "\u21A7", mapstoleft: "\u21A4", mapstoup: "\u21A5", marker: "\u25AE", mcomma: "\u2A29", Mcy: "\u041C", mcy: "\u043C", mdash: "\u2014", mDDot: "\u223A", measuredangle: "\u2221", MediumSpace: "\u205F", Mellintrf: "\u2133", Mfr: "\u{1D510}", mfr: "\u{1D52A}", mho: "\u2127", micro: "\xB5", mid: "\u2223", midast: "*", midcir: "\u2AF0", middot: "\xB7", minus: "\u2212", minusb: "\u229F", minusd: "\u2238", minusdu: "\u2A2A", MinusPlus: "\u2213", mlcp: "\u2ADB", mldr: "\u2026", mnplus: "\u2213", models: "\u22A7", Mopf: "\u{1D544}", mopf: "\u{1D55E}", mp: "\u2213", Mscr: "\u2133", mscr: "\u{1D4C2}", mstpos: "\u223E", Mu: "\u039C", mu: "\u03BC", multimap: "\u22B8", mumap: "\u22B8", nabla: "\u2207", Nacute: "\u0143", nacute: "\u0144", nang: "\u2220\u20D2", nap: "\u2249", napE: "\u2A70\u0338", napid: "\u224B\u0338", napos: "\u0149", napprox: "\u2249", natur: "\u266E", natural: "\u266E", naturals: "\u2115", nbsp: "\xA0", nbump: "\u224E\u0338", nbumpe: "\u224F\u0338", ncap: "\u2A43", Ncaron: "\u0147", ncaron: "\u0148", Ncedil: "\u0145", ncedil: "\u0146", ncong: "\u2247", ncongdot: "\u2A6D\u0338", ncup: "\u2A42", Ncy: "\u041D", ncy: "\u043D", ndash: "\u2013", ne: "\u2260", nearhk: "\u2924", neArr: "\u21D7", nearr: "\u2197", nearrow: "\u2197", nedot: "\u2250\u0338", NegativeMediumSpace: "\u200B", NegativeThickSpace: "\u200B", NegativeThinSpace: "\u200B", NegativeVeryThinSpace: "\u200B", nequiv: "\u2262", nesear: "\u2928", nesim: "\u2242\u0338", NestedGreaterGreater: "\u226B", NestedLessLess: "\u226A", NewLine: "\n", nexist: "\u2204", nexists: "\u2204", Nfr: "\u{1D511}", nfr: "\u{1D52B}", ngE: "\u2267\u0338", nge: "\u2271", ngeq: "\u2271", ngeqq: "\u2267\u0338", ngeqslant: "\u2A7E\u0338", nges: "\u2A7E\u0338", nGg: "\u22D9\u0338", ngsim: "\u2275", nGt: "\u226B\u20D2", ngt: "\u226F", ngtr: "\u226F", nGtv: "\u226B\u0338", nhArr: "\u21CE", nharr: "\u21AE", nhpar: "\u2AF2", ni: "\u220B", nis: "\u22FC", nisd: "\u22FA", niv: "\u220B", NJcy: "\u040A", njcy: "\u045A", nlArr: "\u21CD", nlarr: "\u219A", nldr: "\u2025", nlE: "\u2266\u0338", nle: "\u2270", nLeftarrow: "\u21CD", nleftarrow: "\u219A", nLeftrightarrow: "\u21CE", nleftrightarrow: "\u21AE", nleq: "\u2270", nleqq: "\u2266\u0338", nleqslant: "\u2A7D\u0338", nles: "\u2A7D\u0338", nless: "\u226E", nLl: "\u22D8\u0338", nlsim: "\u2274", nLt: "\u226A\u20D2", nlt: "\u226E", nltri: "\u22EA", nltrie: "\u22EC", nLtv: "\u226A\u0338", nmid: "\u2224", NoBreak: "\u2060", NonBreakingSpace: "\xA0", Nopf: "\u2115", nopf: "\u{1D55F}", Not: "\u2AEC", not: "\xAC", NotCongruent: "\u2262", NotCupCap: "\u226D", NotDoubleVerticalBar: "\u2226", NotElement: "\u2209", NotEqual: "\u2260", NotEqualTilde: "\u2242\u0338", NotExists: "\u2204", NotGreater: "\u226F", NotGreaterEqual: "\u2271", NotGreaterFullEqual: "\u2267\u0338", NotGreaterGreater: "\u226B\u0338", NotGreaterLess: "\u2279", NotGreaterSlantEqual: "\u2A7E\u0338", NotGreaterTilde: "\u2275", NotHumpDownHump: "\u224E\u0338", NotHumpEqual: "\u224F\u0338", notin: "\u2209", notindot: "\u22F5\u0338", notinE: "\u22F9\u0338", notinva: "\u2209", notinvb: "\u22F7", notinvc: "\u22F6", NotLeftTriangle: "\u22EA", NotLeftTriangleBar: "\u29CF\u0338", NotLeftTriangleEqual: "\u22EC", NotLess: "\u226E", NotLessEqual: "\u2270", NotLessGreater: "\u2278", NotLessLess: "\u226A\u0338", NotLessSlantEqual: "\u2A7D\u0338", NotLessTilde: "\u2274", NotNestedGreaterGreater: "\u2AA2\u0338", NotNestedLessLess: "\u2AA1\u0338", notni: "\u220C", notniva: "\u220C", notnivb: "\u22FE", notnivc: "\u22FD", NotPrecedes: "\u2280", NotPrecedesEqual: "\u2AAF\u0338", NotPrecedesSlantEqual: "\u22E0", NotReverseElement: "\u220C", NotRightTriangle: "\u22EB", NotRightTriangleBar: "\u29D0\u0338", NotRightTriangleEqual: "\u22ED", NotSquareSubset: "\u228F\u0338", NotSquareSubsetEqual: "\u22E2", NotSquareSuperset: "\u2290\u0338", NotSquareSupersetEqual: "\u22E3", NotSubset: "\u2282\u20D2", NotSubsetEqual: "\u2288", NotSucceeds: "\u2281", NotSucceedsEqual: "\u2AB0\u0338", NotSucceedsSlantEqual: "\u22E1", NotSucceedsTilde: "\u227F\u0338", NotSuperset: "\u2283\u20D2", NotSupersetEqual: "\u2289", NotTilde: "\u2241", NotTildeEqual: "\u2244", NotTildeFullEqual: "\u2247", NotTildeTilde: "\u2249", NotVerticalBar: "\u2224", npar: "\u2226", nparallel: "\u2226", nparsl: "\u2AFD\u20E5", npart: "\u2202\u0338", npolint: "\u2A14", npr: "\u2280", nprcue: "\u22E0", npre: "\u2AAF\u0338", nprec: "\u2280", npreceq: "\u2AAF\u0338", nrArr: "\u21CF", nrarr: "\u219B", nrarrc: "\u2933\u0338", nrarrw: "\u219D\u0338", nRightarrow: "\u21CF", nrightarrow: "\u219B", nrtri: "\u22EB", nrtrie: "\u22ED", nsc: "\u2281", nsccue: "\u22E1", nsce: "\u2AB0\u0338", Nscr: "\u{1D4A9}", nscr: "\u{1D4C3}", nshortmid: "\u2224", nshortparallel: "\u2226", nsim: "\u2241", nsime: "\u2244", nsimeq: "\u2244", nsmid: "\u2224", nspar: "\u2226", nsqsube: "\u22E2", nsqsupe: "\u22E3", nsub: "\u2284", nsubE: "\u2AC5\u0338", nsube: "\u2288", nsubset: "\u2282\u20D2", nsubseteq: "\u2288", nsubseteqq: "\u2AC5\u0338", nsucc: "\u2281", nsucceq: "\u2AB0\u0338", nsup: "\u2285", nsupE: "\u2AC6\u0338", nsupe: "\u2289", nsupset: "\u2283\u20D2", nsupseteq: "\u2289", nsupseteqq: "\u2AC6\u0338", ntgl: "\u2279", Ntilde: "\xD1", ntilde: "\xF1", ntlg: "\u2278", ntriangleleft: "\u22EA", ntrianglelefteq: "\u22EC", ntriangleright: "\u22EB", ntrianglerighteq: "\u22ED", Nu: "\u039D", nu: "\u03BD", num: "#", numero: "\u2116", numsp: "\u2007", nvap: "\u224D\u20D2", nVDash: "\u22AF", nVdash: "\u22AE", nvDash: "\u22AD", nvdash: "\u22AC", nvge: "\u2265\u20D2", nvgt: ">\u20D2", nvHarr: "\u2904", nvinfin: "\u29DE", nvlArr: "\u2902", nvle: "\u2264\u20D2", nvlt: "<\u20D2", nvltrie: "\u22B4\u20D2", nvrArr: "\u2903", nvrtrie: "\u22B5\u20D2", nvsim: "\u223C\u20D2", nwarhk: "\u2923", nwArr: "\u21D6", nwarr: "\u2196", nwarrow: "\u2196", nwnear: "\u2927", Oacute: "\xD3", oacute: "\xF3", oast: "\u229B", ocir: "\u229A", Ocirc: "\xD4", ocirc: "\xF4", Ocy: "\u041E", ocy: "\u043E", odash: "\u229D", Odblac: "\u0150", odblac: "\u0151", odiv: "\u2A38", odot: "\u2299", odsold: "\u29BC", OElig: "\u0152", oelig: "\u0153", ofcir: "\u29BF", Ofr: "\u{1D512}", ofr: "\u{1D52C}", ogon: "\u02DB", Ograve: "\xD2", ograve: "\xF2", ogt: "\u29C1", ohbar: "\u29B5", ohm: "\u03A9", oint: "\u222E", olarr: "\u21BA", olcir: "\u29BE", olcross: "\u29BB", oline: "\u203E", olt: "\u29C0", Omacr: "\u014C", omacr: "\u014D", Omega: "\u03A9", omega: "\u03C9", Omicron: "\u039F", omicron: "\u03BF", omid: "\u29B6", ominus: "\u2296", Oopf: "\u{1D546}", oopf: "\u{1D560}", opar: "\u29B7", OpenCurlyDoubleQuote: "\u201C", OpenCurlyQuote: "\u2018", operp: "\u29B9", oplus: "\u2295", Or: "\u2A54", or: "\u2228", orarr: "\u21BB", ord: "\u2A5D", order: "\u2134", orderof: "\u2134", ordf: "\xAA", ordm: "\xBA", origof: "\u22B6", oror: "\u2A56", orslope: "\u2A57", orv: "\u2A5B", oS: "\u24C8", Oscr: "\u{1D4AA}", oscr: "\u2134", Oslash: "\xD8", oslash: "\xF8", osol: "\u2298", Otilde: "\xD5", otilde: "\xF5", Otimes: "\u2A37", otimes: "\u2297", otimesas: "\u2A36", Ouml: "\xD6", ouml: "\xF6", ovbar: "\u233D", OverBar: "\u203E", OverBrace: "\u23DE", OverBracket: "\u23B4", OverParenthesis: "\u23DC", par: "\u2225", para: "\xB6", parallel: "\u2225", parsim: "\u2AF3", parsl: "\u2AFD", part: "\u2202", PartialD: "\u2202", Pcy: "\u041F", pcy: "\u043F", percnt: "%", period: ".", permil: "\u2030", perp: "\u22A5", pertenk: "\u2031", Pfr: "\u{1D513}", pfr: "\u{1D52D}", Phi: "\u03A6", phi: "\u03C6", phiv: "\u03D5", phmmat: "\u2133", phone: "\u260E", Pi: "\u03A0", pi: "\u03C0", pitchfork: "\u22D4", piv: "\u03D6", planck: "\u210F", planckh: "\u210E", plankv: "\u210F", plus: "+", plusacir: "\u2A23", plusb: "\u229E", pluscir: "\u2A22", plusdo: "\u2214", plusdu: "\u2A25", pluse: "\u2A72", PlusMinus: "\xB1", plusmn: "\xB1", plussim: "\u2A26", plustwo: "\u2A27", pm: "\xB1", Poincareplane: "\u210C", pointint: "\u2A15", Popf: "\u2119", popf: "\u{1D561}", pound: "\xA3", Pr: "\u2ABB", pr: "\u227A", prap: "\u2AB7", prcue: "\u227C", prE: "\u2AB3", pre: "\u2AAF", prec: "\u227A", precapprox: "\u2AB7", preccurlyeq: "\u227C", Precedes: "\u227A", PrecedesEqual: "\u2AAF", PrecedesSlantEqual: "\u227C", PrecedesTilde: "\u227E", preceq: "\u2AAF", precnapprox: "\u2AB9", precneqq: "\u2AB5", precnsim: "\u22E8", precsim: "\u227E", Prime: "\u2033", prime: "\u2032", primes: "\u2119", prnap: "\u2AB9", prnE: "\u2AB5", prnsim: "\u22E8", prod: "\u220F", Product: "\u220F", profalar: "\u232E", profline: "\u2312", profsurf: "\u2313", prop: "\u221D", Proportion: "\u2237", Proportional: "\u221D", propto: "\u221D", prsim: "\u227E", prurel: "\u22B0", Pscr: "\u{1D4AB}", pscr: "\u{1D4C5}", Psi: "\u03A8", psi: "\u03C8", puncsp: "\u2008", Qfr: "\u{1D514}", qfr: "\u{1D52E}", qint: "\u2A0C", Qopf: "\u211A", qopf: "\u{1D562}", qprime: "\u2057", Qscr: "\u{1D4AC}", qscr: "\u{1D4C6}", quaternions: "\u210D", quatint: "\u2A16", quest: "?", questeq: "\u225F", QUOT: '"', quot: '"', rAarr: "\u21DB", race: "\u223D\u0331", Racute: "\u0154", racute: "\u0155", radic: "\u221A", raemptyv: "\u29B3", Rang: "\u27EB", rang: "\u27E9", rangd: "\u2992", range: "\u29A5", rangle: "\u27E9", raquo: "\xBB", Rarr: "\u21A0", rArr: "\u21D2", rarr: "\u2192", rarrap: "\u2975", rarrb: "\u21E5", rarrbfs: "\u2920", rarrc: "\u2933", rarrfs: "\u291E", rarrhk: "\u21AA", rarrlp: "\u21AC", rarrpl: "\u2945", rarrsim: "\u2974", Rarrtl: "\u2916", rarrtl: "\u21A3", rarrw: "\u219D", rAtail: "\u291C", ratail: "\u291A", ratio: "\u2236", rationals: "\u211A", RBarr: "\u2910", rBarr: "\u290F", rbarr: "\u290D", rbbrk: "\u2773", rbrace: "}", rbrack: "]", rbrke: "\u298C", rbrksld: "\u298E", rbrkslu: "\u2990", Rcaron: "\u0158", rcaron: "\u0159", Rcedil: "\u0156", rcedil: "\u0157", rceil: "\u2309", rcub: "}", Rcy: "\u0420", rcy: "\u0440", rdca: "\u2937", rdldhar: "\u2969", rdquo: "\u201D", rdquor: "\u201D", rdsh: "\u21B3", Re: "\u211C", real: "\u211C", realine: "\u211B", realpart: "\u211C", reals: "\u211D", rect: "\u25AD", REG: "\xAE", reg: "\xAE", ReverseElement: "\u220B", ReverseEquilibrium: "\u21CB", ReverseUpEquilibrium: "\u296F", rfisht: "\u297D", rfloor: "\u230B", Rfr: "\u211C", rfr: "\u{1D52F}", rHar: "\u2964", rhard: "\u21C1", rharu: "\u21C0", rharul: "\u296C", Rho: "\u03A1", rho: "\u03C1", rhov: "\u03F1", RightAngleBracket: "\u27E9", RightArrow: "\u2192", Rightarrow: "\u21D2", rightarrow: "\u2192", RightArrowBar: "\u21E5", RightArrowLeftArrow: "\u21C4", rightarrowtail: "\u21A3", RightCeiling: "\u2309", RightDoubleBracket: "\u27E7", RightDownTeeVector: "\u295D", RightDownVector: "\u21C2", RightDownVectorBar: "\u2955", RightFloor: "\u230B", rightharpoondown: "\u21C1", rightharpoonup: "\u21C0", rightleftarrows: "\u21C4", rightleftharpoons: "\u21CC", rightrightarrows: "\u21C9", rightsquigarrow: "\u219D", RightTee: "\u22A2", RightTeeArrow: "\u21A6", RightTeeVector: "\u295B", rightthreetimes: "\u22CC", RightTriangle: "\u22B3", RightTriangleBar: "\u29D0", RightTriangleEqual: "\u22B5", RightUpDownVector: "\u294F", RightUpTeeVector: "\u295C", RightUpVector: "\u21BE", RightUpVectorBar: "\u2954", RightVector: "\u21C0", RightVectorBar: "\u2953", ring: "\u02DA", risingdotseq: "\u2253", rlarr: "\u21C4", rlhar: "\u21CC", rlm: "\u200F", rmoust: "\u23B1", rmoustache: "\u23B1", rnmid: "\u2AEE", roang: "\u27ED", roarr: "\u21FE", robrk: "\u27E7", ropar: "\u2986", Ropf: "\u211D", ropf: "\u{1D563}", roplus: "\u2A2E", rotimes: "\u2A35", RoundImplies: "\u2970", rpar: ")", rpargt: "\u2994", rppolint: "\u2A12", rrarr: "\u21C9", Rrightarrow: "\u21DB", rsaquo: "\u203A", Rscr: "\u211B", rscr: "\u{1D4C7}", Rsh: "\u21B1", rsh: "\u21B1", rsqb: "]", rsquo: "\u2019", rsquor: "\u2019", rthree: "\u22CC", rtimes: "\u22CA", rtri: "\u25B9", rtrie: "\u22B5", rtrif: "\u25B8", rtriltri: "\u29CE", RuleDelayed: "\u29F4", ruluhar: "\u2968", rx: "\u211E", Sacute: "\u015A", sacute: "\u015B", sbquo: "\u201A", Sc: "\u2ABC", sc: "\u227B", scap: "\u2AB8", Scaron: "\u0160", scaron: "\u0161", sccue: "\u227D", scE: "\u2AB4", sce: "\u2AB0", Scedil: "\u015E", scedil: "\u015F", Scirc: "\u015C", scirc: "\u015D", scnap: "\u2ABA", scnE: "\u2AB6", scnsim: "\u22E9", scpolint: "\u2A13", scsim: "\u227F", Scy: "\u0421", scy: "\u0441", sdot: "\u22C5", sdotb: "\u22A1", sdote: "\u2A66", searhk: "\u2925", seArr: "\u21D8", searr: "\u2198", searrow: "\u2198", sect: "\xA7", semi: ";", seswar: "\u2929", setminus: "\u2216", setmn: "\u2216", sext: "\u2736", Sfr: "\u{1D516}", sfr: "\u{1D530}", sfrown: "\u2322", sharp: "\u266F", SHCHcy: "\u0429", shchcy: "\u0449", SHcy: "\u0428", shcy: "\u0448", ShortDownArrow: "\u2193", ShortLeftArrow: "\u2190", shortmid: "\u2223", shortparallel: "\u2225", ShortRightArrow: "\u2192", ShortUpArrow: "\u2191", shy: "\xAD", Sigma: "\u03A3", sigma: "\u03C3", sigmaf: "\u03C2", sigmav: "\u03C2", sim: "\u223C", simdot: "\u2A6A", sime: "\u2243", simeq: "\u2243", simg: "\u2A9E", simgE: "\u2AA0", siml: "\u2A9D", simlE: "\u2A9F", simne: "\u2246", simplus: "\u2A24", simrarr: "\u2972", slarr: "\u2190", SmallCircle: "\u2218", smallsetminus: "\u2216", smashp: "\u2A33", smeparsl: "\u29E4", smid: "\u2223", smile: "\u2323", smt: "\u2AAA", smte: "\u2AAC", smtes: "\u2AAC\uFE00", SOFTcy: "\u042C", softcy: "\u044C", sol: "/", solb: "\u29C4", solbar: "\u233F", Sopf: "\u{1D54A}", sopf: "\u{1D564}", spades: "\u2660", spadesuit: "\u2660", spar: "\u2225", sqcap: "\u2293", sqcaps: "\u2293\uFE00", sqcup: "\u2294", sqcups: "\u2294\uFE00", Sqrt: "\u221A", sqsub: "\u228F", sqsube: "\u2291", sqsubset: "\u228F", sqsubseteq: "\u2291", sqsup: "\u2290", sqsupe: "\u2292", sqsupset: "\u2290", sqsupseteq: "\u2292", squ: "\u25A1", Square: "\u25A1", square: "\u25A1", SquareIntersection: "\u2293", SquareSubset: "\u228F", SquareSubsetEqual: "\u2291", SquareSuperset: "\u2290", SquareSupersetEqual: "\u2292", SquareUnion: "\u2294", squarf: "\u25AA", squf: "\u25AA", srarr: "\u2192", Sscr: "\u{1D4AE}", sscr: "\u{1D4C8}", ssetmn: "\u2216", ssmile: "\u2323", sstarf: "\u22C6", Star: "\u22C6", star: "\u2606", starf: "\u2605", straightepsilon: "\u03F5", straightphi: "\u03D5", strns: "\xAF", Sub: "\u22D0", sub: "\u2282", subdot: "\u2ABD", subE: "\u2AC5", sube: "\u2286", subedot: "\u2AC3", submult: "\u2AC1", subnE: "\u2ACB", subne: "\u228A", subplus: "\u2ABF", subrarr: "\u2979", Subset: "\u22D0", subset: "\u2282", subseteq: "\u2286", subseteqq: "\u2AC5", SubsetEqual: "\u2286", subsetneq: "\u228A", subsetneqq: "\u2ACB", subsim: "\u2AC7", subsub: "\u2AD5", subsup: "\u2AD3", succ: "\u227B", succapprox: "\u2AB8", succcurlyeq: "\u227D", Succeeds: "\u227B", SucceedsEqual: "\u2AB0", SucceedsSlantEqual: "\u227D", SucceedsTilde: "\u227F", succeq: "\u2AB0", succnapprox: "\u2ABA", succneqq: "\u2AB6", succnsim: "\u22E9", succsim: "\u227F", SuchThat: "\u220B", Sum: "\u2211", sum: "\u2211", sung: "\u266A", Sup: "\u22D1", sup: "\u2283", sup1: "\xB9", sup2: "\xB2", sup3: "\xB3", supdot: "\u2ABE", supdsub: "\u2AD8", supE: "\u2AC6", supe: "\u2287", supedot: "\u2AC4", Superset: "\u2283", SupersetEqual: "\u2287", suphsol: "\u27C9", suphsub: "\u2AD7", suplarr: "\u297B", supmult: "\u2AC2", supnE: "\u2ACC", supne: "\u228B", supplus: "\u2AC0", Supset: "\u22D1", supset: "\u2283", supseteq: "\u2287", supseteqq: "\u2AC6", supsetneq: "\u228B", supsetneqq: "\u2ACC", supsim: "\u2AC8", supsub: "\u2AD4", supsup: "\u2AD6", swarhk: "\u2926", swArr: "\u21D9", swarr: "\u2199", swarrow: "\u2199", swnwar: "\u292A", szlig: "\xDF", Tab: "	", target: "\u2316", Tau: "\u03A4", tau: "\u03C4", tbrk: "\u23B4", Tcaron: "\u0164", tcaron: "\u0165", Tcedil: "\u0162", tcedil: "\u0163", Tcy: "\u0422", tcy: "\u0442", tdot: "\u20DB", telrec: "\u2315", Tfr: "\u{1D517}", tfr: "\u{1D531}", there4: "\u2234", Therefore: "\u2234", therefore: "\u2234", Theta: "\u0398", theta: "\u03B8", thetasym: "\u03D1", thetav: "\u03D1", thickapprox: "\u2248", thicksim: "\u223C", ThickSpace: "\u205F\u200A", thinsp: "\u2009", ThinSpace: "\u2009", thkap: "\u2248", thksim: "\u223C", THORN: "\xDE", thorn: "\xFE", Tilde: "\u223C", tilde: "\u02DC", TildeEqual: "\u2243", TildeFullEqual: "\u2245", TildeTilde: "\u2248", times: "\xD7", timesb: "\u22A0", timesbar: "\u2A31", timesd: "\u2A30", tint: "\u222D", toea: "\u2928", top: "\u22A4", topbot: "\u2336", topcir: "\u2AF1", Topf: "\u{1D54B}", topf: "\u{1D565}", topfork: "\u2ADA", tosa: "\u2929", tprime: "\u2034", TRADE: "\u2122", trade: "\u2122", triangle: "\u25B5", triangledown: "\u25BF", triangleleft: "\u25C3", trianglelefteq: "\u22B4", triangleq: "\u225C", triangleright: "\u25B9", trianglerighteq: "\u22B5", tridot: "\u25EC", trie: "\u225C", triminus: "\u2A3A", TripleDot: "\u20DB", triplus: "\u2A39", trisb: "\u29CD", tritime: "\u2A3B", trpezium: "\u23E2", Tscr: "\u{1D4AF}", tscr: "\u{1D4C9}", TScy: "\u0426", tscy: "\u0446", TSHcy: "\u040B", tshcy: "\u045B", Tstrok: "\u0166", tstrok: "\u0167", twixt: "\u226C", twoheadleftarrow: "\u219E", twoheadrightarrow: "\u21A0", Uacute: "\xDA", uacute: "\xFA", Uarr: "\u219F", uArr: "\u21D1", uarr: "\u2191", Uarrocir: "\u2949", Ubrcy: "\u040E", ubrcy: "\u045E", Ubreve: "\u016C", ubreve: "\u016D", Ucirc: "\xDB", ucirc: "\xFB", Ucy: "\u0423", ucy: "\u0443", udarr: "\u21C5", Udblac: "\u0170", udblac: "\u0171", udhar: "\u296E", ufisht: "\u297E", Ufr: "\u{1D518}", ufr: "\u{1D532}", Ugrave: "\xD9", ugrave: "\xF9", uHar: "\u2963", uharl: "\u21BF", uharr: "\u21BE", uhblk: "\u2580", ulcorn: "\u231C", ulcorner: "\u231C", ulcrop: "\u230F", ultri: "\u25F8", Umacr: "\u016A", umacr: "\u016B", uml: "\xA8", UnderBar: "_", UnderBrace: "\u23DF", UnderBracket: "\u23B5", UnderParenthesis: "\u23DD", Union: "\u22C3", UnionPlus: "\u228E", Uogon: "\u0172", uogon: "\u0173", Uopf: "\u{1D54C}", uopf: "\u{1D566}", UpArrow: "\u2191", Uparrow: "\u21D1", uparrow: "\u2191", UpArrowBar: "\u2912", UpArrowDownArrow: "\u21C5", UpDownArrow: "\u2195", Updownarrow: "\u21D5", updownarrow: "\u2195", UpEquilibrium: "\u296E", upharpoonleft: "\u21BF", upharpoonright: "\u21BE", uplus: "\u228E", UpperLeftArrow: "\u2196", UpperRightArrow: "\u2197", Upsi: "\u03D2", upsi: "\u03C5", upsih: "\u03D2", Upsilon: "\u03A5", upsilon: "\u03C5", UpTee: "\u22A5", UpTeeArrow: "\u21A5", upuparrows: "\u21C8", urcorn: "\u231D", urcorner: "\u231D", urcrop: "\u230E", Uring: "\u016E", uring: "\u016F", urtri: "\u25F9", Uscr: "\u{1D4B0}", uscr: "\u{1D4CA}", utdot: "\u22F0", Utilde: "\u0168", utilde: "\u0169", utri: "\u25B5", utrif: "\u25B4", uuarr: "\u21C8", Uuml: "\xDC", uuml: "\xFC", uwangle: "\u29A7", vangrt: "\u299C", varepsilon: "\u03F5", varkappa: "\u03F0", varnothing: "\u2205", varphi: "\u03D5", varpi: "\u03D6", varpropto: "\u221D", vArr: "\u21D5", varr: "\u2195", varrho: "\u03F1", varsigma: "\u03C2", varsubsetneq: "\u228A\uFE00", varsubsetneqq: "\u2ACB\uFE00", varsupsetneq: "\u228B\uFE00", varsupsetneqq: "\u2ACC\uFE00", vartheta: "\u03D1", vartriangleleft: "\u22B2", vartriangleright: "\u22B3", Vbar: "\u2AEB", vBar: "\u2AE8", vBarv: "\u2AE9", Vcy: "\u0412", vcy: "\u0432", VDash: "\u22AB", Vdash: "\u22A9", vDash: "\u22A8", vdash: "\u22A2", Vdashl: "\u2AE6", Vee: "\u22C1", vee: "\u2228", veebar: "\u22BB", veeeq: "\u225A", vellip: "\u22EE", Verbar: "\u2016", verbar: "|", Vert: "\u2016", vert: "|", VerticalBar: "\u2223", VerticalLine: "|", VerticalSeparator: "\u2758", VerticalTilde: "\u2240", VeryThinSpace: "\u200A", Vfr: "\u{1D519}", vfr: "\u{1D533}", vltri: "\u22B2", vnsub: "\u2282\u20D2", vnsup: "\u2283\u20D2", Vopf: "\u{1D54D}", vopf: "\u{1D567}", vprop: "\u221D", vrtri: "\u22B3", Vscr: "\u{1D4B1}", vscr: "\u{1D4CB}", vsubnE: "\u2ACB\uFE00", vsubne: "\u228A\uFE00", vsupnE: "\u2ACC\uFE00", vsupne: "\u228B\uFE00", Vvdash: "\u22AA", vzigzag: "\u299A", Wcirc: "\u0174", wcirc: "\u0175", wedbar: "\u2A5F", Wedge: "\u22C0", wedge: "\u2227", wedgeq: "\u2259", weierp: "\u2118", Wfr: "\u{1D51A}", wfr: "\u{1D534}", Wopf: "\u{1D54E}", wopf: "\u{1D568}", wp: "\u2118", wr: "\u2240", wreath: "\u2240", Wscr: "\u{1D4B2}", wscr: "\u{1D4CC}", xcap: "\u22C2", xcirc: "\u25EF", xcup: "\u22C3", xdtri: "\u25BD", Xfr: "\u{1D51B}", xfr: "\u{1D535}", xhArr: "\u27FA", xharr: "\u27F7", Xi: "\u039E", xi: "\u03BE", xlArr: "\u27F8", xlarr: "\u27F5", xmap: "\u27FC", xnis: "\u22FB", xodot: "\u2A00", Xopf: "\u{1D54F}", xopf: "\u{1D569}", xoplus: "\u2A01", xotime: "\u2A02", xrArr: "\u27F9", xrarr: "\u27F6", Xscr: "\u{1D4B3}", xscr: "\u{1D4CD}", xsqcup: "\u2A06", xuplus: "\u2A04", xutri: "\u25B3", xvee: "\u22C1", xwedge: "\u22C0", Yacute: "\xDD", yacute: "\xFD", YAcy: "\u042F", yacy: "\u044F", Ycirc: "\u0176", ycirc: "\u0177", Ycy: "\u042B", ycy: "\u044B", yen: "\xA5", Yfr: "\u{1D51C}", yfr: "\u{1D536}", YIcy: "\u0407", yicy: "\u0457", Yopf: "\u{1D550}", yopf: "\u{1D56A}", Yscr: "\u{1D4B4}", yscr: "\u{1D4CE}", YUcy: "\u042E", yucy: "\u044E", Yuml: "\u0178", yuml: "\xFF", Zacute: "\u0179", zacute: "\u017A", Zcaron: "\u017D", zcaron: "\u017E", Zcy: "\u0417", zcy: "\u0437", Zdot: "\u017B", zdot: "\u017C", zeetrf: "\u2128", ZeroWidthSpace: "\u200B", Zeta: "\u0396", zeta: "\u03B6", Zfr: "\u2128", zfr: "\u{1D537}", ZHcy: "\u0416", zhcy: "\u0436", zigrarr: "\u21DD", Zopf: "\u2124", zopf: "\u{1D56B}", Zscr: "\u{1D4B5}", zscr: "\u{1D4CF}", zwj: "\u200D", zwnj: "\u200C" }), t3.entityMap = t3.HTML_ENTITIES;
  }, 6777(e3) {
    e3.exports = function(e4) {
      function t3(e5, t4) {
        return e5 << t4 | e5 >>> 32 - t4;
      }
      function i3(e5, t4) {
        var i4, s4, n3, r3, a3;
        return n3 = 2147483648 & e5, r3 = 2147483648 & t4, a3 = (1073741823 & e5) + (1073741823 & t4), (i4 = 1073741824 & e5) & (s4 = 1073741824 & t4) ? 2147483648 ^ a3 ^ n3 ^ r3 : i4 | s4 ? 1073741824 & a3 ? 3221225472 ^ a3 ^ n3 ^ r3 : 1073741824 ^ a3 ^ n3 ^ r3 : a3 ^ n3 ^ r3;
      }
      function s3(e5, s4, n3, r3, a3, o2, c2) {
        return e5 = i3(e5, i3(i3((l2 = s4) & n3 | ~l2 & r3, a3), c2)), i3(t3(e5, o2), s4);
        var l2;
      }
      function n2(e5, s4, n3, r3, a3, o2, c2) {
        return e5 = i3(e5, i3(i3(s4 & (l2 = r3) | n3 & ~l2, a3), c2)), i3(t3(e5, o2), s4);
        var l2;
      }
      function r2(e5, s4, n3, r3, a3, o2, c2) {
        return e5 = i3(e5, i3(i3(s4 ^ n3 ^ r3, a3), c2)), i3(t3(e5, o2), s4);
      }
      function a2(e5, s4, n3, r3, a3, o2, c2) {
        return e5 = i3(e5, i3(i3(n3 ^ (s4 | ~r3), a3), c2)), i3(t3(e5, o2), s4);
      }
      function o(e5) {
        var t4, i4 = "", s4 = "";
        for (t4 = 0; t4 <= 3; t4++) i4 += (s4 = "0" + (e5 >>> 8 * t4 & 255).toString(16)).substr(s4.length - 2, 2);
        return i4;
      }
      var c, l, d, u, h, p, g, f, m, v = Array();
      for (v = (function(e5) {
        for (var t4, i4 = e5.length, s4 = i4 + 8, n3 = 16 * ((s4 - s4 % 64) / 64 + 1), r3 = Array(n3 - 1), a3 = 0, o2 = 0; o2 < i4; ) a3 = o2 % 4 * 8, r3[t4 = (o2 - o2 % 4) / 4] = r3[t4] | e5.charCodeAt(o2) << a3, o2++;
        return a3 = o2 % 4 * 8, r3[t4 = (o2 - o2 % 4) / 4] = r3[t4] | 128 << a3, r3[n3 - 2] = i4 << 3, r3[n3 - 1] = i4 >>> 29, r3;
      })(e4 = (function(e5) {
        e5 = e5.replace(/rn/g, "n");
        for (var t4 = "", i4 = 0; i4 < e5.length; i4++) {
          var s4 = e5.charCodeAt(i4);
          s4 < 128 ? t4 += String.fromCharCode(s4) : s4 > 127 && s4 < 2048 ? (t4 += String.fromCharCode(s4 >> 6 | 192), t4 += String.fromCharCode(63 & s4 | 128)) : (t4 += String.fromCharCode(s4 >> 12 | 224), t4 += String.fromCharCode(s4 >> 6 & 63 | 128), t4 += String.fromCharCode(63 & s4 | 128));
        }
        return t4;
      })(e4)), p = 1732584193, g = 4023233417, f = 2562383102, m = 271733878, c = 0; c < v.length; c += 16) l = p, d = g, u = f, h = m, p = s3(p, g, f, m, v[c + 0], 7, 3614090360), m = s3(m, p, g, f, v[c + 1], 12, 3905402710), f = s3(f, m, p, g, v[c + 2], 17, 606105819), g = s3(g, f, m, p, v[c + 3], 22, 3250441966), p = s3(p, g, f, m, v[c + 4], 7, 4118548399), m = s3(m, p, g, f, v[c + 5], 12, 1200080426), f = s3(f, m, p, g, v[c + 6], 17, 2821735955), g = s3(g, f, m, p, v[c + 7], 22, 4249261313), p = s3(p, g, f, m, v[c + 8], 7, 1770035416), m = s3(m, p, g, f, v[c + 9], 12, 2336552879), f = s3(f, m, p, g, v[c + 10], 17, 4294925233), g = s3(g, f, m, p, v[c + 11], 22, 2304563134), p = s3(p, g, f, m, v[c + 12], 7, 1804603682), m = s3(m, p, g, f, v[c + 13], 12, 4254626195), f = s3(f, m, p, g, v[c + 14], 17, 2792965006), p = n2(p, g = s3(g, f, m, p, v[c + 15], 22, 1236535329), f, m, v[c + 1], 5, 4129170786), m = n2(m, p, g, f, v[c + 6], 9, 3225465664), f = n2(f, m, p, g, v[c + 11], 14, 643717713), g = n2(g, f, m, p, v[c + 0], 20, 3921069994), p = n2(p, g, f, m, v[c + 5], 5, 3593408605), m = n2(m, p, g, f, v[c + 10], 9, 38016083), f = n2(f, m, p, g, v[c + 15], 14, 3634488961), g = n2(g, f, m, p, v[c + 4], 20, 3889429448), p = n2(p, g, f, m, v[c + 9], 5, 568446438), m = n2(m, p, g, f, v[c + 14], 9, 3275163606), f = n2(f, m, p, g, v[c + 3], 14, 4107603335), g = n2(g, f, m, p, v[c + 8], 20, 1163531501), p = n2(p, g, f, m, v[c + 13], 5, 2850285829), m = n2(m, p, g, f, v[c + 2], 9, 4243563512), f = n2(f, m, p, g, v[c + 7], 14, 1735328473), p = r2(p, g = n2(g, f, m, p, v[c + 12], 20, 2368359562), f, m, v[c + 5], 4, 4294588738), m = r2(m, p, g, f, v[c + 8], 11, 2272392833), f = r2(f, m, p, g, v[c + 11], 16, 1839030562), g = r2(g, f, m, p, v[c + 14], 23, 4259657740), p = r2(p, g, f, m, v[c + 1], 4, 2763975236), m = r2(m, p, g, f, v[c + 4], 11, 1272893353), f = r2(f, m, p, g, v[c + 7], 16, 4139469664), g = r2(g, f, m, p, v[c + 10], 23, 3200236656), p = r2(p, g, f, m, v[c + 13], 4, 681279174), m = r2(m, p, g, f, v[c + 0], 11, 3936430074), f = r2(f, m, p, g, v[c + 3], 16, 3572445317), g = r2(g, f, m, p, v[c + 6], 23, 76029189), p = r2(p, g, f, m, v[c + 9], 4, 3654602809), m = r2(m, p, g, f, v[c + 12], 11, 3873151461), f = r2(f, m, p, g, v[c + 15], 16, 530742520), p = a2(p, g = r2(g, f, m, p, v[c + 2], 23, 3299628645), f, m, v[c + 0], 6, 4096336452), m = a2(m, p, g, f, v[c + 7], 10, 1126891415), f = a2(f, m, p, g, v[c + 14], 15, 2878612391), g = a2(g, f, m, p, v[c + 5], 21, 4237533241), p = a2(p, g, f, m, v[c + 12], 6, 1700485571), m = a2(m, p, g, f, v[c + 3], 10, 2399980690), f = a2(f, m, p, g, v[c + 10], 15, 4293915773), g = a2(g, f, m, p, v[c + 1], 21, 2240044497), p = a2(p, g, f, m, v[c + 8], 6, 1873313359), m = a2(m, p, g, f, v[c + 15], 10, 4264355552), f = a2(f, m, p, g, v[c + 6], 15, 2734768916), g = a2(g, f, m, p, v[c + 13], 21, 1309151649), p = a2(p, g, f, m, v[c + 4], 6, 4149444226), m = a2(m, p, g, f, v[c + 11], 10, 3174756917), f = a2(f, m, p, g, v[c + 2], 15, 718787259), g = a2(g, f, m, p, v[c + 9], 21, 3951481745), p = i3(p, l), g = i3(g, d), f = i3(f, u), m = i3(m, h);
      return (o(p) + o(g) + o(f) + o(m)).toLowerCase();
    };
  }, 6874(e3, t3, i3) {
    var s3 = i3(2507);
    const { default: n2 } = i3(7686);
    var r2 = { getFastDataConfig: function() {
      return this.fastDataTransform.response.msg;
    }, getHost: function() {
      let e4 = n2.getInstance().getOptions().getFastDataHost();
      return this.fastDataTransform && this.fastDataTransform.response && this.fastDataTransform.response.host && (e4 = this.fastDataTransform.response.host), s3.addProtocol(s3.stripProtocol(e4), this.options["app.https"]);
    }, getFastDataHost: function() {
      return s3.addProtocol(s3.stripProtocol(n2.getInstance().getOptions().getFastDataHost()), this.options["app.https"]);
    }, getSession: function() {
      var e4 = n2.getInstance().getCoreStorage().getStorages("session");
      if ("undefined" === e4 && (e4 = void 0), !e4) {
        var t4 = this.getStoredData();
        if (t4) try {
          e4 = JSON.parse(t4).q.c;
        } catch (i4) {
        }
      }
      return e4;
    }, getStorageHost: function() {
      let e4 = null;
      const t4 = this.getStoredData();
      if (t4) try {
        e4 = JSON.parse(t4).q.h;
      } catch (i4) {
      }
      return e4 ? s3.addProtocol(e4, this.options["app.https"]) : e4;
    }, getStoredData: function() {
      return n2.getInstance().getCoreStorage().getStorages("data");
    }, getDataTime: function() {
      return n2.getInstance().getCoreStorage().getStorages("dataTime");
    }, setStoredData: function(e4) {
      this.storage.setStorages("data", e4);
    }, setSession: function(e4) {
      this.storage.setStorages("session", e4);
    }, setDataTime: function(e4) {
      this.storage.setStorages("dataTime", e4);
    } };
    e3.exports = r2;
  }, 6939(e3) {
    e3.exports = function(e4) {
      e4["ad.metadata"] = {}, e4["ad.campaign"] = void 0, e4["ad.creativeId"] = void 0, e4["ad.provider"] = void 0, e4["ad.resource"] = void 0, e4["ad.title"] = void 0, e4["ad.duration"] = void 0, e4["ad.expectedPattern"] = void 0, e4["ad.givenAds"] = void 0, e4["ad.breaksTime"] = void 0, e4["ad.expectedBreaks"] = void 0, e4["ad.givenBreaks"] = void 0, e4["ad.ignore"] = false, e4["ad.blockerDetected"] = void 0, e4["ad.postRollTimeout"] = 1e3, e4["ad.customDimension.1"] = void 0, e4["ad.customDimension.2"] = void 0, e4["ad.customDimension.3"] = void 0, e4["ad.customDimension.4"] = void 0, e4["ad.customDimension.5"] = void 0, e4["ad.customDimension.6"] = void 0, e4["ad.customDimension.7"] = void 0, e4["ad.customDimension.8"] = void 0, e4["ad.customDimension.9"] = void 0, e4["ad.customDimension.10"] = void 0;
    };
  }, 7061(e3, t3, i3) {
    const s3 = i3(3948), n2 = i3(4671), { default: r2 } = i3(7276), a2 = i3(7939), o = i3(8472), c = i3(9637), l = i3(9493), d = i3(8461), u = i3(8859), h = i3(1280), p = i3(4830), g = i3(929), f = i3(6939), m = i3(3147), v = i3(9796), y = i3(3813), { AnalyticsTag: T } = i3(2784);
    var S = s3.extend({ constructor: function(e4) {
      l(this, { RequestMethod: c }), d(this), u(this), h(this), p(this), g(this), f(this), m(this), v(this), y(this), this.setOptions(e4);
    }, setOptions: function(e4, t4, i4 = false) {
      let s4, a3 = false;
      if (void 0 === t4 && (t4 = this, a3 = true, s4 = new n2()), void 0 !== e4) for (var o2 in e4) {
        let n3, c2 = false;
        a3 && (this.hasOwnProperty(o2) || (s4.exists(o2) ? (n3 = s4.getNewName(o2), c2 = true) : "function" != typeof e4[o2] && r2.warn(T, 'The option "' + o2 + '" does not exist, so it cannot be set'))), i4 || "object" == typeof t4[o2] && void 0 !== t4[o2] && !Array.isArray(t4[o2]) && "parse.cdnNode.list" === o2 ? this.setOptions(e4[o2], t4[o2]) : c2 ? t4[n3] = e4[o2] : t4[o2] = e4[o2];
      }
    }, setExtraParams: function(e4) {
      if ("object" == typeof e4 && e4.length) {
        for (e4.length >= 20 && (e4 = e4.slice(0, 20)); e4.length < 20; ) e4.push(void 0);
        e4.forEach((e5, t4) => {
          this["content.customDimension." + (t4 + 1).toString()] = e5;
        });
      }
    }, setCustomDimensions: function() {
      S.prototype.setExtraParams.apply(this, arguments);
    }, setAdExtraParams: function(e4) {
      if ("object" == typeof e4 && e4.length) {
        for (e4.length >= 10 && (e4 = e4.slice(0, 10)); e4.length < 10; ) e4.push(void 0);
        e4.forEach((e5, t4) => {
          this["ad.customDimension." + (t4 + 1).toString()] = e5;
        });
      }
    }, setAdCustomDimensions: function() {
      S.prototype.setAdExtraParams.apply(this, arguments);
    }, setEnableLegacyBufferBehaviour: function() {
      S.prototype.setEnableLegacyBufferBehaviour.apply(this, arguments);
    } }, { StreamingProtocol: o, TransportFormat: a2, RequestMethod: c });
    e3.exports = S, e3.exports.default = S;
  }, 7062(e3) {
    e3.exports = { DATA: "/data", ADAPTERS: "/adapters", CONFIGURATION: "/configuration", APP_ANALYTICS_PLUGIN_LOGS: "/infinity/session/pluginLogs", SESSION_PLUGIN_LOGS: "/infinity/session/pluginLogs", VIDEO_PLUGIN_LOGS: "/infinity/video/pluginLogs", INIT: "/init", START: "/start", JOIN: "/joinTime", DATA_OBJECT: "/data", PAUSE: "/pause", RESUME: "/resume", SEEK: "/seek", BUFFER: "/bufferUnderrun", ERROR: "/error", STOP: "/stop", PING: "/ping", CDN: "/cdn", VIDEO_EVENT: "/infinity/video/event", VIDEO_EVENT_END: "/infinity/video/event/stop", AD_INIT: "/adInit", AD_START: "/adStart", AD_JOIN: "/adJoin", AD_PAUSE: "/adPause", AD_RESUME: "/adResume", AD_BUFFER: "/adBufferUnderrun", AD_STOP: "/adStop", AD_CLICK: "/adClick", AD_ERROR: "/adError", AD_MANIFEST: "/adManifest", AD_POD_START: "/adBreakStart", AD_POD_STOP: "/adBreakStop", AD_QUARTILE: "/adQuartile", EVENT: "/infinity/session/event", EVENT_END: "/infinity/session/event/stop", SESSION_START: "/infinity/session/start", SESSION_STOP: "/infinity/session/stop", SESSION_ERROR: "/infinity/session/error", NAV: "/infinity/session/nav", BEAT: "/infinity/session/beat", OFFLINE_EVENTS: "/offlineEvents" };
  }, 7086(e3, t3, i3) {
    var s3 = { Event: i3(2477) };
    e3.exports = s3;
  }, 7160(e3, t3, i3) {
    var s3 = i3(1593);
    const { default: n2 } = i3(7276);
    var r2 = i3(2507), a2 = i3(5200), o = i3(7255), c = i3(3381), l = i3(8490), d = i3(7086);
    const { AnalyticsTag: u } = i3(2784);
    var h = s3.extend({ _initBase: function(e4, t4, s4, r3) {
      this._key = e4, this._setAdapter = false, this._npawVideo = t4, this._loadedAdapterImplementation = false, this.flags = new o(), this.chronos = new a2(), this._adapterClasses = {}, this.fireEventsStruct = {}, this.fireEventsStruct.buffer = [], this.fireEventsStruct.seek = [], this.monitor = null, this.plugin = s4, this.player && this.unregisterListeners(), this.player = null, this._isAdsAdapter = null, this.log = n2, this.log.loadLevelFromUrl(), this.npaw = i3(6014), this.setPlayer(r3);
    }, _updatePlayer: function(e4) {
      this.player && this.unregisterListeners(), this.player = null, this.setPlayer(e4), this.tag = this.player, this.registerListeners();
    }, isSetAdapter: function() {
      return this._setAdapter;
    }, getVideo: function() {
      return this._npawVideo;
    }, getPlugin: function() {
      return this.plugin;
    }, getNpawUtils: function() {
      return this.plugin.utils;
    }, getNpawReference: function() {
      return this.npaw;
    }, getLog: function() {
      return this.log;
    }, isStarted: function() {
      return !!this.flags && this.flags.isStarted;
    }, getAdapterClass: function(e4) {
      var t4 = this._adapterClasses;
      return t4[e4] ? t4[e4] : null;
    }, getAdapterClasses: function() {
      return this._adapterClasses;
    }, getAdapterKey: function() {
      return this._key;
    }, setPlayer: function(e4) {
      "string" == typeof e4 && "undefined" != typeof document ? this.player = document.getElementById(e4) : this.player = e4;
    }, registerListeners: function() {
    }, unregisterListeners: function() {
    }, dispose: function() {
      try {
        this.stopMonitor(), this.stopReadyStateMonitor(), this.unregisterListeners(), this.player = null, this.tag = null;
      } catch (e4) {
        n2.error(u, "Can't process dispose for video " + this._key);
      }
    }, monitorPlayhead: function(e4, t4, i4) {
      this.stopMonitor();
      var s4 = 0;
      e4 && (s4 |= c.Type.BUFFER), t4 && (s4 |= c.Type.SEEK), this.monitor && this.monitor._timer.isRunning ? this.monitor.skipNextTick() : this.monitor = new c(this, s4, i4);
    }, stopMonitor: function() {
      this.monitor && this.monitor.stop();
    }, monitorReadyState: function(e4) {
      this.stopReadyStateMonitor(), this.stateMonitor = new l(this, e4);
    }, startReadyStateMonitor: function() {
      this.stateMonitor && this.stateMonitor.start();
    }, stopReadyStateMonitor: function() {
      this.stateMonitor && this.stateMonitor.stop();
    }, checkReadyState: function(e4, t4) {
      try {
        this.plugin && this.plugin.getReadyStateMonitorEnabled() && e4 && (e4 > 3 && !this.flags.isSeeking ? this.flags.isBuffering ? this.fireBufferEnd({}, t4 + "-readyState") : this.flags.isJoined || this.fireJoin({}, t4 + "-readyState") : e4 < 4 && !this.flags.isBuffering && !this.flags.isPaused && this.fireBufferBegin({}, false, t4 + "-readyState", true));
      } catch (i4) {
        n2.error(u, "Can't check readyState property correctly");
      }
    }, getPlayhead: function() {
      return null;
    }, getDuration: function() {
      return null;
    }, getBitrate: function() {
      return null;
    }, getTotalBytes: function() {
      return null;
    }, getTitle: function() {
      return null;
    }, getResource: function() {
      return null;
    }, getPlayerVersion: function() {
      return null;
    }, getPlayerName: function() {
      return null;
    }, getVersion: function() {
      return i3(9835) + "-generic-js";
    }, getVideoObject: function() {
      return null;
    }, checkExistsPlayer: function() {
      return true;
    }, checkExistsObjectOnPage: function(e4) {
      return r2.elementIsInPage(e4);
    }, fireInit: function(e4, t4) {
      if (this._npawVideo && this._npawVideo.controlPlayerExists() && !this.checkExistsPlayer()) return n2.warn(u, "Cannot fire init event because player not exists on the document"), null;
      this.adapterHash && ((e4 = e4 || {}).pluginHash = this.adapterHash), this._npawVideo && this._npawVideo.fireInit(e4, t4);
    }, fireStart: function(e4, t4) {
      if (this._npawVideo && this._npawVideo.controlPlayerExists() && !this.checkExistsPlayer()) return n2.warn(u, "Cannot fire start event because player not exists on the document"), null;
      if (this.plugin && this.plugin.backgroundDetector && this.plugin.backgroundDetector.canBlockStartCalls()) return null;
      if (!this.flags.isStarted) {
        this.flags.isStarted = true, this.chronos.total.start();
        const i4 = !this._npawVideo || this._npawVideo._joinTimeMeasureAfterAdBreakAvailable();
        this._isAds() || i4 || this.chronos.join.start(), t4 && ((e4 = e4 || {}).triggeredEvents = [t4]), this.adapterHash && ((e4 = e4 || {}).pluginHash = this.adapterHash), this.startReadyStateMonitor(), this.emit(d.Event.START, { params: e4 });
      }
    }, fireJoin: function(e4, t4) {
      this.flags.isJoined || this.flags.isStarted || this._isAds() || !this._npawVideo || !this._npawVideo.isInitiated || this.fireStart(), this.flags.isStarted && !this.flags.isJoined && (this.flags.isStarted = true, this.monitor && this.monitor.start(), this.flags.isJoined = true, this.chronos.join.stop(), t4 && ((e4 = e4 || {}).triggeredEvents = [t4]), this.emit(d.Event.JOIN, { params: e4 }));
    }, firePause: function(e4, t4) {
      this._discardFalseBuffers(), this.flags.isBuffering && this.fireBufferEnd(null, "firePauseCall"), this.flags.isJoined && !this.flags.isPaused && (this.flags.isPaused = true, this.chronos.pause.start(), t4 && ((e4 = e4 || {}).triggeredEvents = [t4]), this.emit(d.Event.PAUSE, { params: e4 }));
    }, fireResume: function(e4, t4) {
      if (this._discardFalseBuffers(), this.flags.isJoined && this.flags.isPaused) {
        this.flags.isPaused = false;
        try {
          this._npawVideo.ignorePauseSmallEvents() && this.chronos.pause.getDeltaTime(false) <= 50 ? this.chronos.pause.reset() : this.chronos.pause.stop();
        } catch (i4) {
          this.chronos.pause.stop();
        }
        this.monitor && this.monitor.skipNextTick(), t4 && ((e4 = e4 || {}).triggeredEvents = [t4]), this.emit(d.Event.RESUME, { params: e4 });
      }
    }, fireBufferBegin: function(e4, t4, i4, s4) {
      if (s4 = s4 || false, this.flags.isJoined && !this.flags.isBuffering) {
        if (this.flags.isSeeking) {
          if (!t4) return;
          n2.notice(u, "Converting current buffer to seek"), this.chronos.buffer = this.chronos.seek.clone(), this.chronos.seek.reset(), this.flags.isSeeking = false;
        } else this.chronos.buffer.start();
        try {
          this.fireEventsStruct.buffer = [], i4 ? this.fireEventsStruct.buffer.push(i4) : this.fireEventsStruct.buffer.push("undefinedEvent");
        } catch (r3) {
          n2.debug(u, "Error tracking buffer begin triggered event:", r3);
        }
        this.flags.isBuffering = true, this.flags.isVideoStateBuffering = s4, this.emit(d.Event.BUFFER_BEGIN, { params: e4 });
      }
    }, fireBufferEnd: function(e4, t4) {
      if (this.flags.isJoined && this.flags.isBuffering) {
        try {
          t4 ? this.fireEventsStruct.buffer.push(t4) : this.fireEventsStruct.buffer.push("undefinedEvent");
        } catch (i4) {
          n2.debug(u, "Error tracking buffer begin triggered event:", i4);
        }
        (e4 = e4 || {}).triggeredEvents = this.fireEventsStruct.buffer, this.cancelBuffer(), this.emit(d.Event.BUFFER_END, { params: e4 });
        try {
          this.chronos.pause.getDeltaTime(false) > 0 && this.chronos.pause.resume();
        } catch (i4) {
          n2.debug(u, "Error resuming pause chronos:", i4);
        }
      }
    }, _discardFalseBuffers: function() {
      try {
        this.flags.isBuffering && this.flags.isVideoStateBuffering && this._getDeltaBufferTime() <= 100 && this.cancelBuffer();
      } catch (e4) {
        n2.debug(u, "Error discarding false buffers:", e4);
      }
    }, cancelBuffer: function(e4) {
      this.flags.isJoined && this.flags.isBuffering && (this.flags.isBuffering = false, this.flags.isVideoStateBuffering = false, this.chronos.buffer.stop(), this.monitor && this.monitor.skipNextTick());
    }, _getDeltaBufferTime: function() {
      return this.chronos && this.chronos.buffer ? this.chronos.buffer.getDeltaTime(false) : 0;
    }, fireStop: function(e4, t4) {
      try {
        if ((this._isAds() || this._npawVideo._isStopReady()) && (this._isAds() && this.flags.isStarted || !this._isAds() && (this.flags.isStarted || this._npawVideo.isInitiated))) {
          if (this._isAds() && (e4 = e4 || {}, this.flags.isPaused)) {
            const t5 = this.chronos.pause.getDeltaTime();
            e4.adPauseDuration = t5;
          }
          this.stopMonitor(), this.stopReadyStateMonitor(), this.flags.reset(), this.chronos.total.stop(), this.chronos.join.reset(), this.chronos.pause.stop(), this.chronos.buffer.stop(), this.chronos.seek.stop(), t4 && ((e4 = e4 || {}).triggeredEvents = [t4]), this.emit(d.Event.STOP, { params: e4 }), this.chronos.pause.reset(), this.chronos.buffer.reset(), this.chronos.seek.reset(), this.chronos.viewedMax.splice(0, this.chronos.viewedMax.length), this._npawVideo && this._npawVideo.resetExpirationManager();
        }
      } catch (i4) {
        n2.warn(u, "Issue firing Stop event");
      }
    }, firePlayerLog: function(e4, t4) {
      if (this._npawVideo) {
        var i4 = { logs: t4, logAction: e4, logType: "playerEvent" };
        this._npawVideo.firePlayerLog(i4);
      }
    }, setIsAds: function(e4) {
      this._isAdsAdapter = e4;
    }, _isAds: function() {
      return this._isAdsAdapter;
    }, fireCasted: function(e4, t4) {
      e4 || (e4 = {}), e4.casted = true, this.fireStop(e4, t4);
    }, fireError: function(e4, t4, i4, s4, n3, a3, o2) {
      let c2 = r2.buildErrorParams(e4, t4, i4, o2);
      c2.code && delete c2.code, n3 && (c2 = c2 || {}, c2.triggeredEvents = [n3]);
      const l2 = this._npawVideo ? this._npawVideo.options : {};
      if (void 0 !== c2.errorCode && l2["errors.ignore"] && l2["errors.ignore"].indexOf(c2.errorCode.toString()) > -1) ;
      else {
        a3 = a3 || false;
        const e5 = l2["errors.nonFatal"] || [], t5 = void 0 !== c2.errorCode && e5.indexOf(c2.errorCode.toString()) > -1;
        t5 && a3 && (a3 = false), (a3 || void 0 !== c2.errorCode && l2["errors.fatal"] && l2["errors.fatal"].indexOf(c2.errorCode.toString()) > -1 && !t5) && this.flags.isJoined && (c2 = c2 || {}, c2.errorType = "fatal"), this.emit(d.Event.ERROR, { params: c2 });
      }
    }, fireFatalError: function(e4, t4, i4, s4, n3, r3) {
      this.fireError(e4, t4, i4, s4, n3, true, r3);
    }, isLegacyBufferBehaviourEnabled: function() {
      return (this._npawVideo ? this._npawVideo.options : {}).enableLegacyBufferBehaviour || false;
    } }, { Event: d.Event });
    e3.exports = h;
  }, 7255(e3, t3, i3) {
    var s3 = i3(3948).extend({ constructor: function() {
      this.reset();
    }, reset: function() {
      this.isStarted = false, this.isJoined = false, this.isPaused = false, this.isSeeking = false, this.isBuffering = false, this.isVideoStateBuffering = false, this.isEnded = false, this.isStopped = false, this.lastQuartileSent = 0, this.isAdPaused = false;
    } });
    e3.exports = s3;
  }, 7276(e3, t3, i3) {
    var s3, n2;
    i3.r(t3), i3.d(t3, { LogLevel: () => s3, default: () => r2 }), (n2 = s3 || (s3 = {}))[n2.SILENT = 6] = "SILENT", n2[n2.ERROR = 5] = "ERROR", n2[n2.WARNING = 4] = "WARNING", n2[n2.NOTICE = 3] = "NOTICE", n2[n2.DEBUG = 2] = "DEBUG", n2[n2.VERBOSE = 1] = "VERBOSE";
    class r2 {
      static report(e4, t4, i4, n3) {
        if ("undefined" != typeof console && console.log) {
          n3 = n3 || "darkcyan";
          const o = { 5: "e", 4: "w", 3: "n", 2: "d", 1: "v" }[i4 = i4 || s3.NOTICE];
          let c = "[NPAW - ".concat(e4, "]") + this._getCurrentTime() + " " + o + ":";
          if (r2.logLevel <= i4) if (r2.plainLogs || "undefined" != typeof document && document.documentMode) this._plainReport(t4, c);
          else {
            let e5;
            e5 = i4 === s3.ERROR && console.error ? console.error : i4 === s3.WARNING && console.warn ? console.warn : i4 === s3.DEBUG && console.debug ? console.debug : console.log, c = "%c" + c, a2 = t4, "[object Array]" === Object.prototype.toString.call(a2) ? (t4.splice(0, 0, c, "color: " + n3), e5.apply(console, t4)) : e5.call(console, c, "color: " + n3, t4);
          }
        }
        var a2;
      }
      static _getCurrentTime() {
        const e4 = /* @__PURE__ */ new Date();
        return "[" + ("0" + e4.getDate()).slice(-2) + ":" + ("0" + e4.getMinutes()).slice(-2) + ":" + ("0" + e4.getSeconds()).slice(-2) + "." + ("00" + e4.getMilliseconds()).slice(-3) + "]";
      }
      static _plainReport(e4, t4) {
        if (e4 instanceof Array) for (const i4 in e4) this._plainReport(e4[i4], t4);
      }
      static setLogLevel(e4) {
        this.logLevel = e4;
      }
      static getLogLevel() {
        return this.logLevel;
      }
      static error(e4, ...t4) {
        this.report(e4, [].slice.call(arguments, 1), s3.ERROR, "darkred");
      }
      static warn(e4, ...t4) {
        this.report(e4, [].slice.call(arguments, 1), s3.WARNING, "darkorange");
      }
      static notice(e4, ...t4) {
        this.report(e4, [].slice.call(arguments, 1), s3.NOTICE, "darkgreen");
      }
      static debug(e4, ...t4) {
        this.report(e4, [].slice.call(arguments, 1), s3.DEBUG, "indigo");
      }
      static verbose(e4, ...t4) {
        this.report(e4, [].slice.call(arguments, 1), s3.VERBOSE, "navy");
      }
      static loadLevelFromUrl() {
        "undefined" != typeof window && window.location && this._parseLevelFromUrl(window.location.search);
      }
      static _parseLevelFromUrl(e4) {
        if (e4) {
          const t4 = /\?.*&*npaw-debug=(.+)/i.exec(e4);
          null !== t4 && (this.logLevel = Number(t4[1])), null !== /\?.*&*npaw-debug=plain/i.exec(e4) && (this.plainLogs = true);
        }
      }
    }
    r2.logLevel = s3.ERROR, r2.plainLogs = false;
  }, 7286(e3) {
    e3.exports = { cdnName: "CLOUDFRT", parsers: [{ element: "host", headerName: "X-Amz-Cf-Id", regex: /(.+)/ }, { element: "type", headerName: "X-Cache", regex: /(\S+)\s.+/ }], parseType: function(e4) {
      switch (e4) {
        case "Hit":
          return 1;
        case "Miss":
          return 2;
        default:
          return 0;
      }
    } };
  }, 7660(e3) {
    e3.exports = { cdnName: "EDGECAST", parsers: [{ element: "host", headerName: "Server", regex: /\((.+)\/.+\)/ }, { element: "type", headerName: "X-Cache", regex: /(.+)/ }], parseType: function(e4) {
      return "HIT" === e4 ? 1 : 2;
    } };
  }, 7680(e3, t3, i3) {
    var s3 = i3(3948).extend({ constructor: function() {
      this.reset();
    }, reset: function() {
      this.startTime = 0, this.stopTime = 0, this.pauseTime = 0, this.offset = 0;
    }, getDeltaTime: function(e4) {
      var t4 = -1, i4 = (/* @__PURE__ */ new Date()).getTime();
      if (this.startTime) {
        e4 && !this.stopTime && (this.stopTime = i4);
        var s4 = this.pauseTime ? i4 - this.pauseTime : 0, n2 = this.stopTime ? this.stopTime : i4;
        t4 = this.offset - s4 + (n2 - this.startTime);
      }
      return t4;
    }, start: function() {
      this.startTime = (/* @__PURE__ */ new Date()).getTime(), this.stopTime = 0, this.offset = 0;
    }, stop: function() {
      return this.pauseTime && this.resume(), this.stopTime = (/* @__PURE__ */ new Date()).getTime(), this.startTime ? this.offset + (this.stopTime - this.startTime) : -1;
    }, pause: function() {
      this.pauseTime = (/* @__PURE__ */ new Date()).getTime();
    }, resume: function() {
      this.offset -= (/* @__PURE__ */ new Date()).getTime() - this.pauseTime, this.pauseTime = 0;
    }, clone: function() {
      var e4 = new s3();
      return e4.startTime = this.startTime, e4.stopTime = this.stopTime, e4.offset = this.offset, e4;
    } });
    e3.exports = s3;
  }, 7686(e3, t3, i3) {
    i3.r(t3), i3.d(t3, { default: () => S });
    var s3 = i3(108), n2 = i3(1577), r2 = i3(2784), a2 = i3(7276);
    class o {
      static request(e4) {
        const t4 = (e4.method || "GET").toUpperCase(), i4 = new XMLHttpRequest();
        return { promise: new Promise((s4, n3) => {
          if (i4.open(t4, e4.url), e4.withCredentials && (i4.withCredentials = true), e4.timeoutMs && e4.timeoutMs > 0 && (i4.timeout = e4.timeoutMs), e4.headers) for (const [t5, a3] of Object.entries(e4.headers)) try {
            i4.setRequestHeader(t5, String(a3));
          } catch (r3) {
          }
          i4.onload = function() {
            var e5;
            s4({ status: this.status, body: null !== (e5 = this.responseText) && void 0 !== e5 ? e5 : "", xhr: i4 });
          }, i4.onerror = function() {
            n3({ status: i4.status || 0, body: "", xhr: i4 });
          }, i4.ontimeout = function() {
            n3({ status: i4.status || 0, body: "", xhr: i4 });
          };
          try {
            i4.send(e4.body);
          } catch (r3) {
            n3({ status: i4.status || 0, body: "", xhr: i4 });
          }
        }), abort: () => {
          try {
            i4.onload = null, i4.onerror = null, i4.ontimeout = null, i4.abort();
          } catch (e5) {
          }
        }, xhr: i4 };
      }
    }
    var c = i3(9907);
    class l {
      constructor(e4, t4, i4, s4, n3) {
        var r3;
        this.response = {}, this._session = "", this.activeXHRs = /* @__PURE__ */ new Set(), this.sessionExpire = 120, this.viewTimeout = 120, this.retries = 0, this.MAX_RETRIES = 25, this.isUsingLegacy = false, this.options = e4, this.npawPluginOptions = n3, this.accountCode = t4, this.coreStorage = i4, this.browserStorage = s4, this._fastDataHost = this.options.getFastDataHost();
        const a3 = "true" === c.env.IS_STANDALONE;
        this.isUsingLegacy = a3 && void 0 !== (null === (r3 = null == n3 ? void 0 : n3.legacyPlugin) || void 0 === r3 ? void 0 : r3.viewTransform), this._createConfigurationInterval();
      }
      init() {
        var e4, t4;
        if (this.options && this.options.offline) return this.response.host = "OFFLINE", this.response.code = "OFFLINE", this.response.pingTime = 60, this.response.beatTime = 60, void (this._session = n2.default.generateRandomString(15));
        if (this.isUsingLegacy) return;
        if (this.browserStorage && this.browserStorage.isEnabled() && (/* @__PURE__ */ new Date()).getTime() < 1e3 * (null !== (e4 = Number(this.browserStorage.getLocal("sessionExpire"))) && void 0 !== e4 ? e4 : this.sessionExpire) + (Number(this.coreStorage.getDataTime()) || 0) && this.coreStorage.getStoredData()) return void this.setData(null !== (t4 = this.coreStorage.getStoredData()) && void 0 !== t4 ? t4 : "");
        this.coreStorage.removeLocal("firstRequestTime"), this.coreStorage.removeLocal("lastRequestTime");
        const i4 = s3.A.Service.DATA, o2 = { system: this.accountCode, pluginVersion: S.getPluginVersion(), requestNumber: this.getRequestNumber() };
        this.loadConfiguration();
        try {
          a2.default.notice(r2.CoreTag, i4 + " " + o2.system), "nicetest" === o2.system && a2.default.error(r2.CoreTag, "No accountCode has been set. Please set your accountCode inside plugin's options."), this.performRequestToFastData(i4, o2, this._receiveData.bind(this), this._failedData.bind(this));
        } catch (c2) {
          a2.default.error(r2.CoreTag, "Error doing get data request to FastData service.");
        }
      }
      updateOptions(e4) {
        const t4 = this.options.isRefreshLMAConfigurationEnabled(), i4 = this.options.refreshLMAConfigurationSeconds();
        if (this.options.updateOptions(e4), this.options.offline && (this.reset(), this.init()), !this.isUsingLegacy) {
          const e5 = this.options.isRefreshLMAConfigurationEnabled(), s4 = this.options.refreshLMAConfigurationSeconds();
          (t4 !== e5 || e5 && i4 !== s4) && this._recreateConfigurationInterval();
        }
      }
      getSessionExpireTime() {
        return this.sessionExpire;
      }
      refreshSessionToken() {
        this._session = "", this.browserStorage.removeStorages("data"), this.init();
      }
      loadConfiguration() {
        const e4 = s3.A.Service.CONFIGURATION, t4 = { system: this.accountCode, pluginVersion: S.getPluginVersion(), requestNumber: this.getRequestNumber() };
        this.performRequestToFastData(e4, t4, this._receiveConfiguration.bind(this), this._failedConfiguration.bind(this));
      }
      getSession() {
        var e4, t4;
        return this.isUsingLegacy ? null === (t4 = null === (e4 = this.npawPluginOptions) || void 0 === e4 ? void 0 : e4.legacyPlugin) || void 0 === t4 ? void 0 : t4.viewTransform._session : this._session;
      }
      setSession(e4) {
        this._session = e4;
      }
      setHost(e4) {
        this.response.host = e4;
      }
      getPingTime() {
        var e4;
        return null !== (e4 = this.pingTime) && void 0 !== e4 ? e4 : 5;
      }
      getBeatTime() {
        var e4;
        return null !== (e4 = this.beatTime) && void 0 !== e4 ? e4 : 30;
      }
      getViewTimeoutTime() {
        var e4;
        return null !== (e4 = this.viewTimeout) && void 0 !== e4 ? e4 : 120;
      }
      isBalancerEnabledByFastData() {
        return this.response.balancerEnabled;
      }
      setData(e4) {
        try {
          const t4 = this.pingTime, i4 = JSON.parse(e4);
          if (this.options["parse.fdsResponseHost"]) {
            const t5 = this.options["parse.fdsResponseHost"](i4.q.h);
            i4.q.h = t5, e4 = JSON.stringify(i4);
          }
          this.response = { msg: e4, host: i4.q.h, code: i4.q.c, pingTime: i4.q.pt || 5, beatTime: i4.q.i && i4.q.i.bt || 30, sessionExpire: i4.q.st && i4.q.st || 120, viewTimeout: i4.q.vt && i4.q.vt || 120, balancerEnabled: void 0 !== i4.q.cb ? 1 === i4.q.cb : void 0 }, this._session = this.response.code, this.browserStorage.setLocal("sessionExpire", this.response.sessionExpire), this.browserStorage.setLocal("viewExpire", this.response.viewTimeout), this.browserStorage.setStorages("accCode", this.accountCode), this.browserStorage.setStorages("session", this.response.code), this.coreStorage.setStoredData(this.response.msg), this.coreStorage.setDataTime((/* @__PURE__ */ new Date()).getTime().toString()), this.pingTime = this.response.pingTime, this.beatTime = this.response.beatTime, this.sessionExpire = this.response.sessionExpire, this.viewTimeout = this.response.viewTimeout, "number" == typeof this.pingTime && this.pingTime > 0 && this.pingTime !== t4 && S.getInstance().throwEvent(r2.CoreEvents.FAST_DATA_READY);
        } catch (t4) {
          a2.default.error(r2.CoreTag, "Fastdata response is invalid.");
        }
      }
      setConfiguration(e4) {
        try {
          this.response.configurationOptions = JSON.parse(e4);
        } catch (t4) {
          a2.default.error(r2.CoreTag, "Configuration response is invalid.");
        }
      }
      getFastDataResponse() {
        return this.response;
      }
      getAccountCode() {
        return this.accountCode;
      }
      getRequestNumber() {
        return Math.random();
      }
      reset() {
        this.coreStorage.removeStoredData(), this.coreStorage.removeSession(), this.browserStorage.removeLocal("sessionExpire"), this.browserStorage.removeLocal("viewExpire"), this.browserStorage.removeStorages("accCode"), this.browserStorage.removeStorages("session");
      }
      performRequestToFastData(e4, t4, i4, s4) {
        if (this.options.offline) return;
        t4.timemark = (/* @__PURE__ */ new Date()).getTime(), t4.outputFormat = "json";
        const r3 = "https://".concat(this._fastDataHost).concat(e4).concat(n2.default.toQueryString(t4)), a3 = o.request({ url: r3, method: "GET", timeoutMs: 15e3 });
        this.activeXHRs.add(a3.xhr), a3.promise.then((e5) => {
          this.activeXHRs.delete(a3.xhr), this.options.offline || (a3.xhr.status >= 200 && a3.xhr.status < 400 ? i4(a3.xhr) : s4(a3.xhr));
        }).catch((e5) => {
          this.activeXHRs.delete(a3.xhr), s4(a3.xhr);
        });
      }
      _createConfigurationInterval() {
        this.isUsingLegacy || !this.options.isRefreshLMAConfigurationEnabled() || this._refreshInterval || (this._refreshInterval = setInterval(this.loadConfiguration.bind(this), 1e3 * this.options.refreshLMAConfigurationSeconds()));
      }
      _recreateConfigurationInterval() {
        this._refreshInterval && (clearInterval(this._refreshInterval), this._refreshInterval = void 0), this._createConfigurationInterval();
      }
      _receiveData(e4) {
        this.retries = 0, this.setData(e4.response);
      }
      _receiveConfiguration(e4) {
        this.setConfiguration(e4.response);
      }
      _failedData(e4) {
        a2.default.error(r2.CoreTag, "Fastdata request has failed (attempt ".concat(this.retries + 1, "/").concat(this.MAX_RETRIES, ").")), this._retryTimeout && (clearTimeout(this._retryTimeout), this._retryTimeout = void 0), ++this.retries >= this.MAX_RETRIES ? a2.default.error(r2.CoreTag, "Fastdata request failed after ".concat(this.MAX_RETRIES, " attempts. Giving up.")) : this.retries < 5 ? this._retryTimeout = setTimeout(this._retryDataRequest.bind(this), 5e3) : this._retryTimeout = setTimeout(this._retryDataRequest.bind(this), 6e4);
      }
      _retryDataRequest() {
        const e4 = s3.A.Service.DATA, t4 = { system: this.accountCode, pluginVersion: S.getPluginVersion(), requestNumber: this.getRequestNumber() };
        try {
          a2.default.notice(r2.CoreTag, "Retrying ".concat(e4, " request (attempt ").concat(this.retries + 1, ")")), this.performRequestToFastData(e4, t4, this._receiveData.bind(this), this._failedData.bind(this));
        } catch (i4) {
          a2.default.error(r2.CoreTag, i4);
        }
      }
      _failedConfiguration(e4) {
        a2.default.error(r2.CoreTag, "Configuration request has failed.");
      }
      destroy() {
        this._retryTimeout && (clearTimeout(this._retryTimeout), this._retryTimeout = void 0);
        const e4 = Array.from(this.activeXHRs);
        this.activeXHRs.clear();
        for (const t4 of e4) t4.onload = null, t4.onerror = null, t4.abort();
        this._refreshInterval && (clearInterval(this._refreshInterval), this._refreshInterval = void 0);
      }
    }
    var d = i3(2602);
    class u {
      constructor() {
        this.offline = false, this.host = "lma.npaw.com", this.disableCookies = true, this.forceCookies = false, this.disableStorage = false, this.authToken = void 0, this.authType = "Bearer", this["app.https"] = true, this["lma.refresh.configuration.enabled"] = false, this["lma.refresh.configuration.seconds"] = 300, this["parse.fdsResponseHost"] = null;
      }
      updateOptions(e4) {
        const t4 = new d.A();
        Object.keys(this).forEach((i4) => {
          null == e4[i4] || Object.keys(t4).includes(i4) || (this[i4] = e4[i4]);
        });
      }
      setNpawPluginOptions(e4) {
        Object.keys(this).forEach((t4) => {
          null != e4[t4] && (this[t4] = e4[t4]);
        });
      }
      isRefreshLMAConfigurationEnabled() {
        return this["lma.refresh.configuration.enabled"];
      }
      refreshLMAConfigurationSeconds() {
        return this["lma.refresh.configuration.seconds"];
      }
      getHost() {
        return this.host;
      }
      getFastDataHost() {
        return this.host;
      }
    }
    class h {
      constructor(e4, t4, i4, s4, n3, a3, o2, c2) {
        this.method = r2.Method.GET, this.headers = {}, this.xhr = new XMLHttpRequest(), this.retries = 0, this.hadBody = false, this.isHttps = e4, this.host = t4, this.service = i4, this.method = s4, this.params = n3, this.expirationManager = c2, this.onSuccessCallback = a3, this.onFailCallback = o2;
      }
      performHttps() {
        return this.isHttps;
      }
      getHost() {
        return this.host;
      }
      getService() {
        return this.service;
      }
      getMethod() {
        return this.method;
      }
      getParams() {
        return this.params;
      }
      getBody() {
        return this.body;
      }
      setBody(e4) {
        this.body = e4;
      }
      addHeader(e4, t4) {
        this.headers[e4] = t4;
      }
      getExpirationManager() {
        return this.expirationManager;
      }
      getRetries() {
        return this.retries;
      }
      send(e4, t4) {
        if (this.params.timemark = Date.now(), this.params.sessionRoot = S.getInstance().getFastDataSessionToken(), this.params.system = S.getInstance().getFastDataService().getAccountCode(), this.body && (this.hadBody = true), this.method === r2.Method.POST && !this.body) {
          const e5 = {};
          e5.timemark = this.params.timemark, this.params.code && (e5.code = this.params.code), e5.sessionRoot = this.params.sessionRoot, e5.system = this.params.system, e5.sessionId = this.params.sessionId && "" != this.params.sessionId ? this.params.sessionId : S.getInstance().getFastDataSessionToken(), this.body = JSON.stringify(this.params), this.params = e5;
        }
        try {
          this.getUrl();
        } catch (i4) {
        }
        this.xhr.open(this.method, this.getUrl()), this.xhr.onreadystatechange = () => {
          4 === this.xhr.readyState && this.xhr.status >= 200 && this.xhr.status < 400 ? (t4 && t4(), this.expirationManager && this.expirationManager.onRequestSent(), this.onSuccessCallback && this.onSuccessCallback()) : 4 === this.xhr.readyState && (this.retries++, !this.hadBody && this.method === r2.Method.POST && this.body && (this.params = JSON.parse(this.body), this.body = void 0), e4(), this.onFailCallback && this.onFailCallback());
        };
        for (const s4 in this.headers) this.xhr.setRequestHeader(s4, this.headers[s4]);
        this.method === r2.Method.POST && this.body && !this.headers["Content-Type"] && this.xhr.setRequestHeader("Content-Type", "text/plain"), this.xhr.send(this.body);
      }
      asyncSend() {
        return e4 = this, i4 = function* () {
          return new Promise((e5, t5) => {
            this.send(t5, e5);
          });
        }, new ((t4 = void 0) || (t4 = Promise))(function(s4, n3) {
          function r3(e5) {
            try {
              o2(i4.next(e5));
            } catch (t5) {
              n3(t5);
            }
          }
          function a3(e5) {
            try {
              o2(i4.throw(e5));
            } catch (t5) {
              n3(t5);
            }
          }
          function o2(e5) {
            var i5;
            e5.done ? s4(e5.value) : (i5 = e5.value, i5 instanceof t4 ? i5 : new t4(function(e6) {
              e6(i5);
            })).then(r3, a3);
          }
          o2((i4 = i4.apply(e4, [])).next());
        });
        var e4, t4, i4;
      }
      abort() {
        this.xhr && (this.xhr.onreadystatechange = null, this.xhr.abort());
      }
      toLocalStorageString() {
        const e4 = {}, t4 = this.service.split("/");
        e4.request = t4[t4.length - 1], e4.unixtime = this.params.timemark;
        for (const i4 in this.params) void 0 !== this.params[i4] && (e4[i4] = "sessionId" === i4 || "sessionRoot" === i4 ? "" : "code" === i4 ? "CODE_PLACEHOLDER" : this.params[i4]);
        return JSON.stringify(e4);
      }
      getUrl() {
        return "".concat(this.isHttps ? "https" : "http", "://").concat(this.host).concat(this.service).concat(n2.default.toQueryString(this.params));
      }
    }
    class p {
      constructor(e4) {
        this.freshRequests = [], this.retryRequests = [], this.activeRequests = /* @__PURE__ */ new Set(), this.isProcessing = false, this.destroyed = false, this.pendingAfterProcessing = false, this.retryInterval = null, this.retryAttemptCount = 0, this.baseRetryDelay = 5e3, this.maxRetryAttempts = 25, this.fixedRetryAttempts = 10, this.retryServices = e4.retryServices, this.maxRetryRequests = e4.maxRetryRequests, this.onSuccess = e4.onSuccess, this.onFail = e4.onFail;
      }
      enqueue(e4) {
        this.destroyed || (this.freshRequests.push(e4), this.isProcessing ? this.pendingAfterProcessing = true : this.process());
      }
      destroy() {
        this.destroyed = true, this._clearRetryInterval();
        const e4 = Array.from(this.activeRequests);
        this.activeRequests.clear();
        for (const i4 of e4) try {
          i4.abort();
        } catch (t4) {
        }
        this.freshRequests = [], this.retryRequests = [];
      }
      process() {
        return e4 = this, i4 = function* () {
          if (!this.destroyed && !this.isProcessing) {
            this.isProcessing = true;
            try {
              const i5 = this.retryRequests.splice(0, this.retryRequests.length), s4 = this.freshRequests.splice(0, this.freshRequests.length), n3 = [];
              let r3 = false;
              for (const t5 of i5) {
                if (this.destroyed) return;
                if (r3) n3.push(t5);
                else try {
                  this.activeRequests.add(t5), yield t5.asyncSend(), this.activeRequests.delete(t5);
                  const e5 = t5._appSuccessCallback;
                  e5 && e5(), this.onSuccess(t5);
                } catch (e5) {
                  this.activeRequests.delete(t5), r3 = true, n3.push(t5), this.onFail(t5);
                }
              }
              for (const e5 of s4) {
                if (this.destroyed) return;
                try {
                  this.activeRequests.add(e5), yield e5.asyncSend(), this.activeRequests.delete(e5);
                  const t5 = e5._appSuccessCallback;
                  t5 && t5(), this.onSuccess(e5);
                } catch (t5) {
                  if (this.activeRequests.delete(e5), this.onFail(e5), this.isRetryable(e5)) n3.push(e5);
                  else {
                    const t6 = e5._appFailCallback;
                    t6 && t6();
                  }
                }
              }
              if (n3.length) {
                const e5 = n3.slice(-this.maxRetryRequests);
                e5.sort((e6, t5) => {
                  var i6, s5, n4, r4;
                  return (null !== (s5 = null === (i6 = e6.getParams()) || void 0 === i6 ? void 0 : i6.timemark) && void 0 !== s5 ? s5 : 0) - (null !== (r4 = null === (n4 = t5.getParams()) || void 0 === n4 ? void 0 : n4.timemark) && void 0 !== r4 ? r4 : 0);
                }), this.retryRequests.push(...e5);
              }
            } finally {
              this.isProcessing = false, !this.destroyed && this.pendingAfterProcessing && (this.pendingAfterProcessing = false, this.freshRequests.length > 0 && this.process());
            }
            !this.destroyed && this.retryRequests.length > 0 ? this._scheduleRetryProcessing() : this._clearRetryInterval();
          }
        }, new ((t4 = void 0) || (t4 = Promise))(function(s4, n3) {
          function r3(e5) {
            try {
              o2(i4.next(e5));
            } catch (t5) {
              n3(t5);
            }
          }
          function a3(e5) {
            try {
              o2(i4.throw(e5));
            } catch (t5) {
              n3(t5);
            }
          }
          function o2(e5) {
            var i5;
            e5.done ? s4(e5.value) : (i5 = e5.value, i5 instanceof t4 ? i5 : new t4(function(e6) {
              e6(i5);
            })).then(r3, a3);
          }
          o2((i4 = i4.apply(e4, [])).next());
        });
        var e4, t4, i4;
      }
      isRetryable(e4) {
        const t4 = e4.getService();
        return this.retryServices.includes(t4);
      }
      _scheduleRetryProcessing() {
        if (this.retryInterval || 0 === this.retryRequests.length || this.destroyed) return;
        if (this.retryAttemptCount >= this.maxRetryAttempts) return void this._flushRetryQueue();
        const e4 = this._calculateRetryDelay();
        this.retryInterval = setTimeout(() => {
          this.retryInterval = null, this.destroyed ? this._clearRetryInterval() : (this.retryAttemptCount++, this.retryAttemptCount >= this.maxRetryAttempts ? this._flushRetryQueue() : this.process());
        }, e4);
      }
      _calculateRetryDelay() {
        if (this.retryAttemptCount < this.fixedRetryAttempts) return this.baseRetryDelay;
        const e4 = this.retryAttemptCount - this.fixedRetryAttempts, t4 = this.baseRetryDelay * Math.pow(2, e4);
        return Math.min(t4, 12e4);
      }
      _clearRetryInterval() {
        this.retryInterval && (clearTimeout(this.retryInterval), this.retryInterval = null), this.retryAttemptCount = 0;
      }
      _flushRetryQueue() {
        0 !== this.retryRequests.length && (this.retryRequests.forEach((e4) => {
          const t4 = e4._appFailCallback;
          t4 && t4(), this.onFail(e4);
        }), this.retryRequests = [], this.retryInterval && (clearTimeout(this.retryInterval), this.retryInterval = null), this.retryAttemptCount = 0);
      }
    }
    const g = [s3.A.Service.START, s3.A.Service.INIT, s3.A.Service.JOIN, s3.A.Service.STOP, s3.A.Service.ERROR, s3.A.Service.AD_ERROR, s3.A.Service.SESSION_START, s3.A.Service.SESSION_STOP, s3.A.Service.EVENT, s3.A.Service.NAV];
    class f {
      constructor(e4, t4, i4) {
        this.databaseSendingInterval = 12e4, this.isDestroyed = false, this.servicesToWait = [s3.A.Service.INIT, s3.A.Service.START], this.sentStart = false, this.options = e4, this.coreStorage = t4, this.fastDataService = i4, this.requestQueue = new p({ retryServices: g, maxRetryRequests: 25, onSuccess: (e5) => {
          this.isDestroyed || (this.servicesToWait.includes(e5.getService()) && (this.sentStart = true), this.timeOfLastSentRequest = (/* @__PURE__ */ new Date()).getTime(), this.coreStorage.setDataTime(this.timeOfLastSentRequest.toString()));
        }, onFail: (e5) => {
        } });
      }
      destroy() {
        this.isDestroyed = true, this.requestQueue.destroy(), this.timeWhenLastSentFromDatabase = (/* @__PURE__ */ new Date()).getTime();
      }
      send(e4, t4, i4, n3, o2, c2) {
        var l2;
        if (this.isDestroyed) return;
        const d2 = g.includes(e4), u2 = new h(null === (l2 = this.options["app.https"]) || void 0 === l2 || l2, this.coreStorage.getHost(), e4, t4, null != i4 ? i4 : {}, d2 ? void 0 : n3, d2 ? void 0 : o2, c2);
        d2 && (n3 || o2) && (u2._appSuccessCallback = n3, u2._appFailCallback = o2);
        const p2 = e4 === s3.A.Service.CDN;
        void 0 === this.options.authToken || void 0 === this.options.authType || p2 || (a2.default.verbose(r2.AnalyticsTag, "Adding Authorization header with type " + this.options.authType), u2.addHeader("Authorization", this.options.authType + " " + this.options.authToken)), this.requestQueue.enqueue(u2);
      }
      getTimeOfLastSentRequest() {
        return this.timeOfLastSentRequest;
      }
      wasStartSent() {
        return this.sentStart;
      }
    }
    class m {
      constructor(e4, t4, i4) {
        this.prefix = "npaw", this.disableCookies = e4, this.forceCookies = t4, this.disabled = i4;
      }
      updateStorageOptions(e4, t4, i4) {
        this.disableCookies = e4, this.forceCookies = t4, this.disabled = i4;
      }
      isEnabled() {
        if (this.disabled) return false;
        let e4 = true;
        if (!this.forceCookies) try {
          localStorage.setItem(this.prefix + ".test", "true"), localStorage.removeItem(this.prefix + ".test");
        } catch (t4) {
          e4 = false;
        }
        return e4;
      }
      setLocal(e4, t4) {
        if (!this.disabled) try {
          !this.forceCookies && ("undefined" != typeof localStorage && localStorage || this.disableCookies) ? "undefined" != typeof localStorage && localStorage && localStorage.setItem(this.prefix + "." + e4, t4) : this._setCookie(this.prefix + ".local." + e4, t4);
        } catch (i4) {
          a2.default.debug(r2.CoreTag, "App Analytics needs localStorage or cookies, not supported by your browser.");
        }
      }
      getLocal(e4) {
        if (!this.disabled) return this._localGetRemove("getItem", "_getCookie", e4);
      }
      removeLocal(e4) {
        if (!this.disabled) return this._localGetRemove("removeItem", "_removeCookie", e4);
      }
      _localGetRemove(e4, t4, i4) {
        try {
          if (this.forceCookies || !("undefined" != typeof localStorage && localStorage || this.disableCookies)) return this[t4](this.prefix + ".local." + i4);
          if ("undefined" != typeof localStorage && localStorage) return localStorage[e4](this.prefix + "." + i4);
        } catch (s4) {
          a2.default.debug(r2.CoreTag, "App Analytics needs localStorage or cookies, not supported by your browser.");
        }
      }
      setSession(e4, t4) {
        if (!this.disabled) try {
          !this.forceCookies && ("undefined" != typeof sessionStorage && sessionStorage || this.disableCookies) ? "undefined" != typeof sessionStorage && sessionStorage && sessionStorage.setItem(this.prefix + "." + e4, t4) : this._setCookie(this.prefix + ".session." + e4, t4);
        } catch (i4) {
          a2.default.debug(r2.CoreTag, "App Analytics needs sessionStorage or cookies, not supported by your browser.");
        }
      }
      getSession(e4) {
        if (!this.disabled) return this._sessionGetRemove("getItem", "_getCookie", e4);
      }
      removeSession(e4) {
        if (!this.disabled) return this._sessionGetRemove("removeItem", "_removeCookie", e4);
      }
      _sessionGetRemove(e4, t4, i4) {
        try {
          if (this.forceCookies || !("undefined" != typeof sessionStorage && sessionStorage || this.disableCookies)) return this[t4](this.prefix + ".session." + i4);
          if ("undefined" != typeof sessionStorage && sessionStorage) return sessionStorage[e4](this.prefix + "." + i4);
        } catch (s4) {
          a2.default.debug(r2.CoreTag, "App Analytics needs sessionStorage or cookies, not supported by your browser.");
        }
      }
      getStorages(e4) {
        if (!this.disabled) return this.getSession(e4) || this.getLocal(e4);
      }
      setStorages(e4, t4) {
        this.disabled || (this.setSession(e4, t4), this.setLocal(e4, t4));
      }
      removeStorages(e4) {
        this.disabled || (this.removeSession(e4), this.removeLocal(e4));
      }
      _setCookie(e4, t4) {
        if ("undefined" != typeof document) {
          let i4 = ";";
          "undefined" != typeof location && (i4 += "domain=" + location.host.split(".").reverse().splice(0, 2).reverse().join(".") + ";path=/;"), document.cookie = e4 + "=" + t4 + i4;
        }
      }
      _getCookie(e4) {
        if ("undefined" != typeof document) {
          let t4 = e4 + "=", i4 = decodeURIComponent(document.cookie).split(";");
          for (let e5 = 0; e5 < i4.length; e5++) {
            let s4 = i4[e5];
            for (; " " === s4.charAt(0); ) s4 = s4.substring(1);
            if (0 === s4.indexOf(t4)) return s4.substring(t4.length, s4.length);
          }
        }
        return null;
      }
      _removeCookie(e4) {
        this._setCookie(e4, "");
      }
    }
    class v {
      constructor(e4, t4) {
        this.options = e4, this.browserStorage = t4;
      }
      isEnabled() {
        return this.browserStorage.isEnabled();
      }
      setLocal(e4, t4) {
        this.browserStorage.setLocal(e4, t4);
      }
      getLocal(e4) {
        return this.browserStorage.getLocal(e4);
      }
      removeLocal(e4) {
        this.browserStorage.removeLocal(e4);
      }
      getHost() {
        let e4 = this.options.getHost();
        const t4 = S.getInstance().getFastDataService();
        return !S.getInstance().isUsingLegacy() && t4 && t4.getFastDataResponse() && t4.getFastDataResponse().host ? e4 = t4.getFastDataResponse().host : S.getInstance().isUsingLegacy() && S.getInstance().getLegacyFastDataHost() && (e4 = S.getInstance().getLegacyFastDataHost()), e4;
      }
      getSession() {
        let e4 = this.browserStorage.getStorages("session");
        if ("undefined" === e4 && (e4 = void 0), !e4) {
          const i4 = this.getStoredData();
          if (i4) try {
            e4 = JSON.parse(i4).q.c;
          } catch (t4) {
          }
        }
        return e4;
      }
      getStorageHost() {
        let e4 = null;
        const t4 = this.getStoredData();
        if (t4) try {
          e4 = JSON.parse(t4).q.h;
        } catch (i4) {
        }
        return e4;
      }
      getLocalAccountCode() {
        return this.browserStorage.getLocal("accCode");
      }
      getSessionAccountCode() {
        return this.browserStorage.getSession("accCode");
      }
      getAppAnalyticsRegisteredProperties() {
        return this.browserStorage.getLocal("appAnalyticsRegisteredProperties");
      }
      setAppAnalyticsRegisteredProperties(e4) {
        this.browserStorage.setLocal("appAnalyticsRegisteredProperties", e4);
      }
      removeAppAnalyticsRegisteredProperties() {
        this.browserStorage.removeLocal("appAnalyticsRegisteredProperties");
      }
      getDataTime() {
        return this.browserStorage.getStorages("dataTime");
      }
      setDataTime(e4) {
        this.browserStorage.setStorages("dataTime", e4);
      }
      getLastActive() {
        let e4;
        return e4 = void 0 === this.browserStorage.getLocal("lastactive") ? 0 : Number(this.browserStorage.getLocal("lastactive")), e4;
      }
      setLastActive(e4) {
        this.browserStorage.setLocal("lastactive", e4);
      }
      removeLastActive() {
        this.browserStorage.removeLocal("lastactive");
      }
      setSession(e4) {
        this.browserStorage.setStorages("session", e4);
      }
      removeSession() {
        this.browserStorage.removeStorages("session");
      }
      getSessionExpire() {
        return 1e3 * Number(this.browserStorage.getLocal("sessionExpire"));
      }
      getStoredData() {
        return this.browserStorage.getStorages("data");
      }
      setStoredData(e4) {
        this.browserStorage.setStorages("data", e4);
      }
      removeStoredData() {
        this.browserStorage.removeStorages("data");
      }
      getStorages(e4) {
        return t4 = this, s4 = function* () {
          return this.browserStorage.getStorages(e4);
        }, new ((i4 = void 0) || (i4 = Promise))(function(e5, n3) {
          function r3(e6) {
            try {
              o2(s4.next(e6));
            } catch (t5) {
              n3(t5);
            }
          }
          function a3(e6) {
            try {
              o2(s4.throw(e6));
            } catch (t5) {
              n3(t5);
            }
          }
          function o2(t5) {
            var s5;
            t5.done ? e5(t5.value) : (s5 = t5.value, s5 instanceof i4 ? s5 : new i4(function(e6) {
              e6(s5);
            })).then(r3, a3);
          }
          o2((s4 = s4.apply(t4, [])).next());
        });
        var t4, i4, s4;
      }
    }
    var y = i3(61), T = i3(9907);
    class S {
      static getInstance(e4, t4, i4) {
        return this._instance && !i4 || (this._instance = new S(e4 || "", t4)), this._instance;
      }
      constructor(e4, t4) {
        var i4, s4;
        if (this.options = new u(), this.sendingOffline = false, this.isDestroyed = false, this.usingLegacy = false, this.commonVariables = /* @__PURE__ */ new Map(), this.registeredPeriodicPushes = /* @__PURE__ */ new Map(), this.coreEventListeners = [], this.pluginOptions = t4, this.pluginOptions) {
          this.pluginOptions.host && this.options.setNpawPluginOptions({ host: this.pluginOptions.host });
          const e5 = "true" === T.env.IS_STANDALONE;
          this.usingLegacy = e5 && void 0 !== (null === (s4 = null === (i4 = this.pluginOptions) || void 0 === i4 ? void 0 : i4.legacyPlugin) || void 0 === s4 ? void 0 : s4.viewTransform);
        }
        this.browserStorage = new m(this.options.disableCookies, this.options.forceCookies, this.options.disableStorage), this.coreStorage = new v(this.options, this.browserStorage), this.fastDataService = new l(this.options, e4, this.coreStorage, this.browserStorage, this.pluginOptions), this.fastDataService.init(), this.nqsService = new f(this.options, this.coreStorage, this.fastDataService), this.deleteOldOfflineEntries();
      }
      destroy() {
        this.unregisterAllPeriodicPushes(), this.commonVariables.clear(), this.fastDataService.destroy(), this.nqsService.destroy(), this.isDestroyed = true;
      }
      static getPluginVersion() {
        const e4 = T.env.NWF || "";
        return "7.3.21".concat("true" === T.env.IS_STANDALONE ? "-balancer" : "").concat(e4, "-js-sdk");
      }
      isUsingLegacy() {
        return this.usingLegacy;
      }
      wasStartSent() {
        var e4, t4, i4, s4, n3, r3;
        return this.isUsingLegacy() ? (null === (t4 = null === (e4 = this.pluginOptions) || void 0 === e4 ? void 0 : e4.legacyPlugin) || void 0 === t4 ? void 0 : t4._comm) && (null === (s4 = null === (i4 = this.pluginOptions) || void 0 === i4 ? void 0 : i4.legacyPlugin) || void 0 === s4 ? void 0 : s4._comm.transforms) ? !(null === (r3 = null === (n3 = this.pluginOptions) || void 0 === n3 ? void 0 : n3.legacyPlugin) || void 0 === r3 ? void 0 : r3._comm.transforms[0]._isBusy) : void 0 : this.nqsService.wasStartSent();
      }
      setLegacyPlugin(e4) {
        var t4, i4;
        if (this.pluginOptions) {
          this.pluginOptions.legacyPlugin = e4;
          const s4 = "true" === T.env.IS_STANDALONE;
          this.usingLegacy = s4 && void 0 !== (null === (i4 = null === (t4 = this.pluginOptions) || void 0 === t4 ? void 0 : t4.legacyPlugin) || void 0 === i4 ? void 0 : i4.viewTransform);
        }
      }
      setActiveSwitchingOnLegacy(e4) {
        e4 && this.pluginOptions && this.pluginOptions.legacyPlugin && this.pluginOptions.legacyPlugin.options && (this.pluginOptions.legacyPlugin.options["content.cdn"] = "ACTVSWIT");
      }
      getViewCode() {
        var e4, t4, i4, s4;
        return null === (s4 = null === (i4 = null === (t4 = null === (e4 = this.pluginOptions) || void 0 === e4 ? void 0 : e4.legacyPlugin) || void 0 === t4 ? void 0 : t4.viewTransform) || void 0 === i4 ? void 0 : i4.getViewCode) || void 0 === s4 ? void 0 : s4.call(i4);
      }
      getLegacyFastDataHost() {
        var e4, t4, i4, s4;
        const n3 = null === (s4 = null === (i4 = null === (t4 = null === (e4 = this.pluginOptions) || void 0 === e4 ? void 0 : e4.legacyPlugin) || void 0 === t4 ? void 0 : t4.viewTransform) || void 0 === i4 ? void 0 : i4.response) || void 0 === s4 ? void 0 : s4.host;
        return "string" != typeof n3 ? n3 : n3.replace(/^https?:\/\//i, "");
      }
      setOptions(e4) {
        this.options.updateOptions(e4), this.browserStorage.updateStorageOptions(this.options.disableCookies, this.options.forceCookies, this.options.disableStorage), this.fastDataService.updateOptions(e4);
      }
      getOptions() {
        return this.options;
      }
      getCoreStorage() {
        return this.coreStorage;
      }
      registerCommonVariable(e4, t4, i4) {
        var s4, n3;
        this.commonVariables.has(e4) ? null === (s4 = this.commonVariables.get(e4)) || void 0 === s4 || s4.set(t4, i4) : (this.commonVariables.set(e4, /* @__PURE__ */ new Map()), null === (n3 = this.commonVariables.get(e4)) || void 0 === n3 || n3.set(t4, i4));
      }
      unregisterCommonVariable(e4, t4) {
        var i4;
        null === (i4 = this.commonVariables.get(e4)) || void 0 === i4 || i4.delete(t4);
      }
      getCommonVariable(e4, t4) {
        var i4;
        return null === (i4 = this.commonVariables.get(e4)) || void 0 === i4 ? void 0 : i4.get(t4);
      }
      getFastDataService() {
        return this.fastDataService;
      }
      getFastDataSessionToken() {
        return this.fastDataService.getSession();
      }
      getFastDataSessionHost() {
        return this.coreStorage.getHost();
      }
      refreshSessionToken() {
        return this.usingLegacy ? void 0 : this.fastDataService.refreshSessionToken();
      }
      isSessionTokenExpired() {
        var e4;
        const t4 = (/* @__PURE__ */ new Date()).getTime();
        return !this.usingLegacy && t4 - (null !== (e4 = this.nqsService.getTimeOfLastSentRequest()) && void 0 !== e4 ? e4 : t4) > 1e3 * this.fastDataService.getSessionExpireTime();
      }
      pushData(e4, t4, i4, s4, n3, r3) {
        this.handleDataToSend(e4, t4, i4, s4, n3, r3);
      }
      pushPeriodicDataFromCallback(e4, t4, i4, s4, n3, r3, a3, o2, c2) {
        const l2 = setInterval(() => {
          const t5 = r3();
          t5 && this.handleDataToSend(e4, i4, n3, t5, a3, o2, c2);
        }, s4 < 1e3 ? 1e3 : s4);
        this.registeredPeriodicPushes.has(t4) ? (clearInterval(this.registeredPeriodicPushes.get(t4)), this.registeredPeriodicPushes.set(t4, l2)) : this.registeredPeriodicPushes.set(t4, l2);
      }
      unregisterPeriodicPush(e4) {
        clearInterval(this.registeredPeriodicPushes.get(e4)), this.registeredPeriodicPushes.delete(e4);
      }
      unregisterAllPeriodicPushes() {
        if (0 === this.registeredPeriodicPushes.size) return;
        a2.default.debug(r2.CoreTag, "Unregistering ".concat(this.registeredPeriodicPushes.size, " periodic pushes"));
        const e4 = Array.from(this.registeredPeriodicPushes.keys());
        for (const t4 of e4) clearInterval(this.registeredPeriodicPushes.get(t4)), this.registeredPeriodicPushes.delete(t4);
        a2.default.debug(r2.CoreTag, "Finished unregistering all pushes");
      }
      deleteOldOfflineEntries() {
        var e4, t4, i4, s4, n3, o2;
        const c2 = null !== (t4 = null === (e4 = this.coreStorage.getLocal("offlineViews")) || void 0 === e4 ? void 0 : e4.split(",")) && void 0 !== t4 ? t4 : [];
        for (const d2 of c2) {
          const e5 = null !== (s4 = null === (i4 = this.coreStorage.getLocal("offlineViews." + d2)) || void 0 === i4 ? void 0 : i4.split(",")) && void 0 !== s4 ? s4 : [], t5 = 2592e6;
          if (e5.length > 0) try {
            const i5 = null !== (n3 = JSON.parse("[" + e5 + "]")[0]) && void 0 !== n3 ? n3 : {}, s5 = null !== (o2 = i5.unixtime) && void 0 !== o2 ? o2 : i5.timemark;
            "number" != typeof s5 ? (a2.default.debug(r2.CoreTag, "Deleting offline view ".concat(d2, " with invalid timestamp")), this.deleteViewDataFromLocalStorage(d2)) : Date.now() - s5 > t5 && (a2.default.debug(r2.CoreTag, "Deleting offline view ".concat(d2, " (age: ").concat(Math.floor((Date.now() - s5) / 864e5), " days)")), this.deleteViewDataFromLocalStorage(d2));
          } catch (l2) {
            a2.default.warn(r2.CoreTag, "Error parsing old offline entries, deleting view data from local storage:", l2), this.deleteViewDataFromLocalStorage(d2);
          }
        }
      }
      sendOfflineEvents() {
        var e4, t4, i4, n3, o2;
        return i4 = this, o2 = function* () {
          if (this.options.offline) a2.default.notice(r2.AnalyticsTag, "Unable to send offline events because offline option is enabled");
          else if (!this.sendingOffline) {
            this.sendingOffline = true;
            try {
              let i5 = 15, n4 = false;
              for (; !n4 && i5-- > 0; ) {
                const e5 = this.getFastDataSessionToken();
                "" === e5 || "OFFLINE" === e5 ? yield new Promise((e6) => setTimeout(e6, 100)) : n4 = true;
              }
              if (!n4) return void a2.default.warn(r2.CoreTag, "Cannot send offline events: no valid session token after waiting");
              const o3 = this.getFastDataSessionToken();
              if (!o3 || "" === o3 || "OFFLINE" === o3) return void a2.default.warn(r2.CoreTag, "Session token became invalid during wait");
              const c2 = (null !== (t4 = null === (e4 = this.coreStorage.getLocal("offlineViews")) || void 0 === e4 ? void 0 : e4.split(",")) && void 0 !== t4 ? t4 : []).map((e5) => new Promise((t5) => {
                var i6;
                let n5 = null !== (i6 = this.coreStorage.getLocal("offlineViews." + e5)) && void 0 !== i6 ? i6 : "";
                if (n5 = n5.replace(/CODE_PLACEHOLDER/g, o3 + "_" + e5.split("_")[1]), n5.length > 0) {
                  const i7 = new h(true, this.coreStorage.getHost(), s3.A.Service.OFFLINE_EVENTS, r2.Method.POST, { code: o3 + "_" + e5.split("_")[1] }, () => {
                    this.deleteViewDataFromLocalStorage(e5), t5();
                  }, () => t5());
                  i7.setBody("[" + n5 + "]"), i7.send(function() {
                  });
                } else t5();
              }));
              yield Promise.all(c2);
            } finally {
              this.sendingOffline = false;
            }
          }
        }, new ((n3 = void 0) || (n3 = Promise))(function(e5, t5) {
          function s4(e6) {
            try {
              a3(o2.next(e6));
            } catch (i5) {
              t5(i5);
            }
          }
          function r3(e6) {
            try {
              a3(o2.throw(e6));
            } catch (i5) {
              t5(i5);
            }
          }
          function a3(t6) {
            var i5;
            t6.done ? e5(t6.value) : (i5 = t6.value, i5 instanceof n3 ? i5 : new n3(function(e6) {
              e6(i5);
            })).then(s4, r3);
          }
          a3((o2 = o2.apply(i4, [])).next());
        });
      }
      deleteViewDataFromLocalStorage(e4) {
        var t4, i4;
        this.coreStorage.removeLocal("offlineViews." + e4);
        const s4 = null !== (i4 = null === (t4 = this.coreStorage.getLocal("offlineViews")) || void 0 === t4 ? void 0 : t4.split(",")) && void 0 !== i4 ? i4 : [], n3 = s4.indexOf(e4);
        -1 != n3 && s4.splice(n3, 1), this.coreStorage.setLocal("offlineViews", s4.toString());
      }
      handleDataToSend(e4, t4, i4, n3, r3, a3, o2) {
        if (!this.isDestroyed) switch (e4) {
          case y.default.Consumer.NQS:
            this.nqsService.send(t4, i4, n3, r3, a3, o2);
            break;
          case y.default.Consumer.PERSISTENT:
            if (void 0 !== r3 && r3(), t4 === s3.A.Service.VIDEO_PLUGIN_LOGS) break;
            if (t4 === s3.A.Service.INIT) break;
            n3.timemark = Date.now();
            const e5 = new h(this.options["app.https"], "", t4, i4, n3, r3, a3), c2 = this.coreStorage.getLocal("offlineViews");
            if (c2) {
              const e6 = c2.split(",");
              e6.includes(n3.code) || (e6.push(n3.code), this.coreStorage.setLocal("offlineViews", e6.toString()));
            } else this.coreStorage.setLocal("offlineViews", n3.code);
            const l2 = this.coreStorage.getLocal("offlineViews." + n3.code);
            if (l2) {
              const t5 = l2.split(",");
              t5.push(e5.toLocalStorageString()), this.coreStorage.setLocal("offlineViews." + n3.code, t5.toString());
            } else this.coreStorage.setLocal("offlineViews." + n3.code, e5.toLocalStorageString());
            break;
          case y.default.Consumer.BLACK_HOLE:
            void 0 !== r3 && r3();
        }
      }
      subscribeListener(e4) {
        this.coreEventListeners.push(e4);
      }
      throwEvent(e4) {
        if (!this.isDestroyed) for (const i4 of this.coreEventListeners) try {
          i4(e4);
        } catch (t4) {
          a2.default.error(r2.CoreTag, "Error executing core event listener:", t4);
        }
      }
    }
  }, 7937(e3, t3, i3) {
    var s3 = i3(1129);
    s3.DOMImplementation, s3.XMLSerializer, t3.DOMParser = i3(8633).DOMParser;
  }, 7939(e3) {
    e3.exports = { MP4: "MP4", MPEG2: "TS", CMF: "CMF" };
  }, 7991(e3, t3) {
    t3.byteLength = function(e4) {
      var t4 = o(e4), i4 = t4[0], s4 = t4[1];
      return 3 * (i4 + s4) / 4 - s4;
    }, t3.toByteArray = function(e4) {
      var t4, i4, r3, a3 = o(e4), c2 = a3[0], l2 = a3[1], d = new n2(3 * (c2 + (r3 = l2)) / 4 - r3), u = 0, h = l2 > 0 ? c2 - 4 : c2;
      for (i4 = 0; i4 < h; i4 += 4) t4 = s3[e4.charCodeAt(i4)] << 18 | s3[e4.charCodeAt(i4 + 1)] << 12 | s3[e4.charCodeAt(i4 + 2)] << 6 | s3[e4.charCodeAt(i4 + 3)], d[u++] = t4 >> 16 & 255, d[u++] = t4 >> 8 & 255, d[u++] = 255 & t4;
      return 2 === l2 && (t4 = s3[e4.charCodeAt(i4)] << 2 | s3[e4.charCodeAt(i4 + 1)] >> 4, d[u++] = 255 & t4), 1 === l2 && (t4 = s3[e4.charCodeAt(i4)] << 10 | s3[e4.charCodeAt(i4 + 1)] << 4 | s3[e4.charCodeAt(i4 + 2)] >> 2, d[u++] = t4 >> 8 & 255, d[u++] = 255 & t4), d;
    }, t3.fromByteArray = function(e4) {
      for (var t4, s4 = e4.length, n3 = s4 % 3, r3 = [], a3 = 16383, o2 = 0, c2 = s4 - n3; o2 < c2; o2 += a3) r3.push(l(e4, o2, o2 + a3 > c2 ? c2 : o2 + a3));
      return 1 === n3 ? (t4 = e4[s4 - 1], r3.push(i3[t4 >> 2] + i3[t4 << 4 & 63] + "==")) : 2 === n3 && (t4 = (e4[s4 - 2] << 8) + e4[s4 - 1], r3.push(i3[t4 >> 10] + i3[t4 >> 4 & 63] + i3[t4 << 2 & 63] + "=")), r3.join("");
    };
    for (var i3 = [], s3 = [], n2 = "undefined" != typeof Uint8Array ? Uint8Array : Array, r2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", a2 = 0; a2 < 64; ++a2) i3[a2] = r2[a2], s3[r2.charCodeAt(a2)] = a2;
    function o(e4) {
      var t4 = e4.length;
      if (t4 % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
      var i4 = e4.indexOf("=");
      return -1 === i4 && (i4 = t4), [i4, i4 === t4 ? 0 : 4 - i4 % 4];
    }
    function c(e4) {
      return i3[e4 >> 18 & 63] + i3[e4 >> 12 & 63] + i3[e4 >> 6 & 63] + i3[63 & e4];
    }
    function l(e4, t4, i4) {
      for (var s4, n3 = [], r3 = t4; r3 < i4; r3 += 3) s4 = (e4[r3] << 16 & 16711680) + (e4[r3 + 1] << 8 & 65280) + (255 & e4[r3 + 2]), n3.push(c(s4));
      return n3.join("");
    }
    s3["-".charCodeAt(0)] = 62, s3["_".charCodeAt(0)] = 63;
  }, 8187(e3, t3, i3) {
    var s3 = i3(1593), n2 = i3(3821);
    const { AnalyticsTag: r2 } = i3(2784), { default: a2 } = i3(7276);
    var o = s3.extend({ constructor: function(e4) {
      this.plugin = e4, this.headerName = "x-cdn";
    }, init: function() {
      var e4 = null;
      this.plugin && (e4 = this.plugin.getAdapter() && this.plugin.getAdapter().getURLToParse() ? this.plugin.getAdapter().getURLToParse() : this.plugin.getResource()), this.plugin && this.plugin.getAdapter() && this.plugin.getAdapter().flags.isStarted && this._request(e4);
    }, done: function(e4) {
      this.emit(o.Events.DONE, e4);
    }, error: function() {
      this.emit(o.Events.ERROR);
    }, _successfulRequest: function(e4) {
      setTimeout(this.init.bind(this), 1e3 * parseInt(this.plugin.options["parse.cdnTTL"]));
      var t4 = e4.getResponseHeaders().split("\n"), i4 = null;
      for (var s4 in t4) {
        var n3 = t4[s4], r3 = n3.indexOf(this.headerName);
        r3 > -1 && (i4 = n3.substring(r3 + this.headerName.length + 1, n3.length - 1).replace(" ", ""));
      }
      this.done(i4);
    }, _failedRequest: function() {
      setTimeout(this.init.bind(this), 1e3 * parseInt(this.plugin.options["parse.cdnTTL"])), a2.warn(r2, "CDN switch detection request failed"), this.error();
    }, _request: function(e4) {
      var t4 = new n2(e4, null, null, { method: "HEAD", cache: true });
      t4.on(n2.Event.SUCCESS, this._successfulRequest.bind(this)), t4.on(n2.Event.ERROR, this._failedRequest.bind(this)), t4.send();
    } }, { Events: { DONE: "done", ERROR: "error" } });
    e3.exports = o;
  }, 8424(e3) {
    e3.exports = { REQUIRED_METADATA_TIMEOUT: 1e4 };
  }, 8461(e3) {
    e3.exports = function(e4) {
      e4["user.email"] = void 0, e4["user.type"] = void 0, e4["user.name"] = void 0, e4["user.obfuscateIp"] = false, e4["user.anonymousId"] = void 0, e4["user.privacyProtocol"] = void 0;
    };
  }, 8472(e3) {
    e3.exports = { HDS: "HDS", HLS: "HLS", MSS: "MSS", DASH: "DASH", RTMP: "RTMP", RTP: "RTP", RTSP: "RTSP", DVB: "DVB", DVBC: "DVB-C", DVBT: "DVB-T", DVBT2: "DVB-T2", MULTICAST: "MULTICAST" };
  }, 8490(e3, t3, i3) {
    var s3 = i3(3948);
    const { default: n2 } = i3(7276), { AnalyticsTag: r2 } = i3(2784);
    var a2 = s3.extend({ constructor: function(e4, t4) {
      this._adapter = e4, this._videoElement = e4.getVideoObject(), this._startedStateCheck = false, this._intervalCheckId = null, this._intervalMilliseconds = t4 || 300;
    }, start: function() {
      var e4 = this._adapter.plugin;
      e4 && e4.getReadyStateMonitorEnabled() && this._videoElement && !this._startedStateCheck && (this._intervalCheckId = setInterval(this.checkStateProperty.bind(this), this._intervalMilliseconds), this._startedStateCheck = true);
    }, stop: function() {
      try {
        this._startedStateCheck && this._intervalCheckId && clearInterval(this._intervalCheckId), this._intervalCheckId = null, this._startedStateCheck = false;
      } catch (e4) {
        n2.error(r2, "Produced error stopping the network monitor");
      }
    }, checkStateProperty: function(e4) {
      try {
        this._videoElement && this._adapter && this._videoElement.readyState && (this._videoElement.readyState > 3 && !this._adapter.flags.isSeeking ? this._adapter.flags.isBuffering ? this.fireBufferEnd({}, "stateMonitor") : this._adapter.flags.isJoined || this.fireJoin({}, "stateMonitor") : this._videoElement.readyState < 4 && !this._adapter.flags.isBuffering && this.fireBufferBegin({}, false, "stateMonitor", true));
      } catch (t4) {
        n2.debug(r2, "Error checking state property:", t4);
      }
    } });
    e3.exports = a2;
  }, 8633(e3, t3, i3) {
    var s3 = i3(525), n2 = i3(1129), r2 = i3(6598), a2 = i3(2133), o = n2.DOMImplementation, c = s3.NAMESPACE, l = a2.ParseError, d = a2.XMLReader;
    function u(e4) {
      return e4.replace(/\r[\n\u0085]/g, "\n").replace(/[\r\u0085\u2028]/g, "\n");
    }
    function h(e4) {
      this.options = e4 || { locator: {} };
    }
    function p() {
      this.cdata = false;
    }
    function g(e4, t4) {
      t4.lineNumber = e4.lineNumber, t4.columnNumber = e4.columnNumber;
    }
    function f(e4, t4, i4) {
      return "string" == typeof e4 ? e4.substr(t4, i4) : e4.length >= t4 + i4 || t4 ? new java.lang.String(e4, t4, i4) + "" : e4;
    }
    function m(e4, t4) {
      e4.currentElement ? e4.currentElement.appendChild(t4) : e4.doc.appendChild(t4);
    }
    h.prototype.parseFromString = function(e4, t4) {
      var i4 = this.options, s4 = new d(), n3 = i4.domBuilder || new p(), a3 = i4.errorHandler, o2 = i4.locator, l2 = i4.xmlns || {}, h2 = /\/x?html?$/.test(t4), g2 = h2 ? r2.HTML_ENTITIES : r2.XML_ENTITIES;
      o2 && n3.setDocumentLocator(o2), s4.errorHandler = (function(e5, t5, i5) {
        if (!e5) {
          if (t5 instanceof p) return t5;
          e5 = t5;
        }
        var s5 = {}, n4 = e5 instanceof Function;
        function r3(t6) {
          var r4 = e5[t6];
          !r4 && n4 && (r4 = 2 == e5.length ? function(i6) {
            e5(t6, i6);
          } : e5), s5[t6] = r4 && function(e6) {
            r4("[xmldom " + t6 + "]	" + e6 + (function(e7) {
              if (e7) return "\n@" + (e7.systemId || "") + "#[line:" + e7.lineNumber + ",col:" + e7.columnNumber + "]";
            })(i5));
          } || function() {
          };
        }
        return i5 = i5 || {}, r3("warning"), r3("error"), r3("fatalError"), s5;
      })(a3, n3, o2), s4.domBuilder = i4.domBuilder || n3, h2 && (l2[""] = c.HTML), l2.xml = l2.xml || c.XML;
      var f2 = i4.normalizeLineEndings || u;
      return e4 && "string" == typeof e4 ? s4.parse(f2(e4), l2, g2) : s4.errorHandler.error("invalid doc source"), n3.doc;
    }, p.prototype = { startDocument: function() {
      this.doc = new o().createDocument(null, null, null), this.locator && (this.doc.documentURI = this.locator.systemId);
    }, startElement: function(e4, t4, i4, s4) {
      var n3 = this.doc, r3 = n3.createElementNS(e4, i4 || t4), a3 = s4.length;
      m(this, r3), this.currentElement = r3, this.locator && g(this.locator, r3);
      for (var o2 = 0; o2 < a3; o2++) {
        e4 = s4.getURI(o2);
        var c2 = s4.getValue(o2), l2 = (i4 = s4.getQName(o2), n3.createAttributeNS(e4, i4));
        this.locator && g(s4.getLocator(o2), l2), l2.value = l2.nodeValue = c2, r3.setAttributeNode(l2);
      }
    }, endElement: function(e4, t4, i4) {
      var s4 = this.currentElement;
      s4.tagName, this.currentElement = s4.parentNode;
    }, startPrefixMapping: function(e4, t4) {
    }, endPrefixMapping: function(e4) {
    }, processingInstruction: function(e4, t4) {
      var i4 = this.doc.createProcessingInstruction(e4, t4);
      this.locator && g(this.locator, i4), m(this, i4);
    }, ignorableWhitespace: function(e4, t4, i4) {
    }, characters: function(e4, t4, i4) {
      if (e4 = f.apply(this, arguments)) {
        if (this.cdata) var s4 = this.doc.createCDATASection(e4);
        else s4 = this.doc.createTextNode(e4);
        this.currentElement ? this.currentElement.appendChild(s4) : /^\s*$/.test(e4) && this.doc.appendChild(s4), this.locator && g(this.locator, s4);
      }
    }, skippedEntity: function(e4) {
    }, endDocument: function() {
      this.doc.normalize();
    }, setDocumentLocator: function(e4) {
      (this.locator = e4) && (e4.lineNumber = 0);
    }, comment: function(e4, t4, i4) {
      e4 = f.apply(this, arguments);
      var s4 = this.doc.createComment(e4);
      this.locator && g(this.locator, s4), m(this, s4);
    }, startCDATA: function() {
      this.cdata = true;
    }, endCDATA: function() {
      this.cdata = false;
    }, startDTD: function(e4, t4, i4) {
      var s4 = this.doc.implementation;
      if (s4 && s4.createDocumentType) {
        var n3 = s4.createDocumentType(e4, t4, i4);
        this.locator && g(this.locator, n3), m(this, n3), this.doc.doctype = n3;
      }
    }, warning: function(e4) {
    }, error: function(e4) {
    }, fatalError: function(e4) {
      throw new l(e4, this.locator);
    } }, "endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function(e4) {
      p.prototype[e4] = function() {
        return null;
      };
    }), t3.DOMParser = h;
  }, 8641(e3, t3, i3) {
    var s3, n2 = i3(1048).hp;
    s3 = () => {
      return e4 = { 851: (e5, t5, i4) => {
        var s4 = i4(771), n3 = s4.getOptions, r2 = s4.setOptions, a2 = i4(463), o = i4(367), c = i4(890);
        e5.exports = { parse: a2, stringify: o, types: c, getOptions: n3, setOptions: r2 };
      }, 463: (e5, t5, i4) => {
        function s4(e6, t6) {
          return (function(e7) {
            if (Array.isArray(e7)) return e7;
          })(e6) || (function(e7, t7) {
            var i5 = null == e7 ? null : "undefined" != typeof Symbol && e7[Symbol.iterator] || e7["@@iterator"];
            if (null != i5) {
              var s5, n3, r3, a3, o2 = [], c2 = true, l2 = false;
              try {
                if (r3 = (i5 = i5.call(e7)).next, 0 === t7) {
                  if (Object(i5) !== i5) return;
                  c2 = false;
                } else for (; !(c2 = (s5 = r3.call(i5)).done) && (o2.push(s5.value), o2.length !== t7); c2 = true) ;
              } catch (d2) {
                l2 = true, n3 = d2;
              } finally {
                try {
                  if (!c2 && null != i5.return && (a3 = i5.return(), Object(a3) !== a3)) return;
                } finally {
                  if (l2) throw n3;
                }
              }
              return o2;
            }
          })(e6, t6) || a2(e6, t6) || (function() {
            throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          })();
        }
        function r2(e6, t6) {
          var i5 = "undefined" != typeof Symbol && e6[Symbol.iterator] || e6["@@iterator"];
          if (!i5) {
            if (Array.isArray(e6) || (i5 = a2(e6)) || t6) {
              i5 && (e6 = i5);
              var s5 = 0, n3 = function() {
              };
              return { s: n3, n: function() {
                return s5 >= e6.length ? { done: true } : { done: false, value: e6[s5++] };
              }, e: function(e7) {
                throw e7;
              }, f: n3 };
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          }
          var r3, o2 = true, c2 = false;
          return { s: function() {
            i5 = i5.call(e6);
          }, n: function() {
            var e7 = i5.next();
            return o2 = e7.done, e7;
          }, e: function(e7) {
            c2 = true, r3 = e7;
          }, f: function() {
            try {
              o2 || null == i5.return || i5.return();
            } finally {
              if (c2) throw r3;
            }
          } };
        }
        function a2(e6, t6) {
          if (e6) {
            if ("string" == typeof e6) return o(e6, t6);
            var i5 = Object.prototype.toString.call(e6).slice(8, -1);
            return "Object" === i5 && e6.constructor && (i5 = e6.constructor.name), "Map" === i5 || "Set" === i5 ? Array.from(e6) : "Arguments" === i5 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i5) ? o(e6, t6) : void 0;
          }
        }
        function o(e6, t6) {
          (null == t6 || t6 > e6.length) && (t6 = e6.length);
          for (var i5 = 0, s5 = new Array(t6); i5 < t6; i5++) s5[i5] = e6[i5];
          return s5;
        }
        var c = i4(771), l = i4(890), d = l.Rendition, u = l.Variant, h = l.SessionData, p = l.Key, g = l.MediaInitializationSection, f = l.DateRange, m = l.SpliceInfo, v = l.MasterPlaylist, y = l.MediaPlaylist, T = l.Segment, S = l.PartialSegment, E = l.PrefetchSegment, b = l.RenditionReport;
        function A(e6) {
          return c.trim(e6, '"');
        }
        function w(e6) {
          var t6 = c.splitAt(e6, ",");
          return { duration: c.toNumber(t6[0]), title: decodeURIComponent(escape(t6[1])) };
        }
        function _(e6) {
          var t6 = c.splitAt(e6, "@");
          return { length: c.toNumber(t6[0]), offset: t6[1] ? c.toNumber(t6[1]) : -1 };
        }
        function I(e6) {
          var t6 = c.splitAt(e6, "x");
          return { width: c.toNumber(t6[0]), height: c.toNumber(t6[1]) };
        }
        function P(e6) {
          var t6 = "ALLOWED-CPC: Each entry must consit of KEYFORMAT and Content Protection Configuration", i5 = e6.split(",");
          0 === i5.length && c.INVALIDPLAYLIST(t6);
          var n3, a3 = [], o2 = r2(i5);
          try {
            for (o2.s(); !(n3 = o2.n()).done; ) {
              var l2 = n3.value, d2 = s4(c.splitAt(l2, ":"), 2), u2 = d2[0], h2 = d2[1];
              u2 && h2 ? a3.push({ format: u2, cpcList: h2.split("/") }) : c.INVALIDPLAYLIST(t6);
            }
          } catch (p2) {
            o2.e(p2);
          } finally {
            o2.f();
          }
          return a3;
        }
        function R(e6) {
          return e6.startsWith('"') ? A(e6) : e6.startsWith("0x") || e6.startsWith("0X") ? c.hexToByteSequence(e6) : c.toNumber(e6);
        }
        function D(e6, t6) {
          t6.IV && e6.compatibleVersion < 2 && (e6.compatibleVersion = 2), (t6.KEYFORMAT || t6.KEYFORMATVERSIONS) && e6.compatibleVersion < 5 && (e6.compatibleVersion = 5);
        }
        function N(e6) {
          var t6, i5, n3, a3 = {}, o2 = r2(c.splitByCommaWithPreservingQuotes(e6));
          try {
            for (o2.s(); !(t6 = o2.n()).done; ) {
              var l2 = t6.value, d2 = s4(c.splitAt(l2, "="), 2), u2 = d2[0], h2 = d2[1], p2 = A(h2);
              switch (u2) {
                case "URI":
                  a3[u2] = p2;
                  break;
                case "START-DATE":
                case "END-DATE":
                  a3[u2] = new Date(p2);
                  break;
                case "IV":
                  a3[u2] = (i5 = p2, 16 !== (n3 = c.hexToByteSequence(i5)).length && c.INVALIDPLAYLIST("IV must be a 128-bit unsigned integer"), n3);
                  break;
                case "BYTERANGE":
                  a3[u2] = _(p2);
                  break;
                case "RESOLUTION":
                  a3[u2] = I(p2);
                  break;
                case "ALLOWED-CPC":
                  a3[u2] = P(p2);
                  break;
                case "END-ON-NEXT":
                case "DEFAULT":
                case "AUTOSELECT":
                case "FORCED":
                case "PRECISE":
                case "CAN-BLOCK-RELOAD":
                case "INDEPENDENT":
                case "GAP":
                  a3[u2] = "YES" === p2;
                  break;
                case "DURATION":
                case "PLANNED-DURATION":
                case "BANDWIDTH":
                case "AVERAGE-BANDWIDTH":
                case "FRAME-RATE":
                case "TIME-OFFSET":
                case "CAN-SKIP-UNTIL":
                case "HOLD-BACK":
                case "PART-HOLD-BACK":
                case "PART-TARGET":
                case "BYTERANGE-START":
                case "BYTERANGE-LENGTH":
                case "LAST-MSN":
                case "LAST-PART":
                case "SKIPPED-SEGMENTS":
                case "SCORE":
                  a3[u2] = c.toNumber(p2);
                  break;
                default:
                  u2.startsWith("SCTE35-") ? a3[u2] = c.hexToByteSequence(p2) : u2.startsWith("X-") ? a3[u2] = R(h2) : ("VIDEO-RANGE" === u2 && "SDR" !== p2 && "HLG" !== p2 && "PQ" !== p2 && c.INVALIDPLAYLIST('VIDEO-RANGE: unknown value "'.concat(p2, '"')), a3[u2] = p2);
              }
            }
          } catch (g2) {
            o2.e(g2);
          } finally {
            o2.f();
          }
          return a3;
        }
        function L() {
          c.INVALIDPLAYLIST("The file contains both media and master playlist tags.");
        }
        function C(e6, t6, i5) {
          var s5, n3 = (s5 = t6.attributes, new d({ type: s5.TYPE, uri: s5.URI, groupId: s5["GROUP-ID"], language: s5.LANGUAGE, assocLanguage: s5["ASSOC-LANGUAGE"], name: s5.NAME, isDefault: s5.DEFAULT, autoselect: s5.AUTOSELECT, forced: s5.FORCED, instreamId: s5["INSTREAM-ID"], characteristics: s5.CHARACTERISTICS, channels: s5.CHANNELS })), a3 = e6[c.camelify(i5)], o2 = (function(e7, t7) {
            var i6, s6 = false, n4 = r2(e7);
            try {
              for (n4.s(); !(i6 = n4.n()).done; ) {
                var a4 = i6.value;
                if (a4.name === t7.name) return "All EXT-X-MEDIA tags in the same Group MUST have different NAME attributes.";
                a4.isDefault && (s6 = true);
              }
            } catch (o3) {
              n4.e(o3);
            } finally {
              n4.f();
            }
            return s6 && t7.isDefault ? "EXT-X-MEDIA A Group MUST NOT have more than one member with a DEFAULT attribute of YES." : "";
          })(a3, n3);
          o2 && c.INVALIDPLAYLIST(o2), a3.push(n3), n3.isDefault && (e6.currentRenditions[c.camelify(i5)] = a3.length - 1);
        }
        function O(e6, t6, i5, s5, n3) {
          var a3, o2 = new u({ uri: i5, bandwidth: t6.BANDWIDTH, averageBandwidth: t6["AVERAGE-BANDWIDTH"], score: t6.SCORE, codecs: t6.CODECS, resolution: t6.RESOLUTION, frameRate: t6["FRAME-RATE"], hdcpLevel: t6["HDCP-LEVEL"], allowedCpc: t6["ALLOWED-CPC"], videoRange: t6["VIDEO-RANGE"], stableVariantId: t6["STABLE-VARIANT-ID"] }), l2 = r2(e6);
          try {
            for (l2.s(); !(a3 = l2.n()).done; ) {
              var d2 = a3.value;
              if ("EXT-X-MEDIA" === d2.name) {
                var h2 = d2.attributes, p2 = h2.TYPE;
                if (p2 && h2["GROUP-ID"] || c.INVALIDPLAYLIST("EXT-X-MEDIA TYPE attribute is REQUIRED."), t6[p2] === h2["GROUP-ID"] && (C(o2, d2, p2), "CLOSED-CAPTIONS" === p2)) {
                  var g2, f2 = r2(o2.closedCaptions);
                  try {
                    for (f2.s(); !(g2 = f2.n()).done; ) {
                      var m2 = g2.value.instreamId;
                      if (m2 && m2.startsWith("SERVICE") && n3.compatibleVersion < 7) {
                        n3.compatibleVersion = 7;
                        break;
                      }
                    }
                  } catch (v2) {
                    f2.e(v2);
                  } finally {
                    f2.f();
                  }
                }
              }
            }
          } catch (v2) {
            l2.e(v2);
          } finally {
            l2.f();
          }
          return (function(e7, t7, i6) {
            for (var s6 = function() {
              var s7 = r3[n4];
              "CLOSED-CAPTIONS" === s7 && "NONE" === e7[s7] ? (i6.isClosedCaptionsNone = true, t7.closedCaptions = []) : e7[s7] && !t7[c.camelify(s7)].some(function(t8) {
                return t8.groupId === e7[s7];
              }) && c.INVALIDPLAYLIST("".concat(s7, " attribute MUST match the value of the GROUP-ID attribute of an EXT-X-MEDIA tag whose TYPE attribute is ").concat(s7, "."));
            }, n4 = 0, r3 = ["AUDIO", "VIDEO", "SUBTITLES", "CLOSED-CAPTIONS"]; n4 < r3.length; n4++) s6();
          })(t6, o2, n3), o2.isIFrameOnly = s5, o2;
        }
        function B(e6, t6) {
          if (e6.method !== t6.method) return false;
          if (e6.uri !== t6.uri) return false;
          if (e6.iv) {
            if (!t6.iv) return false;
            if (e6.iv.length !== t6.iv.length) return false;
            for (var i5 = 0; i5 < e6.iv.length; i5++) if (e6.iv[i5] !== t6.iv[i5]) return false;
          } else if (t6.iv) return false;
          return e6.format === t6.format && e6.formatVersion === t6.formatVersion;
        }
        function k(e6, t6, i5, s5, n3, r3, a3) {
          for (var o2 = new T({ uri: t6, mediaSequenceNumber: n3, discontinuitySequence: r3 }), l2 = false, d2 = false, u2 = i5; u2 <= s5; u2++) {
            var h2 = e6[u2], v2 = h2.name, y2 = h2.value, E2 = h2.attributes;
            if ("EXTINF" === v2) !Number.isInteger(y2.duration) && a3.compatibleVersion < 3 && (a3.compatibleVersion = 3), Math.round(y2.duration) > a3.targetDuration && c.INVALIDPLAYLIST("EXTINF duration, when rounded to the nearest integer, MUST be less than or equal to the target duration"), o2.duration = y2.duration, o2.title = y2.title;
            else if ("EXT-X-BYTERANGE" === v2) a3.compatibleVersion < 4 && (a3.compatibleVersion = 4), o2.byterange = y2;
            else if ("EXT-X-DISCONTINUITY" === v2) o2.parts.length > 0 && c.INVALIDPLAYLIST("EXT-X-DISCONTINUITY must appear before the first EXT-X-PART tag of the Parent Segment."), o2.discontinuity = true;
            else if ("EXT-X-KEY" === v2) o2.parts.length > 0 && c.INVALIDPLAYLIST("EXT-X-KEY must appear before the first EXT-X-PART tag of the Parent Segment."), D(a3, E2), o2.key = new p({ method: E2.METHOD, uri: E2.URI, iv: E2.IV, format: E2.KEYFORMAT, formatVersion: E2.KEYFORMATVERSIONS });
            else if ("EXT-X-MAP" === v2) o2.parts.length > 0 && c.INVALIDPLAYLIST("EXT-X-MAP must appear before the first EXT-X-PART tag of the Parent Segment."), a3.compatibleVersion < 5 && (a3.compatibleVersion = 5), a3.hasMap = true, o2.map = new g({ uri: E2.URI, byterange: E2.BYTERANGE });
            else if ("EXT-X-PROGRAM-DATE-TIME" === v2) o2.programDateTime = y2;
            else if ("EXT-X-DATERANGE" === v2) {
              for (var b2 = {}, A2 = 0, w2 = Object.keys(E2); A2 < w2.length; A2++) {
                var _2 = w2[A2];
                (_2.startsWith("SCTE35-") || _2.startsWith("X-")) && (b2[_2] = E2[_2]);
              }
              o2.dateRange = new f({ id: E2.ID, classId: E2.CLASS, start: E2["START-DATE"], end: E2["END-DATE"], duration: E2.DURATION, plannedDuration: E2["PLANNED-DURATION"], endOnNext: E2["END-ON-NEXT"], attributes: b2 });
            } else if ("EXT-X-CUE-OUT" === v2) o2.markers.push(new m({ type: "OUT", duration: E2 && E2.DURATION || y2 }));
            else if ("EXT-X-CUE-IN" === v2) o2.markers.push(new m({ type: "IN" }));
            else if ("EXT-X-CUE-OUT-CONT" === v2 || "EXT-X-CUE" === v2 || "EXT-OATCLS-SCTE35" === v2 || "EXT-X-ASSET" === v2 || "EXT-X-SCTE35" === v2) o2.markers.push(new m({ type: "RAW", tagName: v2, value: y2 }));
            else if ("EXT-X-PRELOAD-HINT" !== v2 || E2.TYPE) if ("EXT-X-PRELOAD-HINT" === v2 && "PART" === E2.TYPE && d2) c.INVALIDPLAYLIST("Servers should not add more than one EXT-X-PRELOAD-HINT tag with the same TYPE attribute to a Playlist.");
            else if ("EXT-X-PART" !== v2 && "EXT-X-PRELOAD-HINT" !== v2 || E2.URI) {
              if ("EXT-X-PRELOAD-HINT" === v2 && "MAP" === E2.TYPE) l2 && c.INVALIDPLAYLIST("Servers should not add more than one EXT-X-PRELOAD-HINT tag with the same TYPE attribute to a Playlist."), l2 = true, a3.hasMap = true, o2.map = new g({ hint: true, uri: E2.URI, byterange: { length: E2["BYTERANGE-LENGTH"], offset: E2["BYTERANGE-START"] || 0 } });
              else if ("EXT-X-PART" === v2 || "EXT-X-PRELOAD-HINT" === v2 && "PART" === E2.TYPE) {
                "EXT-X-PART" !== v2 || E2.DURATION || c.INVALIDPLAYLIST("EXT-X-PART: DURATION attribute is mandatory"), "EXT-X-PRELOAD-HINT" === v2 && (d2 = true);
                var I2 = new S({ hint: "EXT-X-PRELOAD-HINT" === v2, uri: E2.URI, byterange: "EXT-X-PART" === v2 ? E2.BYTERANGE : { length: E2["BYTERANGE-LENGTH"], offset: E2["BYTERANGE-START"] || 0 }, duration: E2.DURATION, independent: E2.INDEPENDENT, gap: E2.GAP });
                o2.parts.push(I2);
              }
            } else c.INVALIDPLAYLIST("EXT-X-PART / EXT-X-PRELOAD-HINT: URI attribute is mandatory");
            else c.INVALIDPLAYLIST("EXT-X-PRELOAD-HINT: TYPE attribute is mandatory");
          }
          return o2;
        }
        function x(e6, t6, i5, s5, n3, r3, a3) {
          for (var o2 = new E({ uri: t6, mediaSequenceNumber: n3, discontinuitySequence: r3 }), l2 = i5; l2 <= s5; l2++) {
            var d2 = e6[l2], u2 = d2.name, h2 = d2.attributes;
            "EXTINF" === u2 ? c.INVALIDPLAYLIST("A prefetch segment must not be advertised with an EXTINF tag.") : "EXT-X-DISCONTINUITY" === u2 ? c.INVALIDPLAYLIST("A prefetch segment must not be advertised with an EXT-X-DISCONTINUITY tag.") : "EXT-X-PREFETCH-DISCONTINUITY" === u2 ? o2.discontinuity = true : "EXT-X-KEY" === u2 ? (D(a3, h2), o2.key = new p({ method: h2.METHOD, uri: h2.URI, iv: h2.IV, format: h2.KEYFORMAT, formatVersion: h2.KEYFORMATVERSIONS })) : "EXT-X-MAP" === u2 && c.INVALIDPLAYLIST("Prefetch segments must not be advertised with an EXT-X-MAP tag.");
          }
          return o2;
        }
        function M(e6, t6, i5, s5, n3) {
          var r3 = t6.discontinuity, a3 = t6.key, o2 = t6.map, l2 = t6.byterange, d2 = t6.uri;
          if (r3 && (t6.discontinuitySequence = i5 + 1), a3 || (t6.key = s5), o2 || (t6.map = n3), l2 && -1 === l2.offset) {
            var u2 = e6.segments;
            if (u2.length > 0) {
              var h2 = u2[u2.length - 1];
              h2.byterange && h2.uri === d2 ? l2.offset = h2.byterange.offset + h2.byterange.length : c.INVALIDPLAYLIST("If offset of EXT-X-BYTERANGE is not present, a previous Media Segment MUST be a sub-range of the same media resource");
            } else c.INVALIDPLAYLIST("If offset of EXT-X-BYTERANGE is not present, a previous Media Segment MUST appear in the Playlist file");
          }
          return e6.segments.push(t6), [t6.discontinuitySequence, t6.key, t6.map];
        }
        function U(e6, t6) {
          var i5, n3, r3 = s4(-1 === (n3 = (i5 = e6).indexOf(":")) ? [i5.slice(1).trim(), null] : [i5.slice(1, n3).trim(), i5.slice(n3 + 1).trim()], 2), a3 = r3[0], o2 = r3[1], l2 = (function(e7) {
            switch (e7) {
              case "EXTM3U":
              case "EXT-X-VERSION":
                return "Basic";
              case "EXTINF":
              case "EXT-X-BYTERANGE":
              case "EXT-X-DISCONTINUITY":
              case "EXT-X-PREFETCH-DISCONTINUITY":
              case "EXT-X-KEY":
              case "EXT-X-MAP":
              case "EXT-X-PROGRAM-DATE-TIME":
              case "EXT-X-DATERANGE":
              case "EXT-X-CUE-OUT":
              case "EXT-X-CUE-IN":
              case "EXT-X-CUE-OUT-CONT":
              case "EXT-X-CUE":
              case "EXT-OATCLS-SCTE35":
              case "EXT-X-ASSET":
              case "EXT-X-SCTE35":
              case "EXT-X-PART":
              case "EXT-X-PRELOAD-HINT":
                return "Segment";
              case "EXT-X-TARGETDURATION":
              case "EXT-X-MEDIA-SEQUENCE":
              case "EXT-X-DISCONTINUITY-SEQUENCE":
              case "EXT-X-ENDLIST":
              case "EXT-X-PLAYLIST-TYPE":
              case "EXT-X-I-FRAMES-ONLY":
              case "EXT-X-SERVER-CONTROL":
              case "EXT-X-PART-INF":
              case "EXT-X-PREFETCH":
              case "EXT-X-RENDITION-REPORT":
              case "EXT-X-SKIP":
                return "MediaPlaylist";
              case "EXT-X-MEDIA":
              case "EXT-X-STREAM-INF":
              case "EXT-X-I-FRAME-STREAM-INF":
              case "EXT-X-SESSION-DATA":
              case "EXT-X-SESSION-KEY":
                return "MasterPlaylist";
              case "EXT-X-INDEPENDENT-SEGMENTS":
              case "EXT-X-START":
                return "MediaorMasterPlaylist";
              default:
                return "Unknown";
            }
          })(a3);
          if ((function(e7, t7) {
            if ("Segment" === e7 || "MediaPlaylist" === e7) return void 0 === t7.isMasterPlaylist ? void (t7.isMasterPlaylist = false) : void (t7.isMasterPlaylist && L());
            if ("MasterPlaylist" === e7) {
              if (void 0 === t7.isMasterPlaylist) return void (t7.isMasterPlaylist = true);
              false === t7.isMasterPlaylist && L();
            }
          })(l2, t6), "Unknown" === l2) return null;
          "MediaPlaylist" === l2 && "EXT-X-RENDITION-REPORT" !== a3 && "EXT-X-PREFETCH" !== a3 && (t6.hash[a3] && c.INVALIDPLAYLIST("There MUST NOT be more than one Media Playlist tag of each type in any Media Playlist"), t6.hash[a3] = true);
          var d2 = (function(e7, t7) {
            switch (e7) {
              case "EXTM3U":
              case "EXT-X-DISCONTINUITY":
              case "EXT-X-ENDLIST":
              case "EXT-X-I-FRAMES-ONLY":
              case "EXT-X-INDEPENDENT-SEGMENTS":
              case "EXT-X-CUE-IN":
                return [null, null];
              case "EXT-X-VERSION":
              case "EXT-X-TARGETDURATION":
              case "EXT-X-MEDIA-SEQUENCE":
              case "EXT-X-DISCONTINUITY-SEQUENCE":
                return [c.toNumber(t7), null];
              case "EXT-X-CUE-OUT":
                return Number.isNaN(Number(t7)) ? [null, N(t7)] : [c.toNumber(t7), null];
              case "EXT-X-KEY":
              case "EXT-X-MAP":
              case "EXT-X-DATERANGE":
              case "EXT-X-MEDIA":
              case "EXT-X-STREAM-INF":
              case "EXT-X-I-FRAME-STREAM-INF":
              case "EXT-X-SESSION-DATA":
              case "EXT-X-SESSION-KEY":
              case "EXT-X-START":
              case "EXT-X-SERVER-CONTROL":
              case "EXT-X-PART-INF":
              case "EXT-X-PART":
              case "EXT-X-PRELOAD-HINT":
              case "EXT-X-RENDITION-REPORT":
              case "EXT-X-SKIP":
                return [null, N(t7)];
              case "EXTINF":
                return [w(t7), null];
              case "EXT-X-BYTERANGE":
                return [_(t7), null];
              case "EXT-X-PROGRAM-DATE-TIME":
                return [new Date(t7), null];
              default:
                return [t7, null];
            }
          })(a3, o2), u2 = s4(d2, 2);
          return { name: a3, category: l2, value: u2[0], attributes: u2[1] };
        }
        e5.exports = function(e6) {
          var t6 = { version: void 0, isMasterPlaylist: void 0, hasMap: false, targetDuration: 0, compatibleVersion: 1, isClosedCaptionsNone: false, hash: {} }, i5 = (function(e7, t7) {
            var i6;
            return t7.isMasterPlaylist ? i6 = (function(e8, t8) {
              var i7, n3 = new v(), a3 = false, o2 = r2(e8.entries());
              try {
                for (o2.s(); !(i7 = o2.n()).done; ) {
                  var l2 = s4(i7.value, 2), d2 = l2[0], u2 = l2[1], g2 = u2.name, f2 = u2.value, m2 = u2.attributes;
                  if ("EXT-X-VERSION" === g2) n3.version = f2;
                  else if ("EXT-X-STREAM-INF" === g2) {
                    var y2 = e8[d2 + 1];
                    ("string" != typeof y2 || y2.startsWith("#EXT")) && c.INVALIDPLAYLIST("EXT-X-STREAM-INF must be followed by a URI line");
                    var T2 = O(e8, m2, y2, false, t8);
                    T2 && ("number" == typeof T2.score && (a3 = true, T2.score < 0 && c.INVALIDPLAYLIST("SCORE attribute on EXT-X-STREAM-INF must be positive decimal-floating-point number.")), n3.variants.push(T2));
                  } else if ("EXT-X-I-FRAME-STREAM-INF" === g2) {
                    var S2 = O(e8, m2, m2.URI, true, t8);
                    S2 && n3.variants.push(S2);
                  } else "EXT-X-SESSION-DATA" === g2 ? (function() {
                    var e9 = new h({ id: m2["DATA-ID"], value: m2.VALUE, uri: m2.URI, language: m2.LANGUAGE });
                    n3.sessionDataList.some(function(t9) {
                      return t9.id === e9.id && t9.language === e9.language;
                    }) && c.INVALIDPLAYLIST("A Playlist MUST NOT contain more than one EXT-X-SESSION-DATA tag with the same DATA-ID attribute and the same LANGUAGE attribute."), n3.sessionDataList.push(e9);
                  })() : "EXT-X-SESSION-KEY" === g2 ? (function() {
                    "NONE" === m2.METHOD && c.INVALIDPLAYLIST("EXT-X-SESSION-KEY: The value of the METHOD attribute MUST NOT be NONE");
                    var e9 = new p({ method: m2.METHOD, uri: m2.URI, iv: m2.IV, format: m2.KEYFORMAT, formatVersion: m2.KEYFORMATVERSIONS });
                    n3.sessionKeyList.some(function(t9) {
                      return B(t9, e9);
                    }) && c.INVALIDPLAYLIST("A Master Playlist MUST NOT contain more than one EXT-X-SESSION-KEY tag with the same METHOD, URI, IV, KEYFORMAT, and KEYFORMATVERSIONS attribute values."), D(t8, m2), n3.sessionKeyList.push(e9);
                  })() : "EXT-X-INDEPENDENT-SEGMENTS" === g2 ? (n3.independentSegments && c.INVALIDPLAYLIST("EXT-X-INDEPENDENT-SEGMENTS tag MUST NOT appear more than once in a Playlist"), n3.independentSegments = true) : "EXT-X-START" === g2 && (n3.start && c.INVALIDPLAYLIST("EXT-X-START tag MUST NOT appear more than once in a Playlist"), "number" != typeof m2["TIME-OFFSET"] && c.INVALIDPLAYLIST("EXT-X-START: TIME-OFFSET attribute is REQUIRED"), n3.start = { offset: m2["TIME-OFFSET"], precise: m2.PRECISE || false });
                }
              } catch (_2) {
                o2.e(_2);
              } finally {
                o2.f();
              }
              if (a3) {
                var E2, b2 = r2(n3.variants);
                try {
                  for (b2.s(); !(E2 = b2.n()).done; ) "number" != typeof E2.value.score && c.INVALIDPLAYLIST("If any Variant Stream contains the SCORE attribute, then all Variant Streams in the Master Playlist SHOULD have a SCORE attribute");
                } catch (_2) {
                  b2.e(_2);
                } finally {
                  b2.f();
                }
              }
              if (t8.isClosedCaptionsNone) {
                var A2, w2 = r2(n3.variants);
                try {
                  for (w2.s(); !(A2 = w2.n()).done; ) A2.value.closedCaptions.length > 0 && c.INVALIDPLAYLIST("If there is a variant with CLOSED-CAPTIONS attribute of NONE, all EXT-X-STREAM-INF tags MUST have this attribute with a value of NONE");
                } catch (_2) {
                  w2.e(_2);
                } finally {
                  w2.f();
                }
              }
              return n3;
            })(e7, t7) : !(i6 = (function(e8, t8) {
              var i7, n3 = new y(), a3 = -1, o2 = 0, l2 = false, d2 = false, u2 = 0, h2 = null, p2 = null, g2 = false, f2 = r2(e8.entries());
              try {
                for (f2.s(); !(i7 = f2.n()).done; ) {
                  var m2 = s4(i7.value, 2), v2 = m2[0], T2 = m2[1], S2 = T2.name, E2 = T2.value, A2 = T2.attributes;
                  if ("Segment" !== T2.category) {
                    if ("EXT-X-VERSION" === S2) void 0 === n3.version ? n3.version = E2 : c.INVALIDPLAYLIST("A Playlist file MUST NOT contain more than one EXT-X-VERSION tag.");
                    else if ("EXT-X-TARGETDURATION" === S2) n3.targetDuration = t8.targetDuration = E2;
                    else if ("EXT-X-MEDIA-SEQUENCE" === S2) n3.segments.length > 0 && c.INVALIDPLAYLIST("The EXT-X-MEDIA-SEQUENCE tag MUST appear before the first Media Segment in the Playlist."), n3.mediaSequenceBase = o2 = E2;
                    else if ("EXT-X-DISCONTINUITY-SEQUENCE" === S2) n3.segments.length > 0 && c.INVALIDPLAYLIST("The EXT-X-DISCONTINUITY-SEQUENCE tag MUST appear before the first Media Segment in the Playlist."), l2 && c.INVALIDPLAYLIST("The EXT-X-DISCONTINUITY-SEQUENCE tag MUST appear before any EXT-X-DISCONTINUITY tag."), n3.discontinuitySequenceBase = u2 = E2;
                    else if ("EXT-X-ENDLIST" === S2) n3.endlist = true;
                    else if ("EXT-X-PLAYLIST-TYPE" === S2) n3.playlistType = E2;
                    else if ("EXT-X-I-FRAMES-ONLY" === S2) t8.compatibleVersion < 4 && (t8.compatibleVersion = 4), n3.isIFrame = true;
                    else if ("EXT-X-INDEPENDENT-SEGMENTS" === S2) n3.independentSegments && c.INVALIDPLAYLIST("EXT-X-INDEPENDENT-SEGMENTS tag MUST NOT appear more than once in a Playlist"), n3.independentSegments = true;
                    else if ("EXT-X-START" === S2) n3.start && c.INVALIDPLAYLIST("EXT-X-START tag MUST NOT appear more than once in a Playlist"), "number" != typeof A2["TIME-OFFSET"] && c.INVALIDPLAYLIST("EXT-X-START: TIME-OFFSET attribute is REQUIRED"), n3.start = { offset: A2["TIME-OFFSET"], precise: A2.PRECISE || false };
                    else if ("EXT-X-SERVER-CONTROL" === S2) A2["CAN-BLOCK-RELOAD"] || c.INVALIDPLAYLIST("EXT-X-SERVER-CONTROL: CAN-BLOCK-RELOAD=YES is mandatory for Low-Latency HLS"), n3.lowLatencyCompatibility = { canBlockReload: A2["CAN-BLOCK-RELOAD"], canSkipUntil: A2["CAN-SKIP-UNTIL"], holdBack: A2["HOLD-BACK"], partHoldBack: A2["PART-HOLD-BACK"] };
                    else if ("EXT-X-PART-INF" === S2) A2["PART-TARGET"] || c.INVALIDPLAYLIST("EXT-X-PART-INF: PART-TARGET attribute is mandatory"), n3.partTargetDuration = A2["PART-TARGET"];
                    else if ("EXT-X-RENDITION-REPORT" === S2) A2.URI || c.INVALIDPLAYLIST("EXT-X-RENDITION-REPORT: URI attribute is mandatory"), 0 === A2.URI.search(/^[a-z]+:/) && c.INVALIDPLAYLIST("EXT-X-RENDITION-REPORT: URI must be relative to the playlist uri"), n3.renditionReports.push(new b({ uri: A2.URI, lastMSN: A2["LAST-MSN"], lastPart: A2["LAST-PART"] }));
                    else if ("EXT-X-SKIP" === S2) A2["SKIPPED-SEGMENTS"] || c.INVALIDPLAYLIST("EXT-X-SKIP: SKIPPED-SEGMENTS attribute is mandatory"), t8.compatibleVersion < 9 && (t8.compatibleVersion = 9), n3.skip = A2["SKIPPED-SEGMENTS"], o2 += n3.skip;
                    else if ("EXT-X-PREFETCH" === S2) {
                      var w2 = x(e8, E2, -1 === a3 ? v2 : a3, v2 - 1, o2++, u2, t8);
                      w2 && (w2.discontinuity && (w2.discontinuitySequence++, u2 = w2.discontinuitySequence), w2.key ? h2 = w2.key : w2.key = h2, n3.prefetchSegments.push(w2)), d2 = true, a3 = -1;
                    } else if ("string" == typeof T2) {
                      -1 === a3 && c.INVALIDPLAYLIST("A URI line is not preceded by any segment tags"), n3.targetDuration || c.INVALIDPLAYLIST("The EXT-X-TARGETDURATION tag is REQUIRED"), d2 && c.INVALIDPLAYLIST("These segments must appear after all complete segments.");
                      var _2 = k(e8, T2, a3, v2 - 1, o2++, u2, t8);
                      if (_2) {
                        var I2 = s4(M(n3, _2, u2, h2, p2), 3);
                        u2 = I2[0], h2 = I2[1], p2 = I2[2], !g2 && _2.parts.length > 0 && (g2 = true);
                      }
                      a3 = -1;
                    }
                  } else -1 === a3 && (a3 = v2), "EXT-X-DISCONTINUITY" === S2 && (l2 = true);
                }
              } catch (D2) {
                f2.e(D2);
              } finally {
                f2.f();
              }
              if (-1 !== a3) {
                var P2 = k(e8, "", a3, e8.length - 1, o2++, u2, t8);
                if (P2) {
                  var R2 = P2.parts;
                  R2.length > 0 && !n3.endlist && !R2[R2.length - 1].hint && c.INVALIDPLAYLIST("If the Playlist contains EXT-X-PART tags and does not contain an EXT-X-ENDLIST tag, the Playlist must contain an EXT-X-PRELOAD-HINT tag with a TYPE=PART attribute"), M(n3, P2, h2, p2), !g2 && P2.parts.length > 0 && (g2 = true);
                }
              }
              return (function(e9) {
                for (var t9 = /* @__PURE__ */ new Map(), i8 = /* @__PURE__ */ new Map(), s5 = false, n4 = false, a4 = e9.length - 1; a4 >= 0; a4--) {
                  var o3 = e9[a4], l3 = o3.programDateTime, d3 = o3.dateRange;
                  if (l3 && (n4 = true), d3 && d3.start) {
                    s5 = true, d3.endOnNext && (d3.end || d3.duration) && c.INVALIDPLAYLIST("An EXT-X-DATERANGE tag with an END-ON-NEXT=YES attribute MUST NOT contain DURATION or END-DATE attributes.");
                    var u3 = d3.start.getTime(), h3 = d3.duration || 0;
                    d3.end && d3.duration && u3 + 1e3 * h3 !== d3.end.getTime() && c.INVALIDPLAYLIST("END-DATE MUST be equal to the value of the START-DATE attribute plus the value of the DURATION"), d3.endOnNext && (d3.end = t9.get(d3.classId)), t9.set(d3.classId, d3.start);
                    var p3 = d3.end ? d3.end.getTime() : d3.start.getTime() + 1e3 * (d3.duration || 0), g3 = i8.get(d3.classId);
                    if (g3) {
                      var f3, m3 = r2(g3);
                      try {
                        for (m3.s(); !(f3 = m3.n()).done; ) {
                          var v3 = f3.value;
                          (v3.start <= u3 && v3.end > u3 || v3.start >= u3 && v3.start < p3) && c.INVALIDPLAYLIST("DATERANGE tags with the same CLASS should not overlap");
                        }
                      } catch (y2) {
                        m3.e(y2);
                      } finally {
                        m3.f();
                      }
                      g3.push({ start: u3, end: p3 });
                    } else i8.set(d3.classId, [{ start: u3, end: p3 }]);
                  }
                }
                s5 && !n4 && c.INVALIDPLAYLIST("If a Playlist contains an EXT-X-DATERANGE tag, it MUST also contain at least one EXT-X-PROGRAM-DATE-TIME tag.");
              })(n3.segments), n3.lowLatencyCompatibility && (function(e9, t9) {
                var i8 = e9.lowLatencyCompatibility, n4 = e9.targetDuration, a4 = e9.partTargetDuration, o3 = e9.segments, l3 = e9.renditionReports, d3 = i8.canSkipUntil, u3 = i8.holdBack, h3 = i8.partHoldBack;
                if (d3 < 6 * n4 && c.INVALIDPLAYLIST("The Skip Boundary must be at least six times the EXT-X-TARGETDURATION."), u3 < 3 * n4 && c.INVALIDPLAYLIST("HOLD-BACK must be at least three times the EXT-X-TARGETDURATION."), t9) {
                  void 0 === a4 && c.INVALIDPLAYLIST("EXT-X-PART-INF is required if a Playlist contains one or more EXT-X-PART tags"), void 0 === h3 && c.INVALIDPLAYLIST("EXT-X-PART: PART-HOLD-BACK attribute is mandatory"), h3 < a4 && c.INVALIDPLAYLIST("PART-HOLD-BACK must be at least PART-TARGET");
                  var p3, g3 = r2(o3.entries());
                  try {
                    for (g3.s(); !(p3 = g3.n()).done; ) {
                      var f3 = s4(p3.value, 2), m3 = f3[0], v3 = f3[1].parts;
                      v3.length > 0 && m3 < o3.length - 3 && c.INVALIDPLAYLIST("Remove EXT-X-PART tags from the Playlist after they are greater than three target durations from the end of the Playlist.");
                      var y2, T3 = r2(v3.entries());
                      try {
                        for (T3.s(); !(y2 = T3.n()).done; ) {
                          var S3 = s4(y2.value, 2), E3 = S3[0], b2 = S3[1].duration;
                          void 0 !== b2 && (b2 > a4 && c.INVALIDPLAYLIST("PART-TARGET is the maximum duration of any Partial Segment"), E3 < v3.length - 1 && b2 < 0.85 * a4 && c.INVALIDPLAYLIST("All Partial Segments except the last part of a segment must have a duration of at least 85% of PART-TARGET"));
                        }
                      } catch (P3) {
                        T3.e(P3);
                      } finally {
                        T3.f();
                      }
                    }
                  } catch (P3) {
                    g3.e(P3);
                  } finally {
                    g3.f();
                  }
                }
                var A3, w3 = r2(l3);
                try {
                  for (w3.s(); !(A3 = w3.n()).done; ) {
                    var _3 = A3.value, I3 = o3[o3.length - 1];
                    _3.lastMSN || (_3.lastMSN = I3.mediaSequenceNumber), !_3.lastPart && I3.parts.length > 0 && (_3.lastPart = I3.parts.length - 1);
                  }
                } catch (P3) {
                  w3.e(P3);
                } finally {
                  w3.f();
                }
              })(n3, g2), n3;
            })(e7, t7)).isIFrame && t7.hasMap && t7.compatibleVersion < 6 && (t7.compatibleVersion = 6), t7.compatibleVersion > 1 && (!i6.version || i6.version < t7.compatibleVersion) && c.INVALIDPLAYLIST("EXT-X-VERSION needs to be ".concat(t7.compatibleVersion, " or higher.")), i6;
          })((function(e7, t7) {
            var i6, s5 = [], a3 = r2(e7.split("\n"));
            try {
              for (a3.s(); !(i6 = a3.n()).done; ) {
                var o2 = i6.value, l2 = n2.from(o2.trim()).toString();
                if (l2) if (l2.startsWith("#")) {
                  if (l2.startsWith("#EXT")) {
                    var d2 = U(l2, t7);
                    d2 && s5.push(d2);
                  }
                } else s5.push(l2);
              }
            } catch (u2) {
              a3.e(u2);
            } finally {
              a3.f();
            }
            return 0 !== s5.length && "EXTM3U" === s5[0].name || c.INVALIDPLAYLIST("The EXTM3U tag MUST be the first line."), s5;
          })(e6, t6), t6);
          return i5.source = e6, i5;
        };
      }, 367: (e5, t5, i4) => {
        function s4(e6) {
          return (s4 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e7) {
            return typeof e7;
          } : function(e7) {
            return e7 && "function" == typeof Symbol && e7.constructor === Symbol && e7 !== Symbol.prototype ? "symbol" : typeof e7;
          })(e6);
        }
        function n3(e6, t6) {
          return (function(e7) {
            if (Array.isArray(e7)) return e7;
          })(e6) || (function(e7, t7) {
            var i5 = null == e7 ? null : "undefined" != typeof Symbol && e7[Symbol.iterator] || e7["@@iterator"];
            if (null != i5) {
              var s5, n4, r3, a3, o2 = [], c2 = true, l2 = false;
              try {
                if (r3 = (i5 = i5.call(e7)).next, 0 === t7) ;
                else for (; !(c2 = (s5 = r3.call(i5)).done) && (o2.push(s5.value), o2.length !== t7); c2 = true) ;
              } catch (d2) {
                l2 = true, n4 = d2;
              } finally {
                try {
                  if (!c2 && null != i5.return && (a3 = i5.return(), Object(a3) !== a3)) return;
                } finally {
                  if (l2) throw n4;
                }
              }
              return o2;
            }
          })(e6, t6) || a2(e6, t6) || (function() {
            throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          })();
        }
        function r2(e6, t6) {
          var i5 = "undefined" != typeof Symbol && e6[Symbol.iterator] || e6["@@iterator"];
          if (!i5) {
            if (Array.isArray(e6) || (i5 = a2(e6)) || t6) {
              i5 && (e6 = i5);
              var s5 = 0, n4 = function() {
              };
              return { s: n4, n: function() {
                return s5 >= e6.length ? { done: true } : { done: false, value: e6[s5++] };
              }, e: function(e7) {
                throw e7;
              }, f: n4 };
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          }
          var r3, o2 = true, c2 = false;
          return { s: function() {
            i5 = i5.call(e6);
          }, n: function() {
            var e7 = i5.next();
            return o2 = e7.done, e7;
          }, e: function(e7) {
            c2 = true, r3 = e7;
          }, f: function() {
            try {
              o2 || null == i5.return || i5.return();
            } finally {
              if (c2) throw r3;
            }
          } };
        }
        function a2(e6, t6) {
          if (e6) {
            if ("string" == typeof e6) return o(e6, t6);
            var i5 = Object.prototype.toString.call(e6).slice(8, -1);
            return "Object" === i5 && e6.constructor && (i5 = e6.constructor.name), "Map" === i5 || "Set" === i5 ? Array.from(e6) : "Arguments" === i5 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i5) ? o(e6, t6) : void 0;
          }
        }
        function o(e6, t6) {
          (null == t6 || t6 > e6.length) && (t6 = e6.length);
          for (var i5 = 0, s5 = new Array(t6); i5 < t6; i5++) s5[i5] = e6[i5];
          return s5;
        }
        function c() {
          return c = "undefined" != typeof Reflect && Reflect.get ? Reflect.get.bind() : function(e6, t6, i5) {
            var s5 = (function(e7, t7) {
              for (; !Object.prototype.hasOwnProperty.call(e7, t7) && null !== (e7 = p(e7)); ) ;
              return e7;
            })(e6, t6);
            if (s5) {
              var n4 = Object.getOwnPropertyDescriptor(s5, t6);
              return n4.get ? n4.get.call(arguments.length < 3 ? e6 : i5) : n4.value;
            }
          }, c.apply(this, arguments);
        }
        function l(e6) {
          var t6 = "function" == typeof Map ? /* @__PURE__ */ new Map() : void 0;
          return l = function(e7) {
            if (null === e7 || (i5 = e7, -1 === Function.toString.call(i5).indexOf("[native code]"))) return e7;
            var i5;
            if ("function" != typeof e7) throw new TypeError("Super expression must either be null or a function");
            if (void 0 !== t6) {
              if (t6.has(e7)) return t6.get(e7);
              t6.set(e7, s5);
            }
            function s5() {
              return d(e7, arguments, p(this).constructor);
            }
            return s5.prototype = Object.create(e7.prototype, { constructor: { value: s5, enumerable: false, writable: true, configurable: true } }), h(s5, e7);
          }, l(e6);
        }
        function d(e6, t6, i5) {
          return (d = u() ? Reflect.construct.bind() : function(e7, t7, i6) {
            var s5 = [null];
            s5.push.apply(s5, t7);
            var n4 = new (Function.bind.apply(e7, s5))();
            return i6 && h(n4, i6.prototype), n4;
          }).apply(null, arguments);
        }
        function u() {
          if ("undefined" == typeof Reflect || !Reflect.construct) return false;
          if (Reflect.construct.sham) return false;
          if ("function" == typeof Proxy) return true;
          try {
            return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
            })), true;
          } catch (e6) {
            return false;
          }
        }
        function h(e6, t6) {
          return (h = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e7, t7) {
            return e7.__proto__ = t7, e7;
          })(e6, t6);
        }
        function p(e6) {
          return (p = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e7) {
            return e7.__proto__ || Object.getPrototypeOf(e7);
          })(e6);
        }
        var g = i4(771), f = ["#EXTINF", "#EXT-X-BYTERANGE", "#EXT-X-DISCONTINUITY", "#EXT-X-STREAM-INF", "#EXT-X-CUE-OUT", "#EXT-X-CUE-IN", "#EXT-X-KEY", "#EXT-X-MAP"], m = ["#EXT-X-MEDIA"], v = (function(e6) {
          !(function(e7, t7) {
            if ("function" != typeof t7 && null !== t7) throw new TypeError("Super expression must either be null or a function");
            e7.prototype = Object.create(t7 && t7.prototype, { constructor: { value: e7, writable: true, configurable: true } }), Object.defineProperty(e7, "prototype", { writable: false }), t7 && h(e7, t7);
          })(o2, e6);
          var t6, i5, n4, r3, a3 = (t6 = o2, i5 = u(), function() {
            var e7, n5 = p(t6);
            if (i5) {
              var r4 = p(this).constructor;
              e7 = Reflect.construct(n5, arguments, r4);
            } else e7 = n5.apply(this, arguments);
            return (function(e8, t7) {
              if (t7 && ("object" === s4(t7) || "function" == typeof t7)) return t7;
              if (void 0 !== t7) throw new TypeError("Derived constructors may only return object or undefined");
              return (function(e9) {
                if (void 0 === e9) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return e9;
              })(e8);
            })(this, e7);
          });
          function o2(e7) {
            var t7;
            return (function(e8, t8) {
              if (!(e8 instanceof t8)) throw new TypeError("Cannot call a class as a function");
            })(this, o2), (t7 = a3.call(this)).baseUri = e7, t7;
          }
          return n4 = o2, r3 = [{ key: "push", value: function() {
            for (var e7 = this, t7 = arguments.length, i6 = new Array(t7), s5 = 0; s5 < t7; s5++) i6[s5] = arguments[s5];
            for (var n5 = function() {
              var t8 = a4[r4];
              if (!t8.startsWith("#")) return c(p(o2.prototype), "push", e7).call(e7, t8), "continue";
              if (f.some(function(e8) {
                return t8.startsWith(e8);
              })) return c(p(o2.prototype), "push", e7).call(e7, t8), "continue";
              if (e7.includes(t8)) {
                if (m.some(function(e8) {
                  return t8.startsWith(e8);
                })) return "continue";
                g.INVALIDPLAYLIST("Redundant item (".concat(t8, ")"));
              }
              c(p(o2.prototype), "push", e7).call(e7, t8);
            }, r4 = 0, a4 = i6; r4 < a4.length; r4++) n5();
          } }], r3 && (function(e7, t7) {
            for (var i6 = 0; i6 < t7.length; i6++) {
              var n5 = t7[i6];
              n5.enumerable = n5.enumerable || false, n5.configurable = true, "value" in n5 && (n5.writable = true), Object.defineProperty(e7, (r4 = (function(e8) {
                if ("object" !== s4(e8) || null === e8) return e8;
                var t8 = e8[Symbol.toPrimitive];
                if (void 0 !== t8) {
                  var i7 = t8.call(e8, "string");
                  if ("object" !== s4(i7)) return i7;
                  throw new TypeError("@@toPrimitive must return a primitive value.");
                }
                return String(e8);
              })(n5.key), "symbol" === s4(r4) ? r4 : String(r4)), n5);
            }
            var r4;
          })(n4.prototype, r3), Object.defineProperty(n4, "prototype", { writable: false }), o2;
        })(l(Array));
        function y(e6, t6) {
          var i5 = 1e3;
          t6 && (i5 = Math.pow(10, t6));
          var s5 = Math.round(e6 * i5) / i5;
          return t6 ? s5.toFixed(t6) : s5;
        }
        function T(e6) {
          var t6 = ['DATA-ID="'.concat(e6.id, '"')];
          return e6.language && t6.push('LANGUAGE="'.concat(e6.language, '"')), e6.value ? t6.push('VALUE="'.concat(e6.value, '"')) : e6.uri && t6.push('URI="'.concat(e6.uri, '"')), "#EXT-X-SESSION-DATA:".concat(t6.join(","));
        }
        function S(e6, t6) {
          var i5 = t6 ? "#EXT-X-SESSION-KEY" : "#EXT-X-KEY", s5 = ["METHOD=".concat(e6.method)];
          return e6.uri && s5.push('URI="'.concat(e6.uri, '"')), e6.iv && (16 !== e6.iv.length && g.INVALIDPLAYLIST("IV must be a 128-bit unsigned integer"), s5.push("IV=".concat(g.byteSequenceToHex(e6.iv)))), e6.format && s5.push('KEYFORMAT="'.concat(e6.format, '"')), e6.formatVersion && s5.push('KEYFORMATVERSIONS="'.concat(e6.formatVersion, '"')), "".concat(i5, ":").concat(s5.join(","));
        }
        function E(e6, t6) {
          var i5 = t6.isIFrameOnly ? "#EXT-X-I-FRAME-STREAM-INF" : "#EXT-X-STREAM-INF", s5 = ["BANDWIDTH=".concat(t6.bandwidth)];
          if (t6.averageBandwidth && s5.push("AVERAGE-BANDWIDTH=".concat(t6.averageBandwidth)), t6.isIFrameOnly && s5.push('URI="'.concat(t6.uri, '"')), t6.codecs && s5.push('CODECS="'.concat(t6.codecs, '"')), t6.resolution && s5.push("RESOLUTION=".concat(t6.resolution.width, "x").concat(t6.resolution.height)), t6.frameRate && s5.push("FRAME-RATE=".concat(y(t6.frameRate, 3))), t6.hdcpLevel && s5.push("HDCP-LEVEL=".concat(t6.hdcpLevel)), t6.audio.length > 0) {
            s5.push('AUDIO="'.concat(t6.audio[0].groupId, '"'));
            var n4, a3 = r2(t6.audio);
            try {
              for (a3.s(); !(n4 = a3.n()).done; ) {
                var o2 = n4.value;
                e6.push(b(o2));
              }
            } catch (I) {
              a3.e(I);
            } finally {
              a3.f();
            }
          }
          if (t6.video.length > 0) {
            s5.push('VIDEO="'.concat(t6.video[0].groupId, '"'));
            var c2, l2 = r2(t6.video);
            try {
              for (l2.s(); !(c2 = l2.n()).done; ) {
                var d2 = c2.value;
                e6.push(b(d2));
              }
            } catch (I) {
              l2.e(I);
            } finally {
              l2.f();
            }
          }
          if (t6.subtitles.length > 0) {
            s5.push('SUBTITLES="'.concat(t6.subtitles[0].groupId, '"'));
            var u2, h2 = r2(t6.subtitles);
            try {
              for (h2.s(); !(u2 = h2.n()).done; ) {
                var p2 = u2.value;
                e6.push(b(p2));
              }
            } catch (I) {
              h2.e(I);
            } finally {
              h2.f();
            }
          }
          if (g.getOptions().allowClosedCaptionsNone && 0 === t6.closedCaptions.length) s5.push("CLOSED-CAPTIONS=NONE");
          else if (t6.closedCaptions.length > 0) {
            s5.push('CLOSED-CAPTIONS="'.concat(t6.closedCaptions[0].groupId, '"'));
            var f2, m2 = r2(t6.closedCaptions);
            try {
              for (m2.s(); !(f2 = m2.n()).done; ) {
                var v2 = f2.value;
                e6.push(b(v2));
              }
            } catch (I) {
              m2.e(I);
            } finally {
              m2.f();
            }
          }
          if (t6.score && s5.push("SCORE=".concat(t6.score)), t6.allowedCpc) {
            var T2, S2 = [], E2 = r2(t6.allowedCpc);
            try {
              for (E2.s(); !(T2 = E2.n()).done; ) {
                var A2 = T2.value, w2 = A2.format, _ = A2.cpcList;
                S2.push("".concat(w2, ":").concat(_.join("/")));
              }
            } catch (I) {
              E2.e(I);
            } finally {
              E2.f();
            }
            s5.push('ALLOWED-CPC="'.concat(S2.join(","), '"'));
          }
          t6.videoRange && s5.push("VIDEO-RANGE=".concat(t6.videoRange)), t6.stableVariantId && s5.push('STABLE-VARIANT-ID="'.concat(t6.stableVariantId, '"')), e6.push("".concat(i5, ":").concat(s5.join(","))), t6.isIFrameOnly || e6.push("".concat(t6.uri));
        }
        function b(e6) {
          var t6 = ["TYPE=".concat(e6.type), 'GROUP-ID="'.concat(e6.groupId, '"'), 'NAME="'.concat(e6.name, '"')];
          return void 0 !== e6.isDefault && t6.push("DEFAULT=".concat(e6.isDefault ? "YES" : "NO")), void 0 !== e6.autoselect && t6.push("AUTOSELECT=".concat(e6.autoselect ? "YES" : "NO")), void 0 !== e6.forced && t6.push("FORCED=".concat(e6.forced ? "YES" : "NO")), e6.language && t6.push('LANGUAGE="'.concat(e6.language, '"')), e6.assocLanguage && t6.push('ASSOC-LANGUAGE="'.concat(e6.assocLanguage, '"')), e6.instreamId && t6.push('INSTREAM-ID="'.concat(e6.instreamId, '"')), e6.characteristics && t6.push('CHARACTERISTICS="'.concat(e6.characteristics, '"')), e6.channels && t6.push('CHANNELS="'.concat(e6.channels, '"')), e6.uri && t6.push('URI="'.concat(e6.uri, '"')), "#EXT-X-MEDIA:".concat(t6.join(","));
        }
        function A(e6, t6, i5, s5) {
          var n4, a3, o2 = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1, c2 = false, l2 = "";
          if (t6.discontinuity && e6.push("#EXT-X-DISCONTINUITY"), t6.key) {
            var d2 = S(t6.key);
            d2 !== i5 && (e6.push(d2), i5 = d2);
          }
          if (t6.map) {
            var u2 = (n4 = t6.map, a3 = ['URI="'.concat(n4.uri, '"')], n4.byterange && a3.push('BYTERANGE="'.concat(w(n4.byterange), '"')), "#EXT-X-MAP:".concat(a3.join(",")));
            u2 !== s5 && (e6.push(u2), s5 = u2);
          }
          if (t6.programDateTime && e6.push("#EXT-X-PROGRAM-DATE-TIME:".concat(g.formatDate(t6.programDateTime))), t6.dateRange && e6.push((function(e7) {
            var t7 = ['ID="'.concat(e7.id, '"')];
            e7.start && t7.push('START-DATE="'.concat(g.formatDate(e7.start), '"')), e7.end && t7.push('END-DATE="'.concat(e7.end, '"')), e7.duration && t7.push("DURATION=".concat(e7.duration)), e7.plannedDuration && t7.push("PLANNED-DURATION=".concat(e7.plannedDuration)), e7.classId && t7.push('CLASS="'.concat(e7.classId, '"')), e7.endOnNext && t7.push("END-ON-NEXT=YES");
            for (var i6 = 0, s6 = Object.keys(e7.attributes); i6 < s6.length; i6++) {
              var n5 = s6[i6];
              n5.startsWith("X-") ? "number" == typeof e7.attributes[n5] ? t7.push("".concat(n5, "=").concat(e7.attributes[n5])) : t7.push("".concat(n5, '="').concat(e7.attributes[n5], '"')) : n5.startsWith("SCTE35-") && t7.push("".concat(n5, "=").concat(g.byteSequenceToHex(e7.attributes[n5])));
            }
            return "#EXT-X-DATERANGE:".concat(t7.join(","));
          })(t6.dateRange)), t6.markers.length > 0 && (l2 = (function(e7, t7) {
            var i6, s6 = "", a4 = r2(t7);
            try {
              for (a4.s(); !(i6 = a4.n()).done; ) {
                var o3 = i6.value;
                if ("OUT" === o3.type) s6 = "OUT", e7.push("#EXT-X-CUE-OUT:DURATION=".concat(o3.duration));
                else if ("IN" === o3.type) s6 = "IN", e7.push("#EXT-X-CUE-IN");
                else if ("RAW" === o3.type) {
                  var c3 = o3.value ? ":".concat(o3.value) : "";
                  e7.push("#".concat(o3.tagName).concat(c3));
                }
              }
            } catch (n5) {
              a4.e(n5);
            } finally {
              a4.f();
            }
            return s6;
          })(e6, t6.markers)), t6.parts.length > 0 && (c2 = (function(e7, t7) {
            var i6, s6 = false, a4 = r2(t7);
            try {
              for (a4.s(); !(i6 = a4.n()).done; ) {
                var o3 = i6.value;
                if (o3.hint) {
                  var c3 = [];
                  if (c3.push("TYPE=PART", 'URI="'.concat(o3.uri, '"')), o3.byterange) {
                    var l3 = o3.byterange, d3 = l3.offset, u3 = l3.length;
                    c3.push("BYTERANGE-START=".concat(d3)), u3 && c3.push("BYTERANGE-LENGTH=".concat(u3));
                  }
                  e7.push("#EXT-X-PRELOAD-HINT:".concat(c3.join(","))), s6 = true;
                } else {
                  var h3 = [];
                  h3.push("DURATION=".concat(o3.duration), 'URI="'.concat(o3.uri, '"')), o3.byterange && h3.push("BYTERANGE=".concat(w(o3.byterange))), o3.independent && h3.push("INDEPENDENT=YES"), o3.gap && h3.push("GAP=YES"), e7.push("#EXT-X-PART:".concat(h3.join(",")));
                }
              }
            } catch (n5) {
              a4.e(n5);
            } finally {
              a4.f();
            }
            return s6;
          })(e6, t6.parts)), c2) return [i5, s5];
          var h2 = o2 < 3 ? Math.round(t6.duration) : y(t6.duration, (function(e7) {
            var t7 = e7.toString(10), i6 = t7.indexOf(".");
            return -1 === i6 ? 0 : t7.length - i6 - 1;
          })(t6.duration));
          return e6.push("#EXTINF:".concat(h2, ",").concat(unescape(encodeURIComponent(t6.title || "")))), t6.byterange && e6.push("#EXT-X-BYTERANGE:".concat(w(t6.byterange))), Array.prototype.push.call(e6, "".concat(t6.uri)), [i5, s5, l2];
        }
        function w(e6) {
          var t6 = e6.offset, i5 = e6.length;
          return "".concat(i5, "@").concat(t6);
        }
        e5.exports = function(e6) {
          g.PARAMCHECK(e6), g.ASSERT("Not a playlist", "playlist" === e6.type);
          var t6 = new v(e6.uri);
          return t6.push("#EXTM3U"), e6.version && t6.push("#EXT-X-VERSION:".concat(e6.version)), e6.independentSegments && t6.push("#EXT-X-INDEPENDENT-SEGMENTS"), e6.start && t6.push("#EXT-X-START:TIME-OFFSET=".concat(y(e6.start.offset)).concat(e6.start.precise ? ",PRECISE=YES" : "")), e6.isMasterPlaylist ? (function(e7, t7) {
            var i5, s5 = r2(t7.sessionDataList);
            try {
              for (s5.s(); !(i5 = s5.n()).done; ) {
                var n4 = i5.value;
                e7.push(T(n4));
              }
            } catch (u2) {
              s5.e(u2);
            } finally {
              s5.f();
            }
            var a3, o2 = r2(t7.sessionKeyList);
            try {
              for (o2.s(); !(a3 = o2.n()).done; ) {
                var c2 = a3.value;
                e7.push(S(c2, true));
              }
            } catch (u2) {
              o2.e(u2);
            } finally {
              o2.f();
            }
            var l2, d2 = r2(t7.variants);
            try {
              for (d2.s(); !(l2 = d2.n()).done; ) E(e7, l2.value);
            } catch (u2) {
              d2.e(u2);
            } finally {
              d2.f();
            }
          })(t6, e6) : (function(e7, t7) {
            var i5 = "", s5 = "", a3 = false;
            if (t7.targetDuration && e7.push("#EXT-X-TARGETDURATION:".concat(t7.targetDuration)), t7.lowLatencyCompatibility) {
              var o2 = t7.lowLatencyCompatibility, c2 = o2.canBlockReload, l2 = o2.canSkipUntil, d2 = o2.holdBack, u2 = o2.partHoldBack, h2 = [];
              h2.push("CAN-BLOCK-RELOAD=".concat(c2 ? "YES" : "NO")), void 0 !== l2 && h2.push("CAN-SKIP-UNTIL=".concat(l2)), void 0 !== d2 && h2.push("HOLD-BACK=".concat(d2)), void 0 !== u2 && h2.push("PART-HOLD-BACK=".concat(u2)), e7.push("#EXT-X-SERVER-CONTROL:".concat(h2.join(",")));
            }
            t7.partTargetDuration && e7.push("#EXT-X-PART-INF:PART-TARGET=".concat(t7.partTargetDuration)), t7.mediaSequenceBase && e7.push("#EXT-X-MEDIA-SEQUENCE:".concat(t7.mediaSequenceBase)), t7.discontinuitySequenceBase && e7.push("#EXT-X-DISCONTINUITY-SEQUENCE:".concat(t7.discontinuitySequenceBase)), t7.playlistType && e7.push("#EXT-X-PLAYLIST-TYPE:".concat(t7.playlistType)), t7.isIFrame && e7.push("#EXT-X-I-FRAMES-ONLY"), t7.skip > 0 && e7.push("#EXT-X-SKIP:SKIPPED-SEGMENTS=".concat(t7.skip));
            var p2, f2 = r2(t7.segments);
            try {
              for (f2.s(); !(p2 = f2.n()).done; ) {
                var m2, v2 = n3(A(e7, p2.value, i5, s5, t7.version), 3);
                i5 = v2[0], s5 = v2[1], "OUT" === (m2 = v2[2]) ? a3 = true : "IN" === m2 && a3 && (a3 = false);
              }
            } catch (I) {
              f2.e(I);
            } finally {
              f2.f();
            }
            "VOD" === t7.playlistType && a3 && e7.push("#EXT-X-CUE-IN"), t7.prefetchSegments.length > 2 && g.INVALIDPLAYLIST("The server must deliver no more than two prefetch segments");
            var y2, T2 = r2(t7.prefetchSegments);
            try {
              for (T2.s(); !(y2 = T2.n()).done; ) {
                var S2 = y2.value;
                S2.discontinuity && e7.push("#EXT-X-PREFETCH-DISCONTINUITY"), e7.push("#EXT-X-PREFETCH:".concat(S2.uri));
              }
            } catch (I) {
              T2.e(I);
            } finally {
              T2.f();
            }
            t7.endlist && e7.push("#EXT-X-ENDLIST");
            var E2, b2 = r2(t7.renditionReports);
            try {
              for (b2.s(); !(E2 = b2.n()).done; ) {
                var w2 = E2.value, _ = [];
                _.push('URI="'.concat(w2.uri, '"'), "LAST-MSN=".concat(w2.lastMSN)), void 0 !== w2.lastPart && _.push("LAST-PART=".concat(w2.lastPart)), e7.push("#EXT-X-RENDITION-REPORT:".concat(_.join(",")));
              }
            } catch (I) {
              b2.e(I);
            } finally {
              b2.f();
            }
          })(t6, e6), t6.join("\n");
        };
      }, 890: (e5, t5, i4) => {
        function s4(e6) {
          return (s4 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e7) {
            return typeof e7;
          } : function(e7) {
            return e7 && "function" == typeof Symbol && e7.constructor === Symbol && e7 !== Symbol.prototype ? "symbol" : typeof e7;
          })(e6);
        }
        function n3(e6, t6) {
          if ("function" != typeof t6 && null !== t6) throw new TypeError("Super expression must either be null or a function");
          e6.prototype = Object.create(t6 && t6.prototype, { constructor: { value: e6, writable: true, configurable: true } }), Object.defineProperty(e6, "prototype", { writable: false }), t6 && r2(e6, t6);
        }
        function r2(e6, t6) {
          return (r2 = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e7, t7) {
            return e7.__proto__ = t7, e7;
          })(e6, t6);
        }
        function a2(e6) {
          var t6 = (function() {
            if ("undefined" == typeof Reflect || !Reflect.construct) return false;
            if (Reflect.construct.sham) return false;
            if ("function" == typeof Proxy) return true;
            try {
              return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
              })), true;
            } catch (e7) {
              return false;
            }
          })();
          return function() {
            var i5, n4 = o(e6);
            if (t6) {
              var r3 = o(this).constructor;
              i5 = Reflect.construct(n4, arguments, r3);
            } else i5 = n4.apply(this, arguments);
            return (function(e7, t7) {
              if (t7 && ("object" === s4(t7) || "function" == typeof t7)) return t7;
              if (void 0 !== t7) throw new TypeError("Derived constructors may only return object or undefined");
              return (function(e8) {
                if (void 0 === e8) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
                return e8;
              })(e7);
            })(this, i5);
          };
        }
        function o(e6) {
          return (o = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e7) {
            return e7.__proto__ || Object.getPrototypeOf(e7);
          })(e6);
        }
        function c(e6, t6, i5) {
          return Object.defineProperty(e6, "prototype", { writable: false }), e6;
        }
        function l(e6, t6) {
          if (!(e6 instanceof t6)) throw new TypeError("Cannot call a class as a function");
        }
        var d = i4(771), u = c(function e6(t6) {
          var i5 = t6.type, s5 = t6.uri, n4 = t6.groupId, r3 = t6.language, a3 = t6.assocLanguage, o2 = t6.name, c2 = t6.isDefault, u2 = t6.autoselect, h2 = t6.forced, p2 = t6.instreamId, g2 = t6.characteristics, f2 = t6.channels;
          l(this, e6), d.PARAMCHECK(i5, n4, o2), d.CONDITIONALASSERT(["SUBTITLES" === i5, s5], ["CLOSED-CAPTIONS" === i5, p2], ["CLOSED-CAPTIONS" === i5, !s5], [h2, "SUBTITLES" === i5]), this.type = i5, this.uri = s5, this.groupId = n4, this.language = r3, this.assocLanguage = a3, this.name = o2, this.isDefault = c2, this.autoselect = u2, this.forced = h2, this.instreamId = p2, this.characteristics = g2, this.channels = f2;
        }), h = c(function e6(t6) {
          var i5 = t6.uri, s5 = t6.isIFrameOnly, n4 = void 0 !== s5 && s5, r3 = t6.bandwidth, a3 = t6.averageBandwidth, o2 = t6.score, c2 = t6.codecs, u2 = t6.resolution, h2 = t6.frameRate, p2 = t6.hdcpLevel, g2 = t6.allowedCpc, f2 = t6.videoRange, m2 = t6.stableVariantId, v2 = t6.audio, y2 = void 0 === v2 ? [] : v2, T2 = t6.video, S2 = void 0 === T2 ? [] : T2, E2 = t6.subtitles, b2 = void 0 === E2 ? [] : E2, A2 = t6.closedCaptions, w2 = void 0 === A2 ? [] : A2, _2 = t6.currentRenditions, I = void 0 === _2 ? { audio: 0, video: 0, subtitles: 0, closedCaptions: 0 } : _2;
          l(this, e6), d.PARAMCHECK(i5, r3), this.uri = i5, this.isIFrameOnly = n4, this.bandwidth = r3, this.averageBandwidth = a3, this.score = o2, this.codecs = c2, this.resolution = u2, this.frameRate = h2, this.hdcpLevel = p2, this.allowedCpc = g2, this.videoRange = f2, this.stableVariantId = m2, this.audio = y2, this.video = S2, this.subtitles = b2, this.closedCaptions = w2, this.currentRenditions = I;
        }), p = c(function e6(t6) {
          var i5 = t6.id, s5 = t6.value, n4 = t6.uri, r3 = t6.language;
          l(this, e6), d.PARAMCHECK(i5, s5 || n4), d.ASSERT("SessionData cannot have both value and uri, shoud be either.", !(s5 && n4)), this.id = i5, this.value = s5, this.uri = n4, this.language = r3;
        }), g = c(function e6(t6) {
          var i5 = t6.method, s5 = t6.uri, n4 = t6.iv, r3 = t6.format, a3 = t6.formatVersion;
          l(this, e6), d.PARAMCHECK(i5), d.CONDITIONALPARAMCHECK(["NONE" !== i5, s5]), d.CONDITIONALASSERT(["NONE" === i5, !(s5 || n4 || r3 || a3)]), this.method = i5, this.uri = s5, this.iv = n4, this.format = r3, this.formatVersion = a3;
        }), f = c(function e6(t6) {
          var i5 = t6.hint, s5 = void 0 !== i5 && i5, n4 = t6.uri, r3 = t6.mimeType, a3 = t6.byterange;
          l(this, e6), d.PARAMCHECK(n4), this.hint = s5, this.uri = n4, this.mimeType = r3, this.byterange = a3;
        }), m = c(function e6(t6) {
          var i5 = t6.id, s5 = t6.classId, n4 = t6.start, r3 = t6.end, a3 = t6.duration, o2 = t6.plannedDuration, c2 = t6.endOnNext, u2 = t6.attributes, h2 = void 0 === u2 ? {} : u2;
          l(this, e6), d.PARAMCHECK(i5), d.CONDITIONALPARAMCHECK([true === c2, s5]), d.CONDITIONALASSERT([r3, n4], [r3, n4 <= r3], [a3, a3 >= 0], [o2, o2 >= 0]), this.id = i5, this.classId = s5, this.start = n4, this.end = r3, this.duration = a3, this.plannedDuration = o2, this.endOnNext = c2, this.attributes = h2;
        }), v = c(function e6(t6) {
          var i5 = t6.type, s5 = t6.duration, n4 = t6.tagName, r3 = t6.value;
          l(this, e6), d.PARAMCHECK(i5), d.CONDITIONALPARAMCHECK(["OUT" === i5, s5]), d.CONDITIONALPARAMCHECK(["RAW" === i5, n4]), this.type = i5, this.duration = s5, this.tagName = n4, this.value = r3;
        }), y = c(function e6(t6) {
          l(this, e6), d.PARAMCHECK(t6), this.type = t6;
        }), T = (function(e6) {
          n3(i5, e6);
          var t6 = a2(i5);
          function i5(e7) {
            var s5, n4 = e7.isMasterPlaylist, r3 = e7.uri, a3 = e7.version, o2 = e7.independentSegments, c2 = void 0 !== o2 && o2, u2 = e7.start, h2 = e7.source;
            return l(this, i5), s5 = t6.call(this, "playlist"), d.PARAMCHECK(n4), s5.isMasterPlaylist = n4, s5.uri = r3, s5.version = a3, s5.independentSegments = c2, s5.start = u2, s5.source = h2, s5;
          }
          return c(i5);
        })(y), S = (function(e6) {
          n3(i5, e6);
          var t6 = a2(i5);
          function i5() {
            var e7, s5 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            l(this, i5), s5.isMasterPlaylist = true, e7 = t6.call(this, s5);
            var n4 = s5.variants, r3 = void 0 === n4 ? [] : n4, a3 = s5.currentVariant, o2 = s5.sessionDataList, c2 = void 0 === o2 ? [] : o2, d2 = s5.sessionKeyList, u2 = void 0 === d2 ? [] : d2;
            return e7.variants = r3, e7.currentVariant = a3, e7.sessionDataList = c2, e7.sessionKeyList = u2, e7;
          }
          return c(i5);
        })(T), E = (function(e6) {
          n3(i5, e6);
          var t6 = a2(i5);
          function i5() {
            var e7, s5 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            l(this, i5), s5.isMasterPlaylist = false, e7 = t6.call(this, s5);
            var n4 = s5.targetDuration, r3 = s5.mediaSequenceBase, a3 = void 0 === r3 ? 0 : r3, o2 = s5.discontinuitySequenceBase, c2 = void 0 === o2 ? 0 : o2, d2 = s5.endlist, u2 = void 0 !== d2 && d2, h2 = s5.playlistType, p2 = s5.isIFrame, g2 = s5.segments, f2 = void 0 === g2 ? [] : g2, m2 = s5.prefetchSegments, v2 = void 0 === m2 ? [] : m2, y2 = s5.lowLatencyCompatibility, T2 = s5.partTargetDuration, S2 = s5.renditionReports, E2 = void 0 === S2 ? [] : S2, b2 = s5.skip, A2 = void 0 === b2 ? 0 : b2, w2 = s5.hash;
            return e7.targetDuration = n4, e7.mediaSequenceBase = a3, e7.discontinuitySequenceBase = c2, e7.endlist = u2, e7.playlistType = h2, e7.isIFrame = p2, e7.segments = f2, e7.prefetchSegments = v2, e7.lowLatencyCompatibility = y2, e7.partTargetDuration = T2, e7.renditionReports = E2, e7.skip = A2, e7.hash = w2, e7;
          }
          return c(i5);
        })(T), b = (function(e6) {
          n3(i5, e6);
          var t6 = a2(i5);
          function i5(e7) {
            var s5, n4 = e7.uri, r3 = e7.mimeType, a3 = e7.data, o2 = e7.duration, c2 = e7.title, d2 = e7.byterange, u2 = e7.discontinuity, h2 = e7.mediaSequenceNumber, p2 = void 0 === h2 ? 0 : h2, g2 = e7.discontinuitySequence, f2 = void 0 === g2 ? 0 : g2, m2 = e7.key, v2 = e7.map, y2 = e7.programDateTime, T2 = e7.dateRange, S2 = e7.markers, E2 = void 0 === S2 ? [] : S2, b2 = e7.parts, A2 = void 0 === b2 ? [] : b2;
            return l(this, i5), (s5 = t6.call(this, "segment")).uri = n4, s5.mimeType = r3, s5.data = a3, s5.duration = o2, s5.title = c2, s5.byterange = d2, s5.discontinuity = u2, s5.mediaSequenceNumber = p2, s5.discontinuitySequence = f2, s5.key = m2, s5.map = v2, s5.programDateTime = y2, s5.dateRange = T2, s5.markers = E2, s5.parts = A2, s5;
          }
          return c(i5);
        })(y), A = (function(e6) {
          n3(i5, e6);
          var t6 = a2(i5);
          function i5(e7) {
            var s5, n4 = e7.hint, r3 = void 0 !== n4 && n4, a3 = e7.uri, o2 = e7.duration, c2 = e7.independent, u2 = e7.byterange, h2 = e7.gap;
            return l(this, i5), s5 = t6.call(this, "part"), d.PARAMCHECK(a3), s5.hint = r3, s5.uri = a3, s5.duration = o2, s5.independent = c2, s5.duration = o2, s5.byterange = u2, s5.gap = h2, s5;
          }
          return c(i5);
        })(y), w = (function(e6) {
          n3(i5, e6);
          var t6 = a2(i5);
          function i5(e7) {
            var s5, n4 = e7.uri, r3 = e7.discontinuity, a3 = e7.mediaSequenceNumber, o2 = void 0 === a3 ? 0 : a3, c2 = e7.discontinuitySequence, u2 = void 0 === c2 ? 0 : c2, h2 = e7.key;
            return l(this, i5), s5 = t6.call(this, "prefetch"), d.PARAMCHECK(n4), s5.uri = n4, s5.discontinuity = r3, s5.mediaSequenceNumber = o2, s5.discontinuitySequence = u2, s5.key = h2, s5;
          }
          return c(i5);
        })(y), _ = c(function e6(t6) {
          var i5 = t6.uri, s5 = t6.lastMSN, n4 = t6.lastPart;
          l(this, e6), d.PARAMCHECK(i5), this.uri = i5, this.lastMSN = s5, this.lastPart = n4;
        });
        e5.exports = { Rendition: u, Variant: h, SessionData: p, Key: g, MediaInitializationSection: f, DateRange: m, SpliceInfo: v, Playlist: T, MasterPlaylist: S, MediaPlaylist: E, Segment: b, PartialSegment: A, PrefetchSegment: w, RenditionReport: _ };
      }, 771: (e5) => {
        function t5(e6, t6) {
          return (function(e7) {
            if (Array.isArray(e7)) return e7;
          })(e6) || (function(e7, t7) {
            var i5 = null == e7 ? null : "undefined" != typeof Symbol && e7[Symbol.iterator] || e7["@@iterator"];
            if (null != i5) {
              var s5, n3, r3, a3, o2 = [], c2 = true, l = false;
              try {
                if (r3 = (i5 = i5.call(e7)).next, 0 === t7) ;
                else for (; !(c2 = (s5 = r3.call(i5)).done) && (o2.push(s5.value), o2.length !== t7); c2 = true) ;
              } catch (d) {
                l = true, n3 = d;
              } finally {
                try {
                  if (!c2 && null != i5.return && (a3 = i5.return(), Object(a3) !== a3)) return;
                } finally {
                  if (l) throw n3;
                }
              }
              return o2;
            }
          })(e6, t6) || s4(e6, t6) || (function() {
            throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          })();
        }
        function i4(e6, t6) {
          var i5 = "undefined" != typeof Symbol && e6[Symbol.iterator] || e6["@@iterator"];
          if (!i5) {
            if (Array.isArray(e6) || (i5 = s4(e6)) || t6) {
              i5 && (e6 = i5);
              var n3 = 0, r3 = function() {
              };
              return { s: r3, n: function() {
                return n3 >= e6.length ? { done: true } : { done: false, value: e6[n3++] };
              }, e: function(e7) {
                throw e7;
              }, f: r3 };
            }
            throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
          }
          var a3, o2 = true, c2 = false;
          return { s: function() {
            i5 = i5.call(e6);
          }, n: function() {
            var e7 = i5.next();
            return o2 = e7.done, e7;
          }, e: function(e7) {
            c2 = true, a3 = e7;
          }, f: function() {
            try {
              o2 || null == i5.return || i5.return();
            } finally {
              if (c2) throw a3;
            }
          } };
        }
        function s4(e6, t6) {
          if (e6) {
            if ("string" == typeof e6) return r2(e6, t6);
            var i5 = Object.prototype.toString.call(e6).slice(8, -1);
            return "Object" === i5 && e6.constructor && (i5 = e6.constructor.name), "Map" === i5 || "Set" === i5 ? Array.from(e6) : "Arguments" === i5 || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i5) ? r2(e6, t6) : void 0;
          }
        }
        function r2(e6, t6) {
          (null == t6 || t6 > e6.length) && (t6 = e6.length);
          for (var i5 = 0, s5 = new Array(t6); i5 < t6; i5++) s5[i5] = e6[i5];
          return s5;
        }
        var a2 = {};
        function o(e6) {
          if (a2.strictMode) throw e6;
          a2.silent;
        }
        function c(e6) {
          var t6 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
          if ("number" == typeof e6) return e6;
          var i5 = 10 === t6 ? Number.parseFloat(e6, t6) : Number.parseInt(e6, t6);
          return Number.isNaN(i5) ? 0 : i5;
        }
        e5.exports = { THROW: o, ASSERT: function(e6) {
          for (var s5 = arguments.length, n3 = new Array(s5 > 1 ? s5 - 1 : 0), r3 = 1; r3 < s5; r3++) n3[r3 - 1] = arguments[r3];
          var a3, c2 = i4(n3.entries());
          try {
            for (c2.s(); !(a3 = c2.n()).done; ) {
              var l = t5(a3.value, 2), d = l[0];
              l[1] || o(new Error("".concat(e6, " : Failed at [").concat(d, "]")));
            }
          } catch (u) {
            c2.e(u);
          } finally {
            c2.f();
          }
        }, CONDITIONALASSERT: function() {
          for (var e6 = arguments.length, s5 = new Array(e6), n3 = 0; n3 < e6; n3++) s5[n3] = arguments[n3];
          var r3, a3 = i4(s5.entries());
          try {
            for (a3.s(); !(r3 = a3.n()).done; ) {
              var c2 = t5(r3.value, 2), l = c2[0], d = t5(c2[1], 2), u = d[0], h = d[1];
              u && (h || o(new Error("Conditional Assert : Failed at [".concat(l, "]"))));
            }
          } catch (p) {
            a3.e(p);
          } finally {
            a3.f();
          }
        }, PARAMCHECK: function() {
          for (var e6 = arguments.length, s5 = new Array(e6), n3 = 0; n3 < e6; n3++) s5[n3] = arguments[n3];
          var r3, a3 = i4(s5.entries());
          try {
            for (a3.s(); !(r3 = a3.n()).done; ) {
              var c2 = t5(r3.value, 2), l = c2[0];
              void 0 === c2[1] && o(new Error("Param Check : Failed at [".concat(l, "]")));
            }
          } catch (d) {
            a3.e(d);
          } finally {
            a3.f();
          }
        }, CONDITIONALPARAMCHECK: function() {
          for (var e6 = arguments.length, s5 = new Array(e6), n3 = 0; n3 < e6; n3++) s5[n3] = arguments[n3];
          var r3, a3 = i4(s5.entries());
          try {
            for (a3.s(); !(r3 = a3.n()).done; ) {
              var c2 = t5(r3.value, 2), l = c2[0], d = t5(c2[1], 2), u = d[0], h = d[1];
              u && void 0 === h && o(new Error("Conditional Param Check : Failed at [".concat(l, "]")));
            }
          } catch (p) {
            a3.e(p);
          } finally {
            a3.f();
          }
        }, INVALIDPLAYLIST: function(e6) {
          o(new Error("Invalid Playlist : ".concat(e6)));
        }, toNumber: c, hexToByteSequence: function(e6) {
          (e6.startsWith("0x") || e6.startsWith("0X")) && (e6 = e6.slice(2));
          for (var t6 = [], i5 = 0; i5 < e6.length; i5 += 2) t6.push(c(e6.slice(i5, i5 + 2), 16));
          return n2.from(t6);
        }, byteSequenceToHex: function(e6) {
          var t6 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, i5 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : e6.length;
          i5 <= t6 && o(new Error("end must be larger than start : start=".concat(t6, ", end=").concat(i5)));
          for (var s5 = [], n3 = t6; n3 < i5; n3++) s5.push("0".concat((255 & e6[n3]).toString(16).toUpperCase()).slice(-2));
          return "0x".concat(s5.join(""));
        }, tryCatch: function(e6, t6) {
          try {
            return e6();
          } catch (i5) {
            return t6(i5);
          }
        }, splitAt: function(e6, t6) {
          for (var i5 = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, s5 = -1, n3 = 0, r3 = 0; n3 < e6.length; n3++) if (e6[n3] === t6) {
            if (r3++ === i5) return [e6.slice(0, n3), e6.slice(n3 + 1)];
            s5 = n3;
          }
          return -1 !== s5 ? [e6.slice(0, s5), e6.slice(s5 + 1)] : [e6];
        }, trim: function(e6) {
          var t6 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : " ";
          return e6 ? (e6 = e6.trim(), " " === t6 || (e6.startsWith(t6) && (e6 = e6.slice(1)), e6.endsWith(t6) && (e6 = e6.slice(0, -1))), e6) : e6;
        }, splitByCommaWithPreservingQuotes: function(e6) {
          for (var t6 = [], i5 = true, s5 = 0, n3 = [], r3 = 0; r3 < e6.length; r3++) {
            var a3 = e6[r3];
            i5 && "," === a3 ? (t6.push(e6.slice(s5, r3).trim()), s5 = r3 + 1) : '"' !== a3 && "'" !== a3 || (i5 ? (n3.push(a3), i5 = false) : a3 === n3[n3.length - 1] ? (n3.pop(), i5 = true) : n3.push(a3));
          }
          return t6.push(e6.slice(s5).trim()), t6;
        }, camelify: function(e6) {
          var t6, s5 = [], n3 = false, r3 = i4(e6);
          try {
            for (r3.s(); !(t6 = r3.n()).done; ) {
              var a3 = t6.value;
              "-" !== a3 && "_" !== a3 ? n3 ? (s5.push(a3.toUpperCase()), n3 = false) : s5.push(a3.toLowerCase()) : n3 = true;
            }
          } catch (o2) {
            r3.e(o2);
          } finally {
            r3.f();
          }
          return s5.join("");
        }, formatDate: function(e6) {
          var t6 = e6.getUTCFullYear(), i5 = ("0" + (e6.getUTCMonth() + 1)).slice(-2), s5 = ("0" + e6.getUTCDate()).slice(-2), n3 = ("0" + e6.getUTCHours()).slice(-2), r3 = ("0" + e6.getUTCMinutes()).slice(-2), a3 = ("0" + e6.getUTCSeconds()).slice(-2), o2 = ("00" + e6.getUTCMilliseconds()).slice(-3);
          return "".concat(t6, "-").concat(i5, "-").concat(s5, "T").concat(n3, ":").concat(r3, ":").concat(a3, ".").concat(o2, "Z");
        }, hasOwnProp: function(e6, t6) {
          return Object.hasOwnProperty.call(e6, t6);
        }, setOptions: function() {
          var e6 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          a2 = Object.assign(a2, e6);
        }, getOptions: function() {
          return Object.assign({}, a2);
        } };
      } }, t4 = {}, (function i4(s4) {
        var n3 = t4[s4];
        if (void 0 !== n3) return n3.exports;
        var r2 = t4[s4] = { exports: {} };
        return e4[s4](r2, r2.exports, i4), r2.exports;
      })(851);
      var e4, t4;
    }, e3.exports = s3();
  }, 8859(e3) {
    e3.exports = function(e4) {
      e4["parse.manifest"] = false, e4["parse.cdnParser.get"] = false, e4["parse.manifest.lastChunk"] = false, e4["parse.locationHeader.get"] = false, e4["parse.manifest.auth"] = {}, e4["parse.cdnNameHeader"] = ["x-cdn-forward"], e4["parse.cdnNodeHeader"] = "", e4["parse.cdnNode"] = false, e4["parse.cdnNode.list"] = ["Akamai", "Amazon", "Cloudfront", "Level3", "Fastly", "Highwinds", "Telefonica", "Edgecast", "NosOtt"], e4["parse.fdsResponseHost"] = void 0, e4["parse.cdnSwitchHeader"] = false, e4["parse.cdnTTL"] = 60;
    };
  }, 8932(e3) {
    e3.exports = { NO_RESPONSE: "NO_RESPONSE", EMPTY: "EMPTY_RESPONSE", WRONG: "WRONG_RESPONSE" };
  }, 9318(e3, t3) {
    t3.read = function(e4, t4, i3, s3, n2) {
      var r2, a2, o = 8 * n2 - s3 - 1, c = (1 << o) - 1, l = c >> 1, d = -7, u = i3 ? n2 - 1 : 0, h = i3 ? -1 : 1, p = e4[t4 + u];
      for (u += h, r2 = p & (1 << -d) - 1, p >>= -d, d += o; d > 0; r2 = 256 * r2 + e4[t4 + u], u += h, d -= 8) ;
      for (a2 = r2 & (1 << -d) - 1, r2 >>= -d, d += s3; d > 0; a2 = 256 * a2 + e4[t4 + u], u += h, d -= 8) ;
      if (0 === r2) r2 = 1 - l;
      else {
        if (r2 === c) return a2 ? NaN : 1 / 0 * (p ? -1 : 1);
        a2 += Math.pow(2, s3), r2 -= l;
      }
      return (p ? -1 : 1) * a2 * Math.pow(2, r2 - s3);
    }, t3.write = function(e4, t4, i3, s3, n2, r2) {
      var a2, o, c, l = 8 * r2 - n2 - 1, d = (1 << l) - 1, u = d >> 1, h = 23 === n2 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, p = s3 ? 0 : r2 - 1, g = s3 ? 1 : -1, f = t4 < 0 || 0 === t4 && 1 / t4 < 0 ? 1 : 0;
      for (t4 = Math.abs(t4), isNaN(t4) || t4 === 1 / 0 ? (o = isNaN(t4) ? 1 : 0, a2 = d) : (a2 = Math.floor(Math.log(t4) / Math.LN2), t4 * (c = Math.pow(2, -a2)) < 1 && (a2--, c *= 2), (t4 += a2 + u >= 1 ? h / c : h * Math.pow(2, 1 - u)) * c >= 2 && (a2++, c /= 2), a2 + u >= d ? (o = 0, a2 = d) : a2 + u >= 1 ? (o = (t4 * c - 1) * Math.pow(2, n2), a2 += u) : (o = t4 * Math.pow(2, u - 1) * Math.pow(2, n2), a2 = 0)); n2 >= 8; e4[i3 + p] = 255 & o, p += g, o /= 256, n2 -= 8) ;
      for (a2 = a2 << n2 | o, l += n2; l > 0; e4[i3 + p] = 255 & a2, p += g, a2 /= 256, l -= 8) ;
      e4[i3 + p - g] |= 128 * f;
    };
  }, 9346(e3, t3, i3) {
    const s3 = i3(2507), { default: n2 } = i3(7276), r2 = i3(9835), a2 = i3(8472), o = i3(7939), { default: c } = (i3(3782), i3(7686)), { AnalyticsTag: l } = i3(2784), { default: d } = i3(61);
    var u = { getPlayhead: function() {
      var e4 = this._safeGetterAdapter("getPlayhead");
      return s3.parseNumber(e4, 0);
    }, getPlayrate: function() {
      let e4 = 0;
      if (this._adapter && this._adapter.flags && !this._adapter.flags.isPaused) try {
        e4 = this._adapter.getPlayrate();
      } catch (t4) {
        n2.warn(l, "An error occured while calling getPlayrate", t4);
      }
      return e4;
    }, getFramesPerSecond: function() {
      return this._safeGetterAdapter("getFramesPerSecond", "content.fps");
    }, getSegmentDuration: function() {
      return this.hybridNetwork.getSegmentDuration() || this._safeGetterAdapter("getSegmentDuration", "content.segmentDuration");
    }, getDroppedFrames: function() {
      let e4 = this._safeGetterAdapter("getDroppedFrames");
      return e4 || (e4 = this.getWebkitDroppedFrames()), s3.parseNumber(e4, 0);
    }, getWebkitDroppedFrames: function() {
      if (this._adapter && this._adapter.tag && this._adapter.tag.webkitDroppedFrameCount) return this._adapter.tag.webkitDroppedFrameCount;
    }, getDuration: function() {
      const e4 = this._safeGetterAdapter("getDuration", "content.duration") || void 0;
      return s3.parseNumber(Math.round(e4), void 0);
    }, getBitrate: function() {
      let e4 = this._safeGetterAdapter("getBitrate", "content.bitrate");
      return e4 && -1 !== e4 || (e4 = this.getWebkitBitrate()), s3.parseNumber(e4, -1);
    }, getTotalBytes: function() {
      return this.options["content.sendTotalBytes"] ? this._safeGetterAdapter("getTotalBytes", "content.totalBytes") : void 0;
    }, getWebkitBitrate: function() {
      try {
        if (this._adapter && this._adapter.tag && this._adapter.tag.webkitVideoDecodedByteCount) {
          let t4 = this._adapter.tag.webkitVideoDecodedByteCount;
          if (this._lastWebkitBitrate) {
            var e4 = this._adapter.tag.webkitVideoDecodedByteCount - this._lastWebkitBitrate;
            t4 = Math.round(e4 / this.plugin.fastDataTransform.response.pingTime * 8);
          }
          return this._lastWebkitBitrate = this._adapter.tag.webkitVideoDecodedByteCount, 0 !== t4 ? t4 : -1;
        }
      } catch (t4) {
      }
      return -1;
    }, getThroughput: function() {
      const e4 = this._safeGetterAdapter("getThroughput", "content.throughput");
      return s3.parseNumber(e4, -1);
    }, getRendition: function() {
      return this._safeGetterAdapter("getRendition", "content.rendition");
    }, getTitle: function() {
      return this._safeGetterAdapter("getTitle", "content.title");
    }, getTitle2: function() {
      return this._safeGetterAdapter("getTitle2", "content.program");
    }, getIsLive: function() {
      let e4 = this.options["content.isLive"];
      return e4 || false === e4 || (e4 = this._safeGetterAdapter("getIsLive") || false), e4;
    }, getResource: function() {
      return this._safeGetterAdapter("getResource", "content.resource");
    }, getParsedResource: function() {
      let e4 = this.plugin.resourceTransform.getResource();
      return e4 = e4 || this._safeGetterAdapter("getURLToParse"), e4 === this.getResource() ? void 0 : e4;
    }, getTransactionCode: function() {
      return this.options["content.transactionCode"];
    }, getMetadata: function() {
      return this.options["content.metadata"];
    }, getPlayerVersion: function() {
      return this._safeGetterAdapter("getPlayerVersion") || "";
    }, getPlayerName: function() {
      return this._safeGetterAdapter("getPlayerName") || "";
    }, getCdn: function() {
      let e4;
      return e4 = c.getInstance().getCommonVariable(d.Products.BALANCER, d.BalancerVariables.AS_ENABLED) ? "ACTVSWIT" : this.plugin.resourceTransform.getCdnName(), e4 || this.options["content.cdn"];
    }, getProfileName: function() {
      return c.getInstance().getCommonVariable(d.Products.BALANCER, d.BalancerVariables.PROFILE_NAME);
    }, getBucketName: function() {
      return c.getInstance().getCommonVariable(d.Products.BALANCER, d.BalancerVariables.BUCKET);
    }, getPluginVersion: function() {
      return this.getAdapterVersion();
    }, getAdapterVersion: function() {
      return this._safeGetterAdapter("getVersion");
    }, getCdnTraffic: function() {
      return this._safeGetterAdapter("getCdnTraffic") || this.hybridNetwork.getCdnTraffic();
    }, getMultiCdnInfo: function() {
      return this.hybridNetwork.getMultiCdnInfo();
    }, getBalancerResponseId: function() {
      return this.hybridNetwork.getBalancerResponseId();
    }, getP2PTraffic: function() {
      return this._safeGetterAdapter("getP2PTraffic") || this.hybridNetwork.getP2PTraffic();
    }, getUploadTraffic: function() {
      return this._safeGetterAdapter("getUploadTraffic") || this.hybridNetwork.getUploadTraffic();
    }, getIsP2PEnabled: function() {
      return this._safeGetterAdapter("getIsP2PEnabled") || this.hybridNetwork.getIsP2PEnabled();
    }, getStreamingProtocol: function() {
      const e4 = this.options["content.streamingProtocol"];
      if (e4) {
        for (var t4 in a2) if (a2[t4] === e4) return e4;
      }
    }, getTransportFormat: function() {
      let e4 = this.options["content.transportFormat"];
      if (!e4 && this.options["parse.manifest"] && (e4 = this.plugin.resourceTransform.getTransportFormat()), e4) {
        for (const t4 in o) if (o[t4] === e4) return e4;
      }
    }, getHouseholdId: function() {
      return this._safeGetterAdapter("getHouseholdId");
    }, getLatency: function() {
      return this.getIsLive() ? this._safeGetterAdapter("getLatency") : void 0;
    }, getPacketLoss: function() {
      return this._safeGetterAdapter("getPacketLoss");
    }, getPacketSent: function() {
      return this._safeGetterAdapter("getPacketSent");
    }, getVideoMetrics: function() {
      const e4 = s3.getMetricsFrom(this._adapter ? this._adapter.getMetrics() : void 0, this.options["content.metrics"]) || {}, t4 = s3.filterChangedMetrics(e4, this._previousVideoMetrics);
      try {
        this._previousVideoMetrics = JSON.parse(JSON.stringify(e4));
      } catch (i4) {
        n2.warn(l, "Failed to deep copy video metrics for previous state. Storing a shallow copy as fallback.", i4), this._previousVideoMetrics = { ...e4 };
      }
      return t4;
    }, getPlayerStartupTime: function() {
      return this.plugin.browserLoadTimes.getPlayerStartupTime();
    }, getJoinDuration: function() {
      if (!this._adapter || !this._adapter.chronos) return -1;
      const e4 = this._adapter.chronos.join.stopTime;
      if (!e4 || 0 === e4) return -1;
      const t4 = this.initChrono.startTime;
      if (!t4 || 0 === t4) return -1;
      const i4 = e4 - t4;
      if (i4 < 0) return -1;
      let s4 = 0;
      if (this._adsAdapter && this._adsAdapter.chronos && this._adsAdapter.chronos.adPlayTime) {
        const e5 = this._adsAdapter.chronos.adPlayTime.getDeltaTime(false);
        e5 > 0 && (s4 = e5);
      }
      const n3 = i4 - s4;
      return n3 >= 0 ? n3 : -1;
    }, getBufferDuration: function() {
      return this._adapter ? this._adapter.chronos.buffer.getDeltaTime(false) : -1;
    }, getSeekDuration: function() {
      return this._adapter ? this._adapter.chronos.seek.getDeltaTime(false) : -1;
    }, getPauseDuration: function() {
      return this._adapter ? this._adapter.chronos.pause.getDeltaTime(false) : 0;
    }, getPackage: function() {
      return this.options["content.package"];
    }, getSaga: function() {
      return this.options["content.saga"];
    }, getTvShow: function() {
      return this.options["content.tvShow"];
    }, getSeason: function() {
      return this.options["content.season"];
    }, getEpisodeTitle: function() {
      return this.options["content.episodeTitle"];
    }, getChannel: function() {
      return this.options["content.channel"];
    }, getID: function() {
      return this.options["content.id"];
    }, getImdbId: function() {
      return this.options["content.imdbId"];
    }, getGracenoteID: function() {
      return this.options["content.gracenoteId"];
    }, getType: function() {
      return this.options["content.type"];
    }, getGenre: function() {
      return this.options["content.genre"];
    }, getVideoLanguage: function() {
      return this.options["content.language"];
    }, getSubtitles: function() {
      return this.options["content.subtitles"];
    }, getContractedResolution: function() {
      return this.options["content.contractedResolution"];
    }, getCost: function() {
      return this.options["content.cost"];
    }, getPrice: function() {
      return this.options["content.price"];
    }, getPlaybackType: function() {
      let e4 = this.options["content.playbackType"];
      if (!e4) {
        let t4 = this.options["content.isLive"];
        "boolean" != typeof t4 && (t4 = this._safeGetterAdapter("getIsLive")), "boolean" == typeof t4 && (e4 = t4 ? "Live" : "VoD");
      }
      return e4;
    }, getDRM: function() {
      return this.options["content.drm"];
    }, getVideoCodec: function() {
      return this._safeGetterAdapter("getVideoCodec", "content.encoding.videoCodec");
    }, getAudioCodec: function() {
      return this._safeGetterAdapter("getAudioCodec", "content.encoding.audioCodec");
    }, getCodecSettings: function() {
      return this.options["content.encoding.codecSettings"];
    }, getCodecProfile: function() {
      return this.options["content.encoding.codecProfile"];
    }, getContainerFormat: function() {
      return this.options["content.encoding.containerFormat"];
    }, getLinkedViewId: function() {
      return this.options.linkedViewId;
    }, _safeGetterAdapter: function(e4, t4) {
      let i4;
      if (t4 && this.options[t4]) i4 = this.options[t4];
      else try {
        this._adapter && "function" == typeof this._adapter[e4] && (i4 = this._adapter[e4]());
      } catch (s4) {
        n2.warn(l, "An error occured while calling " + e4, s4);
      }
      return void 0 !== i4 ? i4 : void 0;
    }, getCustomDimensions: function() {
      const e4 = this.options["content.customDimensions"];
      return "object" == typeof e4 ? e4 : void 0;
    }, getJoinTimeMeasureAfterAdBreak: function() {
      return this.options["joinTime.measureAfterAdBreak"];
    }, getPluginInfo: function() {
      return JSON.stringify({ lib: r2, adapter: this.getAdapterVersion(), adAdapter: this.getAdAdapterVersion() });
    }, getAccountCode: function() {
      return c.getInstance().getFastDataService().getAccountCode();
    }, getUsername: function() {
      return this.options.userId ? this.options.userId : this.options["user.name"];
    }, getProfileId: function() {
      return this.options.profileId;
    }, getEmail: function() {
      return this.options["user.email"];
    }, getNodeHost: function() {
      return this.options["content.cdnNode"] || this.plugin.resourceTransform.getNodeHost();
    }, getNodeType: function() {
      return this.options["content.cdnType"] || this.plugin.resourceTransform.getNodeType();
    }, getNodeTypeString: function() {
      return this.plugin.resourceTransform.getNodeTypeString();
    }, getRequestNumber: function() {
      return Math.random();
    }, getOfflineView: function() {
      let e4;
      return this.plugin.offlineStorage && (e4 = this.plugin.offlineStorage.getView()), e4;
    }, getSmartswitchConfigCode: function() {
      return this.options["smartswitch.configCode"];
    }, getSmartswitchGroupCode: function() {
      return this.options["smartswitch.groupCode"];
    }, getSmartswitchContractCode: function() {
      return this.options["smartswitch.contractCode"];
    }, controlPlayerExists: function() {
      return this.options["check.playerExists"];
    }, ignorePauseSmallEvents: function() {
      return this.options["pause.ignoreSmallEvents"];
    }, getAccurateGeoLocation: function() {
      return this.lastKnownLocation;
    } };
    e3.exports = u;
  }, 9393(e3, t3, i3) {
    var s3 = i3(7086), n2 = i3(7680), r2 = { getPosition: function() {
      return null;
    }, getGivenBreaks: function() {
      return null;
    }, getExpectedBreaks: function() {
      return null;
    }, getExpectedPattern: function() {
      return null;
    }, getBreaksTime: function() {
      return null;
    }, getGivenAds: function() {
      return null;
    }, getExpectedAds: function() {
      return null;
    }, getIsVisible: function() {
      return true;
    }, getAudioEnabled: function() {
      return null;
    }, getIsSkippable: function() {
      return null;
    }, getIsFullscreen: function() {
      return null;
    }, getCampaign: function() {
      return null;
    }, getCreativeId: function() {
      return null;
    }, getProvider: function() {
      return null;
    }, getAdInsertionType: function() {
      return null;
    }, fireClick: function(e4) {
      "string" == typeof e4 && (e4 = { url: e4 }), this.emit(s3.Event.CLICK, { params: e4 });
    }, fireQuartile: function(e4) {
      this.flags.isStarted && "number" == typeof e4 && e4 > this.flags.lastQuartileSent && e4 < 4 && (this.flags.lastQuartileSent++, this.emit(s3.Event.QUARTILE, { params: { quartile: e4 } }));
    }, startChronoView: function() {
      if (this.getIsVisible() && this.plugin.backgroundDetector && !this.plugin.backgroundDetector.isInBackground) {
        var e4 = this.chronos.viewedMax;
        0 !== e4.length && 0 === e4[e4.length - 1].stopTime || (e4.push(new n2()), e4[e4.length - 1].start());
      }
    }, stopChronoView: function() {
      var e4 = this.chronos.viewedMax;
      e4[0] && e4.length > 0 && 0 === e4[e4.length - 1].stopTime && e4[e4.length - 1].stop();
    }, fireManifest: function(e4, t4) {
      var i4 = { params: e4 };
      "string" == typeof e4 && (i4 = { params: { errorType: e4, errorMessage: t4 } }), this.emit(s3.Event.MANIFEST, i4);
    }, fireSkip: function(e4) {
      void 0 === e4 && (e4 = {}), e4.skipped = true, this.fireStop(e4);
    }, fireBreakStart: function(e4) {
      this.fireAdBreakStart(e4);
    }, fireBreakStop: function(e4) {
      this.fireAdBreakStop(e4);
    }, fireAdBreakStart: function(e4) {
      this.emit(s3.Event.PODSTART, { params: e4 });
    }, fireAdBreakStop: function(e4) {
      this.emit(s3.Event.PODSTOP, { params: e4 });
    } };
    e3.exports = r2;
  }, 9474(e3) {
    var t3 = function(e4) {
      var i3, s3, n2 = (e4 = e4 || window).document, r2 = function(t4) {
        var i4 = false;
        if (t4.getBoundingClientRect) {
          var s4 = t4.getBoundingClientRect();
          (i4 = { top: Math.max(s4.top, 0), left: Math.max(s4.left, 0), bottom: Math.min(s4.bottom, e4.innerHeight || n2.documentElement.clientHeight), right: Math.min(s4.right, e4.innerWidth || n2.documentElement.clientWidth) }).bottom <= i4.top || i4.right <= i4.left ? i4 = false : i4.area = (i4.bottom - i4.top) * (i4.right - i4.left);
        }
        return i4;
      }, a2 = function(e5, t4) {
        if (t4) {
          var i4 = r2(e5);
          i4 && o.push({ url: t4, area: i4.area, rect: i4 });
        }
      }, o = [], c = [];
      try {
        var l = e4.performance.timing.navigationStart;
        !(function() {
          for (var i4 = n2.getElementsByTagName("*"), s4 = /url\(.*(http.*)\)/gi, c2 = 0; c2 < i4.length; c2++) {
            var l2 = i4[c2], d = e4.getComputedStyle(l2);
            if ("IMG" === l2.tagName && a2(l2, l2.src), d["background-image"]) {
              s4.lastIndex = 0;
              var u = s4.exec(d["background-image"]);
              u && u.length > 1 && a2(l2, u[1].replace('"', ""));
            }
            if ("IFRAME" === l2.tagName) try {
              var h = r2(l2);
              if (h) {
                var p = t3(l2.contentWindow);
                p && o.push({ tm: p, area: h.area, rect: h });
              }
            } catch (g) {
            }
          }
        })(), (function() {
          for (var t4 = {}, i4 = e4.performance.getEntriesByType("resource"), s4 = 0; s4 < i4.length; s4++) t4[i4[s4].name] = i4[s4].responseEnd;
          for (var n3 = 0; n3 < o.length; n3++) "tm" in o[n3] || (o[n3].tm = void 0 !== t4[o[n3].url] ? t4[o[n3].url] : 0);
        })(), (function() {
          "msFirstPaint" in e4.performance.timing && (i3 = e4.performance.timing.msFirstPaint - l);
          for (var t4 = e4.performance.getEntriesByType("paint"), s4 = 0; s4 < t4.length; s4++) "first-paint" === t4[s4].name && (i3 = t4[s4].startTime);
          if (void 0 === i3 || i3 < 0 || i3 > 12e4) {
            i3 = e4.performance.timing.responseStart - l;
            for (var r3 = {}, a3 = n2.getElementsByTagName("head")[0].children, o2 = 0; o2 < a3.length; o2++) {
              var c2 = a3[o2];
              "SCRIPT" === c2.tagName && c2.src && !c2.async && (r3[c2.src] = true), "LINK" === c2.tagName && "stylesheet" === c2.rel && c2.href && (r3[c2.href] = true);
            }
            for (var d = e4.performance.getEntriesByType("resource"), u = false, h = 0; h < d.length; h++) if (u || !r3[d[h].name] || "script" !== d[h].initiatorType && "link" !== d[h].initiatorType) u = true;
            else {
              var p = d[h].responseEnd;
              (void 0 === i3 || p > i3) && (i3 = p);
            }
          }
          i3 = Math.max(i3, 0);
        })(), (function() {
          for (var t4 = { 0: 0 }, s4 = 0, r3 = 0; r3 < o.length; r3++) {
            var a3 = i3;
            "tm" in o[r3] && o[r3].tm > i3 && (a3 = o[r3].tm), void 0 === t4[a3] && (t4[a3] = 0), t4[a3] += o[r3].area, s4 += o[r3].area;
          }
          var l2 = Math.max(n2.documentElement.clientWidth, e4.innerWidth || 0) * Math.max(n2.documentElement.clientHeight, e4.innerHeight || 0);
          if (l2 > 0 && (l2 = 0.1 * Math.max(l2 - s4, 0), void 0 === t4[i3] && (t4[i3] = 0), t4[i3] += l2, s4 += l2), s4) {
            for (var d in t4) t4.hasOwnProperty(d) && c.push({ tm: d, area: t4[d] });
            c.sort(function(e5, t5) {
              return e5.tm - t5.tm;
            });
            for (var u = 0, h = 0; h < c.length; h++) u += c[h].area, c[h].progress = u / s4;
          }
        })(), (function() {
          if (c.length) {
            s3 = 0;
            for (var e5 = 0, t4 = 0, n3 = 0; n3 < c.length; n3++) {
              var r3 = c[n3].tm - e5;
              r3 > 0 && t4 < 1 && (s3 += (1 - t4) * r3), e5 = c[n3].tm, t4 = c[n3].progress;
            }
          } else s3 = i3;
        })();
      } catch (d) {
      }
      return s3;
    };
    e3.exports = t3;
  }, 9493(e3) {
    e3.exports = function(e4, { RequestMethod: t3 }) {
      e4.enabled = true, e4.authToken = void 0, e4.authType = "Bearer", e4.preventZombieViews = true, e4.offline = false, e4.referer = void 0, e4.referral = void 0, e4.disableCookies = true, e4.forceCookies = false, e4.disableStorage = false, e4.maxWaitingRequests = 25, e4.userId = void 0, e4.profileId = void 0, e4.forceInit = false, e4["joinTime.measureAfterAdBreak"] = true, e4.simpleNewSession = false, e4["session.metrics"] = {}, e4["session.context"] = false, e4["errors.fatal"] = [], e4["errors.nonFatal"] = [], e4["errors.ignore"] = [], e4["pause.ignoreSmallEvents"] = true, e4["check.playerExists"] = true, e4["check.appAnalytics.autoBegin"] = false, e4["check.appAnalytics.enabled"] = true, e4["debug.playerLogs.enabled"] = false, e4["debug.pluginLogs.enabled"] = false, e4["check.videoAnalytics.enabled"] = true, e4["lma.refresh.configuration.enabled"] = false, e4["lma.refresh.configuration.seconds"] = 300, e4.linkedViewId = void 0, e4.waitForMetadata = false, e4["waitForMetadata.timeout.milliseconds"] = 1e4, e4.pendingMetadata = [], e4.method = t3.POST, e4["playhead.monitor"] = true, e4["readyState.monitor"] = true, e4["adapters.overwrite"] = false, e4["adapters.templates"] = {}, e4["adapters.properties"] = {}, e4.enableExtraMetricCollection = false, e4.renditionQueryInterval = 250, e4.enableLegacyBufferBehaviour = false, e4.ignoreSeekInTimeUpdate = false, e4.checkVideoBufferInPlayheadMonitor = false;
    };
  }, 9516(e3, t3, i3) {
    const { default: s3 } = i3(7276);
    var n2 = i3(5292), r2 = i3(1516);
    const { AnalyticsTag: a2 } = i3(2784);
    var o = { registerAdapter: function(e4, t4, i4, r3) {
      if (!t4) return void s3.error(a2, "Register Adapter needs an adapter to initialize");
      if (i4 = i4 || {}, r3 = r3 || "default", this.videos.existsVideo(r3)) i4 = i4 || {}, this.videos.getVideo(r3).mergeOptions(i4), this.setAdapter(new n2(r3, this.videos.getVideo(r3), this, this.adapterTemplates, e4, t4), r3);
      else {
        var o2 = this._createVideoSpace(r3, i4), c = new n2(r3, o2, this, this.adapterTemplates, e4, t4);
        this.setAdapter(c, r3);
      }
      let l = i4["content.resource"];
      !l && this.videos.existsAdapter(r3) && (l = this.videos.getAdapter(r3).getURLToParse(), l || (l = this.videos.getAdapter(r3).getResource())), this.resourceTransform.init(l);
    }, _createVideoSpace: function(e4, t4) {
      var i4 = new r2(e4, this, this.options, null, null);
      return this.getNextViewIndex(i4), t4 = t4 || {}, i4.setVideoOptions(t4), this.videos.setVideo(i4), i4;
    }, setAdapter: function(e4, t4) {
      if (t4 = t4 || "default", this.browserLoadTimes && this.browserLoadTimes.setPlayerSetupTime(), e4.isSetAdapter()) s3.warn(a2, "Adapters can only be added to a single plugin");
      else {
        var i4 = this.getAdapter(t4);
        i4 && (e4.flags = i4.flags, e4.chronos = i4.chronos, e4.fireEventsStruct = i4.fireEventsStruct), this.removeAdapter(t4), this.videos.setAdapter(e4, t4);
      }
    }, getAdapter: function(e4) {
      return e4 = e4 || "default", this.videos.getAdapter(e4);
    }, removeAdapter: function(e4) {
      e4 = e4 || "default", this.videos.existsVideo(e4) && this.videos.removeAdapter(this.contentAdapterListeners, e4);
    }, getNextViewIndex: function(e4) {
      e4.nextView();
      let t4 = true;
      for (; t4; ) {
        let i4 = false;
        for (const t5 of this.videos.getVideoKeys().filter((t6) => t6 !== e4.getVideoKey())) if (e4.getViewCode() === this.videos.getVideo(t5).getViewCode()) {
          i4 = true;
          break;
        }
        i4 && e4.nextView(), t4 = i4;
      }
    } };
    e3.exports = o;
  }, 9600(e3) {
    var t3 = function() {
    };
    e3.exports = function(e4) {
      if (arguments.length > 1) throw Error("Second argument not supported");
      if (null === e4) throw Error("Cannot set a null [[Prototype]]");
      if ("object" != typeof e4) throw TypeError("Argument must be an object");
      return t3.prototype = e4, new t3();
    };
  }, 9637(e3) {
    e3.exports = { GET: "GET", POST: "POST" };
  }, 9731(e3) {
    var t3, i3, s3, n2, r2;
    t3 = /^(?=((?:[a-zA-Z0-9+\-.]+:)?))\1(?=((?:\/\/[^\/?#]*)?))\2(?=((?:(?:[^?#\/]*\/)*[^;?#\/]*)?))\3((?:;[^?#]*)?)(\?[^#]*)?(#[^]*)?$/, i3 = /^(?=([^\/?#]*))\1([^]*)$/, s3 = /(?:\/|^)\.(?=\/)/g, n2 = /(?:\/|^)\.\.\/(?!\.\.\/)[^\/]*(?=\/)/g, r2 = { buildAbsoluteURL: function(e4, t4, s4) {
      if (s4 = s4 || {}, e4 = e4.trim(), !(t4 = t4.trim())) {
        if (!s4.alwaysNormalize) return e4;
        var n3 = r2.parseURL(e4);
        if (!n3) throw new Error("Error trying to parse base URL.");
        return n3.path = r2.normalizePath(n3.path), r2.buildURLFromParts(n3);
      }
      var a2 = r2.parseURL(t4);
      if (!a2) throw new Error("Error trying to parse relative URL.");
      if (a2.scheme) return s4.alwaysNormalize ? (a2.path = r2.normalizePath(a2.path), r2.buildURLFromParts(a2)) : t4;
      var o = r2.parseURL(e4);
      if (!o) throw new Error("Error trying to parse base URL.");
      if (!o.netLoc && o.path && "/" !== o.path[0]) {
        var c = i3.exec(o.path);
        o.netLoc = c[1], o.path = c[2];
      }
      o.netLoc && !o.path && (o.path = "/");
      var l = { scheme: o.scheme, netLoc: a2.netLoc, path: null, params: a2.params, query: a2.query, fragment: a2.fragment };
      if (!a2.netLoc && (l.netLoc = o.netLoc, "/" !== a2.path[0])) if (a2.path) {
        var d = o.path, u = d.substring(0, d.lastIndexOf("/") + 1) + a2.path;
        l.path = r2.normalizePath(u);
      } else l.path = o.path, a2.params || (l.params = o.params, a2.query || (l.query = o.query));
      return null === l.path && (l.path = s4.alwaysNormalize ? r2.normalizePath(a2.path) : a2.path), r2.buildURLFromParts(l);
    }, parseURL: function(e4) {
      var i4 = t3.exec(e4);
      return i4 ? { scheme: i4[1] || "", netLoc: i4[2] || "", path: i4[3] || "", params: i4[4] || "", query: i4[5] || "", fragment: i4[6] || "" } : null;
    }, normalizePath: function(e4) {
      for (e4 = e4.split("").reverse().join("").replace(s3, ""); e4.length !== (e4 = e4.replace(n2, "")).length; ) ;
      return e4.split("").reverse().join("");
    }, buildURLFromParts: function(e4) {
      return e4.scheme + e4.netLoc + e4.path + e4.params + e4.query + e4.fragment;
    } }, e3.exports = r2;
  }, 9773(e3, t3, i3) {
    var s3 = i3(3948).extend({ constructor: function(e4, t4) {
      this.plugin = e4, this.session = t4, this.isInBackground = false, this.listenerReference = this._visibilityListener.bind(this), this._reset();
    }, startDetection: function() {
      !this.isBackgroundDetectorStarted && "undefined" != typeof document && document.addEventListener && (this.isBackgroundDetectorStarted = true, document.addEventListener("visibilitychange", this.listenerReference));
    }, stopDetection: function() {
      this.isBackgroundDetectorStarted && "undefined" != typeof document && document.removeEventListener && (document.removeEventListener("visibilitychange", this.listenerReference), this._reset());
    }, _reset: function() {
      this.isBackgroundDetectorStarted = false;
    }, _visibilityListener: function(e4) {
      if ("undefined" != typeof document) {
        var t4 = this._getSettings();
        "hidden" === document.visibilityState ? this._toBackground(t4) : "visible" === document.visibilityState && this._toForeground(t4);
      }
    }, _toBackground: function(e4) {
      this.isInBackground = true;
      try {
        if (this.plugin && this.plugin.videos) for (var t4 = 0; t4 < this.plugin.videos.getVideoKeys().length; t4++) {
          var i4 = this.plugin.videos.getVideoKeys()[t4], s4 = this.plugin.videos.getAdsAdapter(i4);
          s4 && s4.stopChronoView();
        }
      } catch (n2) {
        Log.debug(AnalyticsTag, "Error stopping ads adapter chronos in background:", n2);
      }
      try {
        if ("string" == typeof e4) {
          switch (e4) {
            case "stop":
              this._fireStop();
              break;
            case "pause":
              this._firePause();
          }
          this.session.suspend();
        }
      } catch (n2) {
        Log.debug(AnalyticsTag, "Error suspending session in background:", n2);
      }
    }, _toForeground: function(e4) {
      this.isInBackground = false;
      try {
        if (this.plugin && this.plugin.videos) for (var t4 = 0; t4 < this.plugin.videos.getVideoKeys().length; t4++) {
          var i4 = this.plugin.videos.getVideoKeys()[t4], s4 = this.plugin.videos.getAdsAdapter(i4);
          s4 && s4.startChronoView();
        }
      } catch (n2) {
        Log.debug(AnalyticsTag, "Error starting ads adapter chronos in foreground:", n2);
      }
      try {
        "string" == typeof e4 && e4 && this._session.resume();
      } catch (n2) {
        Log.debug(AnalyticsTag, "Error resuming session in foreground:", n2);
      }
    }, _getSettings: function() {
      return "string" == typeof this.plugin.options["background.settings"] && this.plugin.options["background.settings"] ? this.plugin.options["background.settings"] : this.plugin.deviceDetector.isSmartTV() ? this.plugin.options["background.settings.tv"] : this.plugin.deviceDetector.isDesktop() ? this.plugin.options["background.settings.desktop"] : this.plugin.deviceDetector.isAndroid() ? this.plugin.options["background.settings.android"] : this.plugin.deviceDetector.isIphone() ? this.plugin.options["background.settings.iOS"] : this.plugin.deviceDetector.isPlayStation() ? this.plugin.options["background.settings.playstation"] : void 0;
    }, _firePause: function() {
      this._fireX("firePause");
    }, _fireStop: function() {
      this._fireX("fireStop");
    }, _fireX: function(e4) {
      try {
        if (this.plugin && this.plugin.videos) for (var t4 = 0; t4 < this.plugin.videos.getVideoKeys().length; t4++) {
          var i4 = this.plugin.videos.getVideoKeys()[t4];
          this.adsAdapter = this.plugin.videos.getAdsAdapter(i4), this.adsAdapter && this.adsAdapter[e4]({}, "backgroundDetector"), this.contentAdapter = this.plugin.videos.getAdapter(i4), this.contentAdapter && this.contentAdapter[e4]({}, "backgroundDetector");
        }
      } catch (s4) {
        Log.debug(AnalyticsTag, "Error firing " + e4 + " from background detector:", s4);
      }
    }, canBlockStartCalls: function() {
      return this.isInBackground && true === this.plugin.options["background.enabled"] && this._getSettings();
    } });
    e3.exports = s3;
  }, 9796(e3) {
    e3.exports = function(e4) {
      e4["background.enabled"] = true, e4["background.settings"] = void 0, e4["background.settings.android"] = "stop", e4["background.settings.iOS"] = "stop", e4["background.settings.desktop"] = void 0, e4["background.settings.tv"] = "stop", e4["background.settings.playstation"] = "stop";
    };
  }, 9835(e3, t3, i3) {
    const s3 = "7.3.21" + (i3(9907).env.NWF || "");
    e3.exports = s3;
  }, 9907(e3) {
    var t3, i3, s3 = e3.exports = {};
    function n2() {
      throw new Error("setTimeout has not been defined");
    }
    function r2() {
      throw new Error("clearTimeout has not been defined");
    }
    function a2(e4) {
      if (t3 === setTimeout) return setTimeout(e4, 0);
      if ((t3 === n2 || !t3) && setTimeout) return t3 = setTimeout, setTimeout(e4, 0);
      try {
        return t3(e4, 0);
      } catch (i4) {
        try {
          return t3.call(null, e4, 0);
        } catch (s4) {
          return t3.call(this, e4, 0);
        }
      }
    }
    !(function() {
      try {
        t3 = "function" == typeof setTimeout ? setTimeout : n2;
      } catch (e4) {
        t3 = n2;
      }
      try {
        i3 = "function" == typeof clearTimeout ? clearTimeout : r2;
      } catch (e4) {
        i3 = r2;
      }
    })();
    var o, c = [], l = false, d = -1;
    function u() {
      l && o && (l = false, o.length ? c = o.concat(c) : d = -1, c.length && h());
    }
    function h() {
      if (!l) {
        var e4 = a2(u);
        l = true;
        for (var t4 = c.length; t4; ) {
          for (o = c, c = []; ++d < t4; ) o && o[d].run();
          d = -1, t4 = c.length;
        }
        o = null, l = false, (function(e5) {
          if (i3 === clearTimeout) return clearTimeout(e5);
          if ((i3 === r2 || !i3) && clearTimeout) return i3 = clearTimeout, clearTimeout(e5);
          try {
            return i3(e5);
          } catch (t5) {
            try {
              return i3.call(null, e5);
            } catch (s4) {
              return i3.call(this, e5);
            }
          }
        })(e4);
      }
    }
    function p(e4, t4) {
      this.fun = e4, this.array = t4;
    }
    function g() {
    }
    s3.nextTick = function(e4) {
      var t4 = new Array(arguments.length - 1);
      if (arguments.length > 1) for (var i4 = 1; i4 < arguments.length; i4++) t4[i4 - 1] = arguments[i4];
      c.push(new p(e4, t4)), 1 !== c.length || l || a2(h);
    }, p.prototype.run = function() {
      this.fun.apply(null, this.array);
    }, s3.title = "browser", s3.browser = true, s3.env = {}, s3.argv = [], s3.version = "", s3.versions = {}, s3.on = g, s3.addListener = g, s3.once = g, s3.off = g, s3.removeListener = g, s3.removeAllListeners = g, s3.emit = g, s3.prependListener = g, s3.prependOnceListener = g, s3.listeners = function(e4) {
      return [];
    }, s3.binding = function(e4) {
      throw new Error("process.binding is not supported");
    }, s3.cwd = function() {
      return "/";
    }, s3.chdir = function(e4) {
      throw new Error("process.chdir is not supported");
    }, s3.umask = function() {
      return 0;
    };
  } }, t2 = {};
  function i2(s3) {
    var n2 = t2[s3];
    if (void 0 !== n2) return n2.exports;
    var r2 = t2[s3] = { exports: {} };
    return e2[s3].call(r2.exports, r2, r2.exports, i2), r2.exports;
  }
  i2.n = (e3) => {
    var t3 = e3 && e3.__esModule ? () => e3.default : () => e3;
    return i2.d(t3, { a: t3 }), t3;
  }, i2.d = (e3, t3) => {
    for (var s3 in t3) i2.o(t3, s3) && !i2.o(e3, s3) && Object.defineProperty(e3, s3, { enumerable: true, get: t3[s3] });
  }, i2.g = (function() {
    if ("object" == typeof globalThis) return globalThis;
    try {
      return this || new Function("return this")();
    } catch (e3) {
      if ("object" == typeof window) return window;
    }
  })(), i2.o = (e3, t3) => Object.prototype.hasOwnProperty.call(e3, t3), i2.r = (e3) => {
    "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e3, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e3, "__esModule", { value: true });
  };
  var s2 = {};
  return (() => {
    i2.d(s2, { default: () => Gs });
    var e3 = {};
    i2.r(e3), i2.d(e3, { VERSION: () => ei, addSidxSegmentsToPlaylist: () => vt, generateSidxKey: () => At, inheritAttributes: () => Zt, parse: () => ti, parseUTCTiming: () => ii, stringToMpdXml: () => $t, toM3u8: () => Ct, toPlaylists: () => qt });
    var t3 = i2(7686), n2 = i2(7276), r2 = i2(2784);
    const a2 = p;
    function o() {
      const e4 = ["ping", ".ssa", ".ts", "/decision", "3322VpJkKa", "26JqsmIp", "GET_RETRY_HEAD", ".m4a", "NEW_SEGMENT_AVAILABLE", "gnsnpaw.com", "optimizedFeedback", "command", "updated", "data_spec_key", "808WGhvyr", ".aac", "optimizedScore", "SEGMENTS_MAP", "nok", "SEGMENT_ABSENT", "error", "pong", "cdnPriority", "10mODcgK", "splits", ".vtt", "82791Salptz", "/cdn", "keys", ".cmfa", "close", ".srt", "1958324HMmXDl", "identifier", "qualityPriority", ".m4v", ".cmf", ".cmfv", "SEGMENT_DATA", "546LJJHsh", "3470892rdygPA", "8973940SgWcez", "PONG", ".m4s", ".m3u8", "11886dhLFvu", "stage-smartswitchv2.youbora.com", ".dash", "CANCEL_SEGMENT_REQUEST", "PING", "data", ".mp4", "random", "83100KkzgrP", ".mpd", "53923dRZdRK", "wss://p2p-tracker.youbora.com/webrtc"];
      return (o = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = p, i3 = e4();
      for (; ; ) try {
        if (622962 == parseInt(t4(135)) / 1 * (parseInt(t4(142)) / 2) + parseInt(t4(177)) / 3 + -parseInt(t4(169)) / 4 * (-parseInt(t4(160)) / 5) + parseInt(t4(176)) / 6 * (-parseInt(t4(125)) / 7) + parseInt(t4(151)) / 8 * (parseInt(t4(163)) / 9) + -parseInt(t4(121)) / 10 + -parseInt(t4(141)) / 11 * (parseInt(t4(133)) / 12)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(o);
    const c = { CDN: a2(164) }, l = { Success: "ok", Fail: a2(155), Progress: "pr" }, d = { Updated: a2(149), Success: "ok", Fail: a2(155) }, u = { host: a2(146), devHost: a2(126), devDomains: ["stage.npaw.com", "qa.npaw.com"], service: a2(140), decisionCallWaitTime: 3e4, decisionReloadIntervalPerManifestMilliseconds: 3e4 }, h = [a2(131), a2(123), a2(139), a2(173), a2(127), ".m4f", a2(174), a2(172)];
    function p(e4, t4) {
      return e4 -= 121, o()[e4];
    }
    const g = [a2(124), a2(134)], f = [a2(152), a2(166), a2(144)], m = [a2(168), a2(162), a2(138), ".ass", ".webvtt"], v = { connect: "connect", close: a2(167), error: a2(157), data: a2(130), ping: a2(137), pong: a2(158) }, y = { optimizedScore: a2(153), optimizedFeedback: a2(147), bestScore: "bestScore", qualityPriority: a2(171), cdnPriority: a2(159) }, T = { max: 25e6, min: 2e5, default: 2e5 }, S = (a2(132), { data: a2(175), absent: a2(156), map: a2(154), newSegmentAvailable: a2(145), request: "SEGMENT_REQUEST", cancel: a2(128), ping: a2(129), pong: a2(122) }), E = { command: a2(148), id: a2(150), size: "size", storageSize: "ss", map: a2(165), identifier: a2(170), splits: a2(161), time: 0, simpleMapKeys: "k", simpleMapSize: "s", dateTime: "dt", createdAt: "ca" }, b = { bandwidth_test: 2, message: 1, data: 0 }, A = { maxMessageSize: 65532, probability: 1, timeout: 2500, maxConcurrency: 6, maxConnectedPeers: 40, tracker: a2(136), upload: false }, w = { expiration: 3e5, count: 60, safeMaxCount: 300 }, _ = { retries: 5, retryDelay: 100, defaultBwThreshold: 2e5, requestTimeoutMilliseconds: 1e4, readTimeoutMilliseconds: 3e3, minRequestSizeForBwEstimateKB: 100 }, I = { callTimeoutMilliseconds: 500, timeBetweenCallsMilliseconds: 1e3, timeBetweenBurstsMilliseconds: 5e3 }, P = { lastMeasurementWeight: 0.5, maximumRelativeDeltaForTrial: 0.2, minimumDurationSinceLastUsedForTrialMilliseconds: 3e4, chunkExpirationProbingMs: 3e4, probingPolicy: a2(143) }, R = D;
    function D(e4, t4) {
      return e4 -= 185, N()[e4];
    }
    function N() {
      const e4 = ["pattern", "getRouteAndFilename", "isSubtitles", "isValidUrl", "790182jBMywD", "split", "toString", "regex", "formatParameters", "112822DNNMAM", "bufferToString", "1736910dVIDvk", "slice", "returnRandom", "type", "384ybwoAE", "findPathMach", "endsWith", "host", "sliceByFirstSpecial", "4NmzfLN", "string", "filter", "forEach", "2595994NZuUiw", "length", "list", "6762870DVFpoY", "indexOf", "replace", "url", "random", "push", "2466205MkcnKH", "lastIndexOf", "substr", "origin", "keys", "fromCharCode", "getPath", "includes", "ifByteArrayToString", "isAudio", "apply", "7992390qjoavP", "https://", "map", "pathname"];
      return (N = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = D, i3 = e4();
      for (; ; ) try {
        if (674485 == parseInt(t4(220)) / 1 + -parseInt(t4(187)) / 2 + -parseInt(t4(222)) / 3 + -parseInt(t4(231)) / 4 * (-parseInt(t4(196)) / 5) + -parseInt(t4(190)) / 6 + -parseInt(t4(207)) / 7 + -parseInt(t4(226)) / 8 * (-parseInt(t4(215)) / 9)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(N);
    class L {
      static [R(212)](e4) {
        const t4 = R, i3 = new URL(e4), s3 = i3[t4(199)] + i3[t4(210)], n3 = s3[t4(197)]("/") + 1;
        return { route: s3[t4(223)](0, n3), fileName: s3[t4(223)](n3) };
      }
      static [R(202)](e4) {
        return { path: new URL(e4).pathname };
      }
      static delay(e4) {
        return new Promise((t4) => setTimeout(t4, e4));
      }
      static [R(227)](e4, t4, i3) {
        const s3 = R;
        let n3 = i3[s3(193)];
        e4 = e4[s3(216)]("?")[0];
        let r3 = new URL(e4), a3 = new URL(t4);
        r3.host != a3[s3(229)] && (r3[s3(229)] = a3[s3(229)], e4 = r3[s3(217)]());
        let o2 = t4;
        if (null != t4 && "" != t4) for (; !e4[s3(203)](o2) && o2.includes("/"); ) {
          o2[s3(228)]("/") && (o2 = o2[s3(198)](0, o2.length - 1));
          let e5 = o2[s3(198)](o2[s3(197)]("/"), o2[s3(188)]);
          if ((n3[s3(228)](e5) || n3[s3(228)](e5 + "/")) && (n3.endsWith("/") && (n3 = n3[s3(198)](0, n3[s3(188)] - 1)), n3 = n3[s3(198)](0, n3[s3(197)]("/") + 1)), o2 = o2[s3(198)](0, o2[s3(197)]("/") + 1), o2 == s3(208) || "http://" == o2) return "";
        }
        return e4[s3(192)](o2, n3);
      }
      static [R(230)](e4, t4 = false) {
        const i3 = R;
        let s3 = [e4[i3(191)]("?")];
        return t4 && s3[i3(195)](e4[i3(191)](";")), s3 = s3[i3(185)]((e5) => -1 != e5), e4[i3(223)](0, Math.min(...s3));
      }
      static isMedia(e4) {
        let t4 = false;
        return h[R(186)]((i3) => {
          t4 = t4 || e4.endsWith(i3);
        }), t4;
      }
      static isManifest(e4, t4 = false) {
        const i3 = R;
        let s3 = false;
        const n3 = t4 ? L[i3(230)](e4, t4) : e4;
        return g[i3(186)]((e5) => {
          s3 = s3 || n3.endsWith(e5);
        }), s3;
      }
      static [R(205)](e4) {
        const t4 = R;
        let i3 = false;
        return f[t4(186)]((s3) => {
          i3 = i3 || e4[t4(228)](s3);
        }), i3;
      }
      static [R(213)](e4) {
        const t4 = R;
        let i3 = false;
        return m[t4(186)]((s3) => {
          i3 = i3 || e4[t4(228)](s3);
        }), i3;
      }
      static [R(221)](e4) {
        const t4 = R;
        return String[t4(201)][t4(206)](null, new Uint8Array(e4));
      }
      static [R(224)](e4) {
        const t4 = R;
        let i3 = "";
        const s3 = e4[t4(188)] - 1;
        return s3 > 0 && (i3 = e4[Math.round(Math[t4(194)]() * s3)]), i3;
      }
      static [R(219)](e4) {
        const t4 = R;
        return "?" + Object[t4(200)](e4)[t4(209)](function(t5) {
          return "" === e4[t5] ? "" : t5 + "=" + encodeURIComponent(e4[t5]);
        }).join("&");
      }
      static [R(204)](e4) {
        const t4 = R;
        if (typeof e4 != t4(232)) {
          const s3 = new Uint8Array(e4);
          let n3 = "";
          for (var i3 = 0; i3 < s3[t4(188)]; i3++) n3 += String[t4(201)](s3[i3]);
          return n3;
        }
        return e4;
      }
      static [R(214)](e4) {
        try {
          return new URL(e4), true;
        } catch (t4) {
          return false;
        }
      }
      static isHeaderMatch(e4, t4) {
        const i3 = R;
        let s3 = false;
        return t4[i3(225)] === i3(189) ? s3 = t4[i3(211)].map((e5) => e5).includes(e4) : t4.type === i3(218) && (s3 = new RegExp(t4[i3(211)]).test(e4)), s3;
      }
    }
    const C = B;
    function O() {
      const e4 = ["2429zuFWyQ", "body", "verbose", "7044wIpQjS", "unload", "now", "4286RIHBAM", "Theoplayer interceptor - Completed request for -> ", "18FLTXhn", "isNaN", "960080nItwzo", "_interceptor", "1437lboaAh", "respondWith", "useTheoplayer", "statusText", "22045012agVqPl", "9064832qsAkTr", "byteLength", "setRequestHeader", "network", "url", "_totalDownloadTime", "responseType", "removeRequestInterceptor", "_player", "length", "headers", "type", "setEstimator", "1638095XiwWoM", "send", "Theoplayer interceptor - Intercepting request to -> ", "addRequestInterceptor", "status", "arraybuffer", "method", "readyState", "_totalDownloadedBytes", "8mMrvMa", "stream", "response", "waitUntil", "endsWith", "832167gxQtan", "responseURL", "_cdnBalancer", "manifest"];
      return (O = function() {
        return e4;
      })();
    }
    function B(e4, t4) {
      return e4 -= 142, O()[e4];
    }
    !(function(e4) {
      const t4 = B, i3 = e4();
      for (; ; ) try {
        if (577974 == -parseInt(t4(150)) / 1 + -parseInt(t4(160)) / 2 * (-parseInt(t4(166)) / 3) + parseInt(t4(145)) / 4 * (parseInt(t4(184)) / 5) + parseInt(t4(157)) / 6 * (parseInt(t4(154)) / 7) + parseInt(t4(171)) / 8 + parseInt(t4(162)) / 9 * (parseInt(t4(164)) / 10) + -parseInt(t4(170)) / 11) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(O);
    class k {
      constructor(e4, t4) {
        const i3 = B;
        this[i3(144)] = 0, this[i3(176)] = 0, this[i3(179)] = e4, this._cdnBalancer = t4;
      }
      load() {
        const e4 = B;
        this[e4(179)] && this[e4(152)] && (this._totalDownloadedBytes = 0, this._totalDownloadTime = 0, this._cdnBalancer[e4(168)](), this[e4(187)]());
      }
      [C(158)]() {
        const e4 = C;
        this[e4(179)].network[e4(178)](this[e4(165)]);
      }
      addRequestInterceptor() {
        const e4 = C;
        this._interceptor = (e5) => {
          const t4 = B;
          e5[t4(148)]((i3) => {
            const s3 = t4, a3 = new XMLHttpRequest();
            let o2 = 0, c2 = 0, l2 = 0;
            e5.responseType === s3(146) ? a3.responseType = s3(189) : a3[s3(177)] = e5[s3(177)], a3.onreadystatechange = (t5) => {
              const d2 = s3;
              if (1 === a3[d2(143)] && e5[d2(182)] !== d2(153) && (o2 = Date[d2(159)]()), 2 === a3.readyState && "manifest" !== e5[d2(182)] && (c2 = Date[d2(159)](), l2 = c2 - o2), 4 === a3[d2(143)]) {
                const t6 = { status: a3[d2(188)], statusText: a3[d2(169)], body: void 0 };
                if (a3[d2(188)] >= 200 && a3[d2(188)] < 400) {
                  const i4 = new URL(e5[d2(175)]).pathname;
                  if (i4[d2(149)](".m3u8") || i4.endsWith(".mpd") ? t6[d2(155)] = L.ifByteArrayToString(a3[d2(147)]) : t6[d2(155)] = a3[d2(147)], e5[d2(182)] !== d2(153) && l2 > 0) {
                    let e6 = Date[d2(159)]() - c2;
                    this[d2(176)] += e6, this[d2(144)] += a3[d2(147)][d2(172)];
                    let t7 = this._totalDownloadedBytes / (this[d2(176)] / 1e3);
                    Number[d2(163)](t7) && (t7 = ("string" == typeof a3.response ? a3[d2(147)][d2(180)] : a3[d2(147)][d2(172)]) / (l2 / 1e3)), this[d2(179)].network[d2(183)]({ bandwidth: 8 * t7, roundTripTime: l2 / 1e3, createMeasurer: () => {
                    } });
                  }
                  e5[d2(167)](t6);
                } else e5.respondWith(t6);
                n2.default[d2(156)](r2.BalancerTag, d2(161) + a3[d2(151)]), i3();
              }
            }, n2.default[s3(156)](r2.BalancerTag, s3(186) + e5[s3(175)]), a3.open(e5[s3(142)], e5.url);
            for (const t5 in e5[s3(181)]) a3[s3(173)](t5, e5[s3(181)][t5]);
            a3[s3(185)](e5.body);
          });
        }, this[e4(179)][e4(174)].addRequestInterceptor(this[e4(165)]);
      }
    }
    const x = M;
    function M(e4, t4) {
      return e4 -= 332, U()[e4];
    }
    function U() {
      const e4 = ["146106kPvcrP", "41293kcJCVD", "_cdnBalancer", "21381brnHCF", "load", "16673393BJhqcH", "5696880sBVjaH", "loadedInterceptors", "toLowerCase", "1086YXyGMF", "unload", "loadInterceptor", "4708mOYOuw", "removeInterceptors", "1423638NfjOXF", "388IIiCDw", "push", "theoplayer", "4855xJjSMw", "328ZFAYyE"];
      return (U = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = M, i3 = e4();
      for (; ; ) try {
        if (749729 == -parseInt(t4(347)) / 1 + parseInt(t4(348)) / 2 * (parseInt(t4(336)) / 3) + -parseInt(t4(345)) / 4 * (-parseInt(t4(351)) / 5) + parseInt(t4(342)) / 6 * (parseInt(t4(334)) / 7) + parseInt(t4(332)) / 8 * (parseInt(t4(333)) / 9) + -parseInt(t4(339)) / 10 + -parseInt(t4(338)) / 11) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(U);
    class V {
      constructor(e4) {
        this[M(340)] = [], this._cdnBalancer = e4;
      }
      [x(344)](e4, t4) {
        const i3 = x;
        let s3;
        e4[i3(341)]() === i3(350) && (s3 = new k(t4, this[i3(335)])), s3 && (s3[i3(337)](), this[i3(340)][i3(349)](s3));
      }
      [x(346)]() {
        const e4 = x;
        for (const t4 of this[e4(340)]) null == t4 || t4[e4(343)]();
      }
    }
    function q() {
      var e4 = ["domainWhitelistRegex", "allowSpecialDelimitersInUrl", "probeOnlyOnBanned", "probingPolicy", "profileName", "authData", "jwtToken", "12fqCBRE", "1172844wtstGn", "2017982gdNUia", "balanceManifests", "1876515UgOWWe", "isLive", "isDev", "2331007SGeUfe", "dynamicRules", "chunkExpirationProbingMs", "debug", "balanceSubtitles", "883615unITzL", "noProbing", "reportTime", "domainWhitelist", "16GiSuFd", "timeBetweenHeads", "11435032EhiSFo", "bucketName", "stripPathRegex", "resource", "updateTime", "18yJgNwU", "1878990LxoLYo", "stripPathForDomainRegex", "signManifestUsingApi", "balanceAudio", "jwtAuthType", "videoId"];
      return (q = function() {
        return e4;
      })();
    }
    function F(e4, t4) {
      return e4 -= 361, q()[e4];
    }
    !(function(e4) {
      for (var t4 = F, i3 = e4(); ; ) try {
        if (937241 == -parseInt(t4(369)) / 1 + -parseInt(t4(396)) / 2 + -parseInt(t4(395)) / 3 + parseInt(t4(373)) / 4 * (parseInt(t4(361)) / 5) + parseInt(t4(394)) / 6 * (parseInt(t4(364)) / 7) + parseInt(t4(375)) / 8 + parseInt(t4(380)) / 9 * (-parseInt(t4(381)) / 10)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(q);
    class X {
      constructor(e4) {
        var t4, i3, s3, n3, r3, a3, o2, c2, l2, d2, u2, h2, p2, g2, f2 = F;
        this[f2(362)] = false, this[f2(379)] = 0, this[f2(371)] = 5, this.forceDecisionCall = false, this[f2(372)] = [], this[f2(387)] = [], this[f2(389)] = false, this[f2(370)] = false, this[f2(390)] = "GET", this[f2(388)] = false, this.signManifestUsingApi = false, this[f2(397)] = false, this[f2(384)] = true, this[f2(368)] = true, this[f2(365)] = {}, this.stripPathForDomainRegex = [], this[f2(391)] = null == e4 ? void 0 : e4[f2(391)], this[f2(376)] = null == e4 ? void 0 : e4[f2(376)], this[f2(362)] = (null == e4 ? void 0 : e4[f2(362)]) || false, this[f2(386)] = null == e4 ? void 0 : e4[f2(386)], this[f2(378)] = null == e4 ? void 0 : e4.resource, this[f2(379)] = null !== (t4 = null == e4 ? void 0 : e4.updateTime) && void 0 !== t4 ? t4 : 0, this[f2(371)] = null !== (i3 = null == e4 ? void 0 : e4[f2(371)]) && void 0 !== i3 ? i3 : 0, this[f2(367)] = null == e4 ? void 0 : e4.debug, this[f2(363)] = null == e4 ? void 0 : e4[f2(363)], this[f2(374)] = null == e4 ? void 0 : e4[f2(374)], this[f2(372)] = null !== (s3 = null == e4 ? void 0 : e4[f2(372)]) && void 0 !== s3 ? s3 : [], this.domainWhitelistRegex = null !== (n3 = null == e4 ? void 0 : e4[f2(387)]) && void 0 !== n3 ? n3 : [], this[f2(389)] = null !== (r3 = null == e4 ? void 0 : e4[f2(389)]) && void 0 !== r3 && r3, this[f2(370)] = null !== (a3 = null == e4 ? void 0 : e4.noProbing) && void 0 !== a3 && a3, this[f2(388)] = null !== (o2 = null == e4 ? void 0 : e4[f2(388)]) && void 0 !== o2 && o2, this[f2(390)] = null == e4 ? void 0 : e4.probingPolicy, this.signManifestUsingApi = null !== (c2 = null == e4 ? void 0 : e4[f2(383)]) && void 0 !== c2 && c2, this[f2(397)] = null !== (l2 = null == e4 ? void 0 : e4.balanceManifests) && void 0 !== l2 && l2, this.balanceAudio = null === (d2 = null == e4 ? void 0 : e4.balanceAudio) || void 0 === d2 || d2, this.balanceSubtitles = null === (u2 = null == e4 ? void 0 : e4[f2(368)]) || void 0 === u2 || u2, this.dynamicRules = null !== (h2 = null == e4 ? void 0 : e4.dynamicRules) && void 0 !== h2 ? h2 : {}, this.jwtToken = null == e4 ? void 0 : e4[f2(393)], this[f2(385)] = null !== (p2 = null == e4 ? void 0 : e4.jwtAuthType) && void 0 !== p2 ? p2 : "Bearer", this[f2(382)] = null !== (g2 = null == e4 ? void 0 : e4[f2(382)]) && void 0 !== g2 ? g2 : [], this.stripPathRegex = null == e4 ? void 0 : e4[f2(377)], this[f2(366)] = null == e4 ? void 0 : e4[f2(366)], this[f2(392)] = null == e4 ? void 0 : e4.authData;
      }
    }
    const H = G;
    function G(e4, t4) {
      return e4 -= 110, W()[e4];
    }
    !(function(e4) {
      const t4 = G, i3 = e4();
      for (; ; ) try {
        if (196976 == -parseInt(t4(123)) / 1 + -parseInt(t4(124)) / 2 * (parseInt(t4(121)) / 3) + -parseInt(t4(113)) / 4 + -parseInt(t4(118)) / 5 + -parseInt(t4(110)) / 6 + -parseInt(t4(120)) / 7 * (-parseInt(t4(115)) / 8) + parseInt(t4(117)) / 9) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(W);
    class j {
      constructor() {
        this[G(114)] = {};
      }
      on(e4, t4) {
        const i3 = G;
        return !this[i3(114)][e4] && (this[i3(114)][e4] = []), this._listeners[e4][i3(112)](t4), this;
      }
      [H(122)](e4, t4) {
        const i3 = H;
        if (this[i3(114)][e4]) if (t4) {
          const s3 = this[i3(114)][e4][i3(116)](t4);
          -1 !== s3 && this[i3(114)][e4][i3(111)](s3, 1);
        } else this[i3(114)][e4] = [];
        return this;
      }
      [H(119)](e4, t4 = {}, i3) {
        return [e4, "*"].forEach((s3) => {
          this._listeners[s3] && this._listeners[s3].forEach((s4) => {
            const n3 = i3 || "data";
            s4({ type: e4, [n3]: t4 });
          });
        }), this;
      }
    }
    function W() {
      const e4 = ["11535318RobThX", "1096965ROVgXp", "emit", "14dyvQPe", "6zfKohx", "off", "158181SwkAIm", "163918BvFlsV", "1306392yMFfBx", "splice", "push", "1566624UecQQg", "_listeners", "264616RmJObw", "indexOf"];
      return (W = function() {
        return e4;
      })();
    }
    var Y = i2(1048).hp;
    const z = Q;
    !(function(e4) {
      const t4 = Q, i3 = e4();
      for (; ; ) try {
        if (352912 == parseInt(t4(420)) / 1 * (-parseInt(t4(457)) / 2) + parseInt(t4(459)) / 3 + -parseInt(t4(470)) / 4 + -parseInt(t4(385)) / 5 + parseInt(t4(438)) / 6 * (-parseInt(t4(524)) / 7) + -parseInt(t4(426)) / 8 * (-parseInt(t4(503)) / 9) + -parseInt(t4(471)) / 10 * (-parseInt(t4(483)) / 11)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(J);
    var K = function(e4, t4, i3, s3) {
      return new (i3 || (i3 = Promise))(function(t5, n3) {
        const r3 = Q;
        function a3(e5) {
          const t6 = Q;
          try {
            c2(s3[t6(437)](e5));
          } catch (i4) {
            n3(i4);
          }
        }
        function o2(e5) {
          const t6 = Q;
          try {
            c2(s3[t6(443)](e5));
          } catch (i4) {
            n3(i4);
          }
        }
        function c2(e5) {
          const s4 = Q;
          var n4;
          e5[s4(449)] ? t5(e5[s4(425)]) : (n4 = e5.value, n4 instanceof i3 ? n4 : new i3(function(e6) {
            e6(n4);
          }))[s4(538)](a3, o2);
        }
        c2((s3 = s3[r3(493)](e4, []))[r3(437)]());
      });
    };
    function J() {
      const e4 = ["byteLength", "split", "Download ended ", "4037WKSdqG", "addPeerResponse", "length", "getLastSegmentDataMessagesTime", "_totalDownloadedBytes", "peerFailedSegmentAbsent", "timeGap", "getTotalSendBytes", "p2p not wrong -> ", "sdp", "apply", "from", "getIceAnswer", "floor", "P2P Pong to ", "_activeDownloads", "command", "data", "connect", "getLastDownloadsTraffic", "5405661VbvxqM", "consecutiveHaveSegment", "peerCloseListener", "pop", "debug", "random", "destroy", "unshift", "getByteArrayFromIdentifier", "_destroyed", "getLastResponses", "_getLastSecondsTraffic", "splice", "getLastUploadsTraffic", "Absent", "Closing p2p download ", "splits", "createdAt", "_totalSendSegments", "totalErrors", "_onConnect", "1253oPzHqq", "timeout", "maxMessageSize", "_segmendDataMessages", "sendNewSegmentAvailable", "now", "_onData", "ping", "message", "addPeerLatency", "decode", "peerSegmentUploadRequest", "P2P onConnect to ", "getLastBandwith", "then", "_decoder", "_segmentMap", "set", "sendNoSegment", "indexOf", "_lastLatencyP2P", "_send", "isAhead", "concat", "c=IN IP4", "verbose", "3262270ovSCFa", "_totalSendTime", "round", "getLastLatencyP2P", "map", "getSegment", "absent", "send", "size", "getTotalSendTime", "getStorage", "isBehind", "Close callback", "_downloaded", "newSegmentAvailable", "getIdentifierFromByteArray", "getDownloadBandwidth", "bind", "storageSize", "_lastSegmendDataMessagesTime", "P2P Ping to ", "peerSegmentProgress", "testBandwidthDone", "_operationId", "clear", "Timeout ", "CREATEPEERCONNECTING?", "peerSegmentLoaded", "delete", "_peer", "P2P onError to ", "_cancelRequest", " | ", "__awaiter", "time", "17CeGOJY", "startTime", "_lastBandwith", "_endDownload", "_totalDownloaded", "value", "8NOpYLj", "sendMap", "_answer", "_loader", "PTT-> TIMEOUT CREATION ", "_cancel", "_lastLatencySegment", "_onClose", "peerFailedSegmentTimeout", "_version", "_startTimeout", "next", "8166WdsUVM", "timeouts", "min", "dateTime", "isDownloading", "throw", "get", "errorDetail", "_lastSent", "forEach", "push", "done", "_totalDownloadTime", "pong", "cancel", "request", "Could not send message to peer (maybe it was destroyed)", "OPERATION ID -> ", "peerCanceledSegmentUpload", "5182gaVUSS", "Canceling operation -> 0 ", "1099725RhqHmZ", "testBandwidthResult", "realBodySize", "_onError", "getLastLatencySegment", "close", "_lastResponses", "_ip", "slice", "getDownloadedChunks", "getTotalSendSegments", "2770388KJyBtB", "27750HhFrvs", "This peer may timeout in ", "activeP2PSendProcesses", "error", "identifier", "trim", "getDownloadedBytes", "_totalSendBytes", "sctp-failure"];
      return (J = function() {
        return e4;
      })();
    }
    function Q(e4, t4) {
      return e4 -= 382, J()[e4];
    }
    class Z extends j {
      [z(495)]() {
        return this._answer;
      }
      [z(490)]() {
        return this[z(478)];
      }
      [z(394)]() {
        return this[z(386)];
      }
      [z(469)]() {
        return this._totalSendSegments;
      }
      [z(477)]() {
        return this[z(487)];
      }
      [z(468)]() {
        return this._totalDownloaded;
      }
      [z(401)]() {
        const e4 = z;
        return 0 == this._totalDownloadTime ? 0 : this[e4(487)] * (this[e4(450)] / 1e3);
      }
      [z(388)]() {
        return this[z(544)];
      }
      [z(463)]() {
        return this[z(432)];
      }
      [z(537)]() {
        return this._lastBandwith;
      }
      getIp() {
        const e4 = z;
        var t4;
        if (null != this[e4(466)]) return this._ip;
        let i3 = null === (t4 = this[e4(428)]) || void 0 === t4 ? void 0 : t4[e4(492)];
        if (null != i3) try {
          let t5 = i3[e4(481)](e4(383))[1];
          t5 = t5[e4(476)]();
          let s3 = t5.split(" ")[0];
          s3 = t5[e4(481)]("a=")[0], s3 = s3[e4(476)](), this[e4(466)] = s3;
        } catch (s3) {
        }
      }
      [z(513)]() {
        return this[z(465)];
      }
      constructor(e4, t4, i3) {
        const s3 = z;
        super(), this[s3(540)] = [], this._activeDownloads = /* @__PURE__ */ new Map(), this[s3(465)] = [], this[s3(446)] = [], this[s3(539)] = new TextDecoder(), this._identifierShort = Math[s3(387)](65536 * Math[s3(508)]()) - 32768, this._downloaded = [], this[s3(424)] = 0, this[s3(487)] = 0, this[s3(450)] = 0, this[s3(504)] = 0, this[s3(439)] = 0, this.downloadingProcessActive = false, this[s3(435)] = 0, this[s3(478)] = 0, this._totalSendTime = 0, this[s3(521)] = 0, this._lastLatencyP2P = 0, this[s3(432)] = 0, this[s3(422)] = 0, this[s3(466)] = void 0, this[s3(527)] = 0, this._lastSegmendDataMessagesTime = 0, this._destroyed = false, this.foreSegmentsInfo = false, this.isAhead = false, this[s3(396)] = false, this[s3(489)] = 0, this._operationId = 0, this[s3(522)] = 0, this[s3(431)] = /* @__PURE__ */ new Map(), this.testLatencyDone = false, this[s3(407)] = false, this.testLatencyResult = 0, this[s3(460)] = 0, this[s3(428)] = i3, this.id = t4.id, this[s3(414)] = t4, this[s3(429)] = e4, t4.on(v[s3(501)], this[s3(523)][s3(402)](this)), t4.on(v[s3(464)], this[s3(433)][s3(402)](this)), t4.on(v.error, this[s3(462)][s3(402)](this)), t4.on(v[s3(500)], this[s3(530)][s3(402)](this));
      }
      getVersion() {
        return this._version;
      }
      [z(442)]() {
        return this._activeDownloads.size > 0;
      }
      getSegmentDataMessages() {
        return this[z(527)];
      }
      [z(486)]() {
        return this[z(404)];
      }
      [z(509)]() {
        const e4 = z;
        this[e4(414)].destroy(), this[e4(433)](), this[e4(512)] = true;
      }
      _onConnect() {
        const e4 = z;
        n2.default[e4(384)](r2.BalancerTag, e4(411) + this.id), this[e4(512)] || (n2.default.debug(r2.BalancerTag, e4(536) + this.id), this[e4(429)].peerConnect(this));
      }
      [z(462)](e4) {
        const t4 = z;
        var i3, s3;
        n2.default[t4(507)](r2.BalancerTag, t4(415) + this.id + " " + (null === (i3 = null == e4 ? void 0 : e4.error) || void 0 === i3 ? void 0 : i3[t4(445)])), (null === (s3 = null == e4 ? void 0 : e4[t4(474)]) || void 0 === s3 ? void 0 : s3.errorDetail) === t4(479) && this[t4(433)](), this[t4(504)] = 0, this[t4(522)]++;
      }
      [z(433)]() {
        const e4 = z;
        this[e4(414)][e4(509)](), this._activeDownloads[e4(409)](), this._endDownload(e4(397), 0), this[e4(429)][e4(505)](this);
      }
      [z(423)](e4, t4) {
        const i3 = z;
        e4 === i3(517) && (n2.default.debug(r2.BalancerTag, "Probable algorithm failed"), this[i3(504)] = 0);
        let s3 = this[i3(498)][i3(444)](t4);
        s3 && n2.default[i3(507)](r2.BalancerTag, i3(518) + s3.id), this[i3(498)][i3(413)](t4);
      }
      [z(530)](e4) {
        const t4 = z;
        if (this._destroyed) return;
        const i3 = e4[t4(467)](0, 4), s3 = e4[t4(467)](4, e4[t4(480)]), a3 = i3[0], o2 = this[t4(400)](e4.slice(1, 3)), c2 = i3[3];
        if (this[t4(435)] < c2 && (this[t4(435)] = c2), a3 == b[t4(532)]) {
          const e5 = JSON.parse(this[t4(539)][t4(534)](s3));
          if (e5[E[t4(499)]]) switch (e5[E[t4(499)]]) {
            case S.request:
              this[t4(429)][t4(535)](this, e5[E.id], e5[E.identifier]);
              break;
            case S[t4(389)]:
              this[t4(540)] = e5[E[t4(389)]], this[t4(527)]++, this._lastSegmendDataMessagesTime = Date[t4(529)]();
              break;
            case S[t4(399)]:
              let i4 = e5[E.id], s4 = (e5[E.size], e5[E[t4(403)]]);
              this._lastLatencyP2P = Date[t4(529)]() - e5[E[t4(441)]], this[t4(432)] = Date[t4(529)]() - e5[E.createdAt], this[t4(429)][t4(533)](this._lastLatencyP2P);
              let a4 = 0, c3 = this._loader[t4(395)]()[t4(390)](i4);
              c3 && (a4 = c3.startTime - e5[E[t4(520)]]), a4 >= 0 ? (this[t4(546)] = true, this[t4(396)] = false) : (this[t4(546)] = false, this[t4(396)] = true), this[t4(540)][t4(510)](i4), this[t4(540)][t4(485)] > s4 && this[t4(540)][t4(506)]();
              break;
            case S[t4(531)]:
              let l2 = e5[E.identifier], d2 = e5[E[t4(419)]];
              this[t4(451)](l2, d2);
              break;
            case S[t4(451)]:
              const u2 = Date[t4(529)]() - e5[E[t4(419)]];
              this[t4(429)][t4(533)](u2);
              break;
            case S[t4(452)]:
              this._cancel[t4(541)](e5[E[t4(475)]], e5[E[t4(475)]]);
              break;
            case S[t4(391)]:
              {
                let i5 = e5[E.identifier] || 0, s5 = this[t4(498)].get(i5);
                s5 && s5.id === e5[E.id] && (this[t4(429)][t4(488)](this, s5.id), this[t4(423)](t4(517), o2));
              }
              break;
            case S[t4(500)]: {
              let i5 = this[t4(498)].get(e5[E[t4(475)]]);
              if (i5 && (i5[t4(393)] = e5[E.size], 0 == i5.startTime && (i5[t4(421)] = Date[t4(529)]()), this._totalDownloaded >= 3 && this.getDownloadBandwidth() > 0)) {
                const e6 = 1e3 * i5[t4(393)] / this[t4(401)]();
                e6 > 1.15 * A[t4(525)] && n2.default[t4(384)](r2.BalancerTag, t4(472) + e6 + "ms");
              }
            }
          }
        } else if (a3 == b[t4(500)]) {
          let e5 = this[t4(498)][t4(444)](o2);
          if (e5 && e5.id) {
            0 == e5.startTime && (e5[t4(421)] = Date[t4(529)]()), e5[t4(500)][t4(448)](s3);
            let i4 = 0;
            e5.data[t4(447)]((e6) => {
              i4 += e6.byteLength;
            });
            const a4 = Date[t4(529)]() - (e5[t4(421)] || Date[t4(529)]());
            if (i4 > e5[t4(393)] && n2.default[t4(507)](r2.BalancerTag, "SOMETHING IS WRONG, Total p2p file size is bigger than expected size. " + i4 + " " + e5[t4(393)]), i4 == e5.size) {
              let s4 = 0;
              const c3 = new Uint8Array(i4);
              for (const i5 of e5[t4(500)]) c3.set(new Uint8Array(i5), s4), s4 += i5[t4(480)];
              this[t4(487)] = this._totalDownloadedBytes + c3.byteLength, this[t4(424)]++, this._totalDownloadTime = this._totalDownloadTime + a4;
              const l2 = { time: Date.now(), size: c3[t4(480)] };
              this._lastResponses.push(l2), this[t4(429)][t4(484)](l2);
              let d2 = (Date.now() - e5[t4(421)]) / 1e3, u2 = e5.size / d2;
              this[t4(422)] = u2, this[t4(398)][t4(448)](e5.id), this[t4(429)][t4(412)](this, e5.id, a4, c3.buffer), n2.default.debug(r2.BalancerTag, t4(491) + e5.id + " download end " + e5[t4(393)]), this._endDownload(t4(482) + e5.id + " " + e5[t4(393)] + t4(417) + i4, o2);
            } else {
              let s4 = 0;
              const n3 = new Uint8Array(i4);
              for (const i5 of e5[t4(500)]) n3.set(new Uint8Array(i5), s4), s4 += i5[t4(480)];
              0 != e5[t4(393)] && this._loader[t4(406)](this, e5.id, a4, n3, e5[t4(393)]);
            }
          } else n2.default[t4(507)](r2.BalancerTag, "P2P: " + this.id + " not an active download id");
        }
      }
      [z(453)](e4) {
        const t4 = z;
        if (this[t4(512)]) return;
        this[t4(435)] >= 2 && (this._operationId++, 0 == this[t4(408)] && this[t4(408)]++);
        let i3 = this[t4(408)];
        n2.default[t4(507)](r2.BalancerTag, t4(455) + i3), this[t4(436)](e4, i3), this._send({ [E[t4(499)]]: S[t4(453)], [E.id]: e4, [E[t4(475)]]: i3 }, b[t4(532)]);
      }
      [z(531)](e4) {
        const t4 = z;
        n2.default.debug(r2.BalancerTag, t4(405) + this.id), this._send({ [E[t4(499)]]: S.ping, [E[t4(419)]]: Date[t4(529)](), [E.id]: e4, [E.identifier]: this.id }, b[t4(532)]);
      }
      [z(451)](e4, t4) {
        const i3 = z;
        n2.default[i3(507)](r2.BalancerTag, i3(497) + this.id), this[i3(545)]({ [E[i3(499)]]: S.pong, [E[i3(419)]]: t4, [E.id]: e4, [E[i3(475)]]: this.id }, b[i3(532)]);
      }
      _cancelRequest(e4, t4) {
        const i3 = z;
        this[i3(545)]({ [E.command]: S[i3(452)], [E.id]: e4, [E[i3(475)]]: t4 }, b[i3(532)]);
      }
      [z(427)](e4) {
        return K(this, 0, void 0, function* () {
          const t4 = Q;
          this[t4(512)] || this[t4(545)]({ [E[t4(499)]]: S[t4(389)], [E[t4(389)]]: e4 }, b[t4(532)]);
        });
      }
      sendSegment(e4, t4, i3) {
        var s3;
        return K(this, 0, void 0, function* () {
          const a3 = Q;
          if (!this[a3(512)]) {
            if (t4[a3(500)] && this._cancel && null == this[a3(431)].get(i3)) {
              this[a3(545)]({ [E[a3(499)]]: S[a3(500)], [E.id]: e4, [E[a3(393)]]: t4.realBodySize, [E.identifier]: i3, [E[a3(519)]]: Math[a3(496)](t4.data[a3(480)] / A[a3(526)]) + 1 }, b[a3(532)]);
              let c2 = t4[a3(461)], l2 = 0, d2 = this[a3(511)](i3), u2 = Y[a3(494)]([b.data, d2[0], d2[1], 0]), h2 = c2;
              t4[a3(473)]++;
              let p2 = Date[a3(529)]();
              try {
                for (; h2 > 0 && !this[a3(431)][a3(444)](i3); ) {
                  const e5 = Math[a3(440)](h2, A[a3(526)]);
                  for (; t4 && t4.data && t4[a3(500)][a3(480)] && e5 + l2 > t4[a3(500)].byteLength && !this._cancel.get(i3); ) yield new Promise((e6) => setTimeout(e6, 2));
                  this[a3(414)][a3(392)](Y[a3(382)]([u2, Y.from(t4[a3(500)], (null === (s3 = t4.data) || void 0 === s3 ? void 0 : s3[a3(480)]) - h2, e5)])), l2 += e5, h2 -= e5;
                }
              } catch (o2) {
                n2.default[a3(507)](r2.BalancerTag, "Could not send message to peer (maybe it was destroyed)");
              }
              this[a3(478)] = this[a3(478)] + l2, this[a3(386)] = Date[a3(529)]() - p2, this[a3(521)]++, t4[a3(473)]--, this[a3(431)][a3(444)](i3) ? this[a3(429)][a3(456)](t4[a3(500)][a3(480)] - h2) : (this._lastSent.push({ time: Date.now(), size: t4[a3(500)][a3(480)] }), this[a3(429)].peerSegmentUpload(t4.data.byteLength));
            } else n2.default.debug(r2.BalancerTag, "P2P Upload canceled.");
            null != this[a3(431)][a3(444)](i3) && (n2.default[a3(507)](r2.BalancerTag, a3(458)), this._cancel[a3(413)](i3));
          }
        });
      }
      getByteArrayFromIdentifier(e4) {
        let t4 = [0, 0];
        return t4[0] = e4 >> 8 & 255, t4[1] = 255 & e4, t4;
      }
      [z(400)](e4) {
        return (255 & e4[0]) << 8 | 255 & e4[1];
      }
      [z(542)](e4, t4) {
        const i3 = z;
        this[i3(545)]({ [E.command]: S[i3(391)], [E.id]: e4, [E[i3(475)]]: t4 }, b[i3(532)]);
      }
      [z(528)](e4, t4, i3, s3) {
        return K(this, 0, void 0, function* () {
          const n3 = Q;
          this[n3(512)] || this._send({ [E[n3(499)]]: S[n3(399)], [E.id]: e4, [E.size]: t4, [E[n3(403)]]: i3, [E.dateTime]: Date[n3(529)](), [E[n3(520)]]: s3 }, b.message);
        });
      }
      [z(545)](e4, t4) {
        const i3 = z;
        try {
          this[i3(414)][i3(392)](Y[i3(382)]([Y[i3(494)]([t4, 0, 0, 2]), Y.from(JSON.stringify(e4))]));
        } catch (s3) {
          n2.default[i3(507)](r2.BalancerTag, i3(454));
        }
      }
      getSegmentMap() {
        return this[z(540)];
      }
      [z(436)](e4, t4) {
        const i3 = z;
        n2.default[i3(507)](r2.BalancerTag, i3(430) + t4), this._activeDownloads[i3(541)](t4, { id: e4, data: [], startTime: 0, size: 0 }), setTimeout(() => {
          const s3 = i3;
          var n3;
          const r3 = this[s3(398)][s3(543)](e4);
          if (r3 < 0) {
            this[s3(416)](e4, t4);
            let i4 = 0;
            i4 = (null === (n3 = this._activeDownloads[s3(444)](t4)) || void 0 === n3 ? void 0 : n3[s3(393)]) || 0, this._loader[s3(434)](this, e4, i4), this[s3(423)](s3(410) + e4 + " " + A[s3(525)], t4);
          } else this[s3(398)][s3(515)](r3, 1);
        }, A[i3(525)]);
      }
      getOldestRequestTS() {
        const e4 = z;
        var t4;
        return (null === (t4 = this[e4(465)][0]) || void 0 === t4 ? void 0 : t4[e4(419)]) || 0;
      }
      static [z(514)](e4) {
        const t4 = z;
        let i3 = 0;
        const s3 = Date[t4(529)]();
        for (let n3 = 0; n3 < e4[t4(485)]; ) e4[n3][t4(419)] + 6e4 < s3 ? e4.splice(n3, 1) : (i3 += e4[n3][t4(393)], ++n3);
        return i3;
      }
      [z(502)]() {
        return Z[z(514)](this._lastResponses);
      }
      [z(516)]() {
        const e4 = z;
        return Z[e4(514)](this[e4(446)]);
      }
    }
    const $ = te;
    function ee() {
      const e4 = ["shift", "removeFirst", "isEmpty", "splice", "158810BOsaOd", "11466852LmzaFN", "assign", "42154FkcfJw", "peek", "size", "2313AMJXbx", "push", "1528TiKcbx", "array", "length", "copyArray", "2dAfwCe", "4640691BqGAeT", "6156268bQNhun", "203442SHDDQb", "1275825jaNNFu"];
      return (ee = function() {
        return e4;
      })();
    }
    function te(e4, t4) {
      return e4 -= 343, ee()[e4];
    }
    !(function(e4) {
      const t4 = te, i3 = e4();
      for (; ; ) try {
        if (960520 == parseInt(t4(353)) / 1 + parseInt(t4(350)) / 2 * (-parseInt(t4(351)) / 3) + parseInt(t4(352)) / 4 + -parseInt(t4(354)) / 5 + -parseInt(t4(360)) / 6 + parseInt(t4(362)) / 7 * (-parseInt(t4(346)) / 8) + parseInt(t4(344)) / 9 * (parseInt(t4(359)) / 10)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(ee);
    class ie {
      constructor(e4) {
        const t4 = te;
        this[t4(347)] = [], this[t4(343)] = e4;
      }
      add(e4) {
        const t4 = te;
        for (this[t4(347)][t4(345)](e4); this[t4(347)][t4(348)] > this[t4(343)]; ) this[t4(356)]();
      }
      removeFirst() {
        const e4 = te;
        if (!this[e4(357)]()) return this[e4(347)][e4(355)]();
      }
      [$(363)]() {
        const e4 = $;
        if (!this.isEmpty()) return this[e4(347)][0];
      }
      [$(357)]() {
        const e4 = $;
        return 0 === this[e4(347)][e4(348)];
      }
      [$(349)]() {
        const e4 = $;
        return Object[e4(361)]([], this[e4(347)]);
      }
      lastn(e4) {
        const t4 = $, i3 = Object.assign([], this[t4(347)]);
        return i3[t4(348)] <= e4 ? i3 : i3[t4(358)](i3[t4(348)] - e4);
      }
    }
    const se = ne;
    function ne(e4, t4) {
      return e4 -= 138, ae()[e4];
    }
    !(function(e4) {
      const t4 = ne, i3 = e4();
      for (; ; ) try {
        if (469729 == -parseInt(t4(161)) / 1 + -parseInt(t4(286)) / 2 + -parseInt(t4(207)) / 3 + -parseInt(t4(283)) / 4 + -parseInt(t4(175)) / 5 + parseInt(t4(304)) / 6 * (parseInt(t4(139)) / 7) + parseInt(t4(270)) / 8) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(ae);
    class re {
      constructor(e4, t4, i3, s3, n3, r3, a3, o2, c2, l2, d2, u2, h2) {
        const p2 = ne;
        this[p2(182)] = 0, this[p2(159)] = 0, this[p2(248)] = 0, this.downloadedBytes = 0, this[p2(224)] = 0, this[p2(210)] = 0, this.hugeChunks = 0, this[p2(307)] = 0, this[p2(235)] = new ie(20), this.wBandwidthForScoring = new ie(20), this[p2(142)] = 0, this[p2(202)] = 0, this[p2(312)] = 0, this.browserCacheHits = 0, this.numberOfCdnCacheHits = 0, this[p2(219)] = 0, this[p2(204)] = 0, this[p2(230)] = 0, this[p2(176)] = false, this.downloadedBytesVideo = 0, this.downloadMillisVideo = 0, this[p2(311)] = 0, this[p2(280)] = 0, this[p2(173)] = 0, this[p2(191)] = Date[p2(232)](), this[p2(275)] = 0, this[p2(192)] = 1e12, this[p2(185)] = 0, this[p2(294)] = [], this[p2(151)] = 0, this[p2(261)] = 0, this.lastPreferedVideoChunkDownloadTime = 0, this[p2(297)] = 0, this[p2(196)] = re[p2(249)], this.bandwidth = new ie(20), this[p2(299)] = new ie(20), this[p2(233)] = [], this[p2(156)] = 0, this[p2(244)] = Number[p2(316)], this[p2(170)] = 0, this[p2(293)] = Number[p2(316)], this[p2(146)] = 0, this[p2(181)] = true, this[p2(256)] = false, this[p2(148)] = new Array(), this.usedOrProbed = false, this.provider = e4, this[p2(150)] = [p2(290), p2(259), p2(162)][p2(276)](e4) ? t4 : e4, this[p2(314)] = t4, this[p2(152)] = i3, this[p2(247)] = s3, this[p2(193)] = n3, this[p2(179)] = r3, this[p2(255)] = o2, this[p2(289)] = c2, this[p2(285)] = l2, this[p2(231)] = d2, this[p2(268)] = u2, this.original = a3, this[p2(228)] = true, this[p2(223)] = false, this[p2(279)] = h2;
      }
      pushLastPreferedVideoBandwidth(e4) {
        const t4 = ne;
        this[t4(294)][t4(167)](e4), this[t4(294)][t4(296)] > 5 && this[t4(294)][t4(305)]();
      }
      getAvgLastVideoBandwidth() {
        const e4 = ne;
        let t4 = 0, i3 = 0;
        for (i3 = 0; i3 < this[e4(294)][e4(296)]; i3++) t4 += this[e4(294)][i3];
        return t4 / i3;
      }
      [se(251)]() {
        const e4 = se;
        return 0 === this[e4(233)][e4(296)] ? { time: Date[e4(232)](), size: 0 } : this[e4(233)][this[e4(233)][e4(296)] - 1];
      }
      [se(197)](e4) {
        this[se(233)] = e4;
      }
      [se(240)](e4) {
        const t4 = se;
        this[t4(233)][t4(167)](e4);
      }
      [se(177)]() {
        const e4 = se;
        return 0 == this[e4(248)] ? 0 : this.downloadMillis / this[e4(248)];
      }
      [se(274)]() {
        return this.numberOfCdnCacheHits;
      }
      getCdnCacheMisses() {
        return this[se(219)];
      }
      [se(213)](e4) {
        const t4 = se;
        if (!this._parser || !e4[t4(269)]) return;
        const i3 = Object.fromEntries(Object[t4(288)](e4.headers)[t4(243)](([e5, i4]) => [e5[t4(158)](), i4])), { hit: s3, miss: n3 } = this[t4(279)][t4(155)];
        s3 && n3 ? this[t4(218)](s3, n3, i3) : this[t4(262)](s3 || n3, i3, !!s3);
      }
      [se(218)](e4, t4, i3) {
        const s3 = se;
        var n3, r3;
        const a3 = null !== (n3 = null == e4 ? void 0 : e4[s3(298)][s3(158)]()) && void 0 !== n3 ? n3 : "", o2 = null !== (r3 = null == t4 ? void 0 : t4[s3(298)][s3(158)]()) && void 0 !== r3 ? r3 : "", c2 = a3 in i3 && L[s3(209)](i3[a3], e4), l2 = o2 in i3 && L[s3(209)](i3[o2], t4);
        c2 ? this[s3(205)]++ : l2 ? this[s3(219)]++ : this[s3(204)]++;
      }
      [se(262)](e4, t4, i3) {
        const s3 = se;
        var n3;
        const r3 = null !== (n3 = null == e4 ? void 0 : e4[s3(298)][s3(158)]()) && void 0 !== n3 ? n3 : "";
        if (r3 in t4) {
          const n4 = t4[r3];
          let a3 = false;
          e4.type === s3(229) ? a3 = e4.pattern[s3(276)](n4) : "regex" === e4[s3(221)] && (a3 = new RegExp(e4[s3(140)])[s3(284)](n4)), a3 ? this[s3(272)](i3) : this[s3(272)](!i3);
        } else this._incrementCacheCount(!i3);
      }
      [se(272)](e4) {
        const t4 = se;
        e4 ? this[t4(205)]++ : this[t4(219)]++;
      }
      [se(217)](e4) {
        const t4 = se;
        var i3, s3;
        const a3 = e4.route, o2 = e4[t4(234)] || 0, c2 = e4.size || 0, l2 = e4[t4(250)] || 0, d2 = e4[t4(310)];
        if (this[t4(308)] = true, this[t4(220)](e4[t4(237)]), d2) return this[t4(202)]++, void this[t4(312)]++;
        this[t4(248)]++, this[t4(149)] += c2, typeof this.sumResponseBytes === t4(292) ? this[t4(154)] = c2 : this[t4(154)] += c2, void 0 === this[t4(246)] ? this.minResponseBytes = c2 : this.minResponseBytes = Math[t4(241)](this[t4(246)], c2), typeof this.maxResponseBytes === t4(292) ? this[t4(238)] = c2 : this[t4(238)] = Math[t4(147)](this.maxResponseBytes, c2), typeof this[t4(236)] === t4(292) ? this[t4(236)] = 1 : this.samplesResponseBytes += 1, null != e4.compressedBytes && null != e4[t4(190)] && (typeof this[t4(163)] === t4(292) ? this[t4(163)] = e4[t4(163)] : this[t4(163)] += e4[t4(163)], typeof this[t4(190)] === t4(292) ? this.uncompressedBytes = e4[t4(190)] : this[t4(190)] += e4[t4(190)]), this[t4(213)](e4), null != e4.rendition && e4.rendition[t4(165)] && 0 == this[t4(254)] && (this[t4(176)] = false), (null == e4.rendition || !e4[t4(189)][t4(165)]) && (this[t4(224)] += c2, this[t4(210)] += l2, this.usedOnce = true, this.hugeChunks++, 0 == this.firstHugeChunkSize && (this[t4(307)] = c2)), h[t4(144)]((i4) => {
          const s4 = t4;
          if (a3.indexOf(i4) >= 0) {
            let t5 = true;
            o2 > 0 ? (c2 > 1e3 * _[s4(291)] && (t5 = false, this[s4(196)] = this[s4(196)] !== re.initialBw ? Math[s4(212)](this[s4(196)] * (1 - P[s4(171)]) + o2 * P.lastMeasurementWeight) : o2), this[s4(234)][s4(266)](o2), this[s4(299)][s4(266)]({ bw: o2 * c2, ct: c2 }), (null == e4[s4(189)] || !e4[s4(189)][s4(165)]) && (this[s4(235)][s4(266)](o2), this[s4(186)][s4(266)]({ bw: o2 * c2, ct: c2 }), this[s4(188)] += l2, this[s4(194)] += c2, this.downloadedChunksVideo++, void 0 === this.sumThroughput ? this[s4(180)] = o2 : this[s4(180)] += o2, typeof this[s4(253)] === s4(292) ? this[s4(253)] = o2 : this[s4(253)] = Math[s4(241)](this[s4(253)], o2), void 0 === this[s4(198)] ? this[s4(198)] = o2 : this[s4(198)] = Math[s4(147)](this[s4(198)], o2), typeof this[s4(201)] === s4(292) ? this[s4(201)] = 1 : this[s4(201)] += 1, typeof this.sumVideoBytes === s4(292) ? this[s4(143)] = c2 : this[s4(143)] += c2, void 0 === this[s4(300)] ? this[s4(300)] = l2 : this.sumVideoTime += l2)) : this[s4(227)]++, 0 == this._accumBw && !t5 && (this[s4(176)] = false);
          }
        }), 0 == this.downloadedBytes && (this.usedOnce = false), o2 > this[t4(156)] && (this[t4(156)] = o2), o2 < this[t4(244)] && (this[t4(244)] = o2), this[t4(230)] += l2, void 0 === this[t4(273)] ? this[t4(273)] = l2 : this[t4(273)] += l2, typeof this[t4(174)] === t4(292) ? this[t4(174)] = l2 : this[t4(174)] = Math[t4(241)](this.minResponseTime, l2), typeof this[t4(287)] === t4(292) ? this[t4(287)] = l2 : this.maxResponseTime = Math[t4(147)](this[t4(287)], l2), typeof this[t4(184)] === t4(292) ? this[t4(184)] = 1 : this.samplesResponseTime += 1, this[t4(233)][t4(167)]({ time: Date.now(), size: c2 }), (null == e4[t4(189)] || !(null === (i3 = e4.rendition) || void 0 === i3 ? void 0 : i3[t4(165)])) && (this[t4(261)] = c2, this[t4(313)] = l2), null != e4.rendition && this[t4(151)] < e4[t4(189)][t4(234)] && (this[t4(151)] = e4[t4(189)][t4(234)]), (null == e4[t4(189)] || !(null === (s3 = e4[t4(189)]) || void 0 === s3 ? void 0 : s3[t4(165)])) && (this[t4(185)] = e4[t4(234)], this.pushLastPreferedVideoBandwidth(e4[t4(234)]));
        let u2 = t4(226);
        e4[t4(189)] && (u2 = e4[t4(189)][t4(165)] ? "Audio" : t4(265));
        let p2 = 0;
        e4[t4(189)] && (p2 = e4.rendition.targetDuration), n2.default[t4(295)](r2.BalancerTag, t4(168) + u2 + t4(239) + p2 + t4(302) + e4.cdnName + t4(214) + Number(o2 / 1e6).toFixed(2) + t4(208) + Number(c2 / 1024)[t4(160)](2) + t4(303) + l2);
      }
      [se(206)](e4, t4) {
        const i3 = se, s3 = this[i3(313)], n3 = this[i3(261)];
        let r3 = this[i3(297)], a3 = s3 - r3;
        if (a3 <= 0 && (r3 = s3, a3 = s3), n3 <= 0) return 0;
        const o2 = e4 / 8 * t4, c2 = o2 * a3 / n3 + 2 * r3;
        return 0 == c2 ? 0 : 8 * o2 / (c2 / 1e3);
      }
      [se(260)]() {
        return (this[se(224)] || 0) / ((this.downloadTimeForScoring || 1) / 1e3) * 8;
      }
      getBandwidth() {
        return this[se(196)];
      }
      setBandwidth(e4) {
        this[se(196)] = e4;
      }
      [se(215)]() {
        return 8 * this[se(196)];
      }
      [se(178)]() {
        const e4 = se;
        let t4 = 0, i3 = 0;
        for (const s3 of this[e4(234)][e4(183)]()) t4 += s3, i3++;
        return i3 > 0 ? t4 / i3 : 0;
      }
      [se(164)]() {
        let e4 = 0, t4 = 0;
        for (const i3 of this.bandwidth.lastn(4)) e4 += i3, t4++;
        return t4 > 0 ? e4 / t4 : 0;
      }
      [se(267)]() {
        const e4 = se;
        let t4 = 0, i3 = 0;
        for (const s3 of this[e4(186)][e4(183)]()) t4 += s3.bw, i3 += s3.ct;
        return i3 > 0 ? t4 / i3 : 0;
      }
      getAvgRecentWBandwidth() {
        const e4 = se;
        let t4 = 0, i3 = 0;
        for (const s3 of this[e4(186)][e4(264)](4)) t4 += s3.bw, i3 += s3.ct;
        return i3 > 0 ? t4 / i3 : 0;
      }
      [se(169)]() {
        const e4 = se;
        return 0.45 * this[e4(267)]() + 0.55 * this[e4(315)]();
      }
      [se(257)]() {
        const e4 = se;
        this[e4(196)] = re[e4(249)];
      }
      [se(245)]() {
        const e4 = se;
        var t4;
        return (null === (t4 = this._lastResponses[0]) || void 0 === t4 ? void 0 : t4[e4(309)]) || 0;
      }
      [se(258)]() {
        const e4 = se, t4 = new re(this[e4(278)], this[e4(314)], this[e4(152)], this[e4(247)], this[e4(193)], this[e4(179)], this.original, this[e4(255)], this[e4(289)], this.absolute, this[e4(231)], this[e4(268)], this[e4(279)]);
        return Object[e4(195)](this)[e4(144)]((i3) => {
          const s3 = e4, n3 = i3, r3 = {};
          r3[n3] = this[n3], Object[s3(199)](t4, r3);
        }), t4;
      }
      [se(200)](e4) {
        const t4 = se;
        typeof this.sumNetworkLatency === t4(292) ? this[t4(252)] = e4 : this[t4(252)] += e4, typeof this[t4(203)] === t4(292) ? this.minNetworkLatency = e4 : this[t4(203)] = Math[t4(241)](this[t4(203)], e4), typeof this[t4(187)] === t4(292) ? this.maxNetworkLatency = e4 : this[t4(187)] = Math.max(this[t4(187)], e4), typeof this[t4(271)] === t4(292) ? this.samplesNetworkLatency = 1 : this[t4(271)] += 1;
      }
      [se(220)](e4) {
        const t4 = se;
        null != e4 && (e4 >= 100 && e4 <= 199 ? this[t4(145)] = (this[t4(145)] || 0) + 1 : e4 >= 200 && e4 <= 299 ? this[t4(166)] = (this[t4(166)] || 0) + 1 : e4 >= 300 && e4 <= 399 ? this[t4(263)] = (this[t4(263)] || 0) + 1 : e4 >= 400 && e4 <= 499 ? this[t4(277)] = (this[t4(277)] || 0) + 1 : e4 >= 500 && e4 <= 599 && (this[t4(242)] = (this[t4(242)] || 0) + 1));
      }
      [se(141)]() {
        const e4 = se, t4 = Date.now();
        this.banned ? (this.bannedTime += t4 - this.bannedRefTicToc, this[e4(191)] = t4) : (this[e4(280)] += t4 - this[e4(191)], this[e4(191)] = t4);
      }
      [se(138)]() {
        const e4 = se;
        typeof this[e4(153)] === e4(292) ? this.switches = 1 : this[e4(153)] += 1;
      }
      [se(211)]() {
        const e4 = se;
        void 0 === this[e4(222)] ? this[e4(222)] = 1 : this.switchesDueToQuality += 1;
      }
      [se(301)]() {
        const e4 = se;
        void 0 === this.switchesDueToConnectivity ? this.switchesDueToConnectivity = 1 : this[e4(306)] += 1;
      }
      [se(216)]() {
        const e4 = se;
        typeof this[e4(281)] === e4(292) ? this[e4(281)] = 1 : this[e4(281)] += 1;
      }
      [se(225)]() {
        const e4 = se;
        this[e4(154)] = void 0, this.minResponseBytes = void 0, this[e4(238)] = void 0, this[e4(236)] = void 0, this[e4(273)] = void 0, this[e4(174)] = void 0, this[e4(287)] = void 0, this[e4(184)] = void 0, this[e4(252)] = void 0, this[e4(203)] = void 0, this[e4(187)] = void 0, this[e4(271)] = void 0, this[e4(180)] = void 0, this[e4(253)] = void 0, this[e4(198)] = void 0, this[e4(201)] = void 0, this[e4(143)] = void 0, this[e4(300)] = void 0, this[e4(280)] = 0, this[e4(173)] = 0, this[e4(191)] = Date[e4(232)]();
      }
      [se(282)]() {
        const e4 = se;
        return [e4(290), "STREBOOS", "STREBOPX"].includes(this[e4(278)]);
      }
      [se(157)]() {
        this[se(256)] = true;
      }
      [se(172)]() {
        return this[se(256)];
      }
    }
    function ae() {
      const e4 = ["now", "_lastResponses", "bandwidth", "bandwidthForScoring", "samplesResponseBytes", "statusCode", "maxResponseBytes", " segment of ", "addResponse", "min", "http5xxResponses", "map", "lowestSegmentBandwidth", "getOldestRequestTS", "minResponseBytes", "path", "downloadedChunks", "initialBw", "downloadTimeMs", "getLastResponse", "sumNetworkLatency", "minThroughput", "hugeChunks", "price", "_checked", "resetBandwidth", "clone", "STREBOOS", "getVideoBandwidth", "lastPreferedVideoChunkSize", "_updateCacheCount", "http3xxResponses", "lastn", "video", "add", "getAvgWBandwidth", "auth", "headers", "24059056YBiAYO", "samplesNetworkLatency", "_incrementCacheCount", "sumResponseTime", "getCdnCacheHits", "lastUpdatedState", "includes", "http4xxResponses", "provider", "_parser", "unbannedTime", "switchesDueToErrors", "isCodavel", "812532pDnSYX", "test", "absolute", "1801734ckFEbk", "maxResponseTime", "entries", "weight", "CODAVEL", "minRequestSizeForBwEstimateKB", "undefined", "lowestPingTime", "_lastsPreferedVideoBandwidth", "verbose", "length", "lastPingTime", "header", "wBandwidth", "sumVideoTime", "incrementSwitchesDueToConnectivity", "s from ", "kb in ", "3055086CYokez", "shift", "switchesDueToConnectivity", "firstHugeChunkSize", "usedOrProbed", "time", "failed", "downloadedChunksVideo", "totalFail", "lastPreferedVideoChunkDownloadTime", "name", "getAvgRecentWBandwidth", "MAX_SAFE_INTEGER", "incrementSwitches", "7ZXhKms", "pattern", "updateAvailability", "failures", "sumVideoBytes", "forEach", "http1xxResponses", "avgPingTime", "max", "downloadedSegments", "downloadedBytes", "internal_provider", "highestRenditionBandwidth", "host", "switches", "sumResponseBytes", "cache", "highestSegmentBandwidth", "setChecked", "toLowerCase", "unBannedCount", "toFixed", "548114hzpWlt", "STREBOPX", "compressedBytes", "getAvgRecentBandwidth", "isAudio", "http2xxResponses", "push", "Downloaded a ", "getWeightedBandwidth", "highestPingTime", "lastMeasurementWeight", "isChecked", "bannedTime", "minResponseTime", "2375005LNOTDa", "usedOnce", "getAvgResponseTime", "getAvgBandwidth", "score", "sumThroughput", "isRangeCompatible", "bannedCount", "copyArray", "samplesResponseTime", "lastPreferedVideoBandwidth", "wBandwidthForScoring", "maxNetworkLatency", "downloadMillisVideo", "rendition", "uncompressedBytes", "bannedRefTicToc", "maxBandwidth", "url", "downloadedBytesVideo", "keys", "_accumBw", "setLastResponses", "maxThroughput", "assign", "addProbe", "samplesThroughput", "retries", "minNetworkLatency", "numberOfCdnCacheUnknowns", "numberOfCdnCacheHits", "calculateEffectiveBandwidth", "2759157lQceLU", "MB/s size-> ", "isHeaderMatch", "downloadTimeForScoring", "incrementSwitchesDueToQuality", "trunc", "_processCdnCache", " at ", "getBandwidthInBits", "incrementSwitchesDueToErrors", "addResp", "_updateCacheCounts", "numberOfCdnCacheMisses", "updateStatusCodeCounters", "type", "switchesDueToQuality", "banned", "downloadedBytesForScoring", "resetOnPing", "Unknown", "browserCacheHits", "active", "list", "downloadMillis", "dnsEnabled"];
      return (ae = function() {
        return e4;
      })();
    }
    re.initialBw = 9e12;
    var oe = ce;
    function ce(e4, t4) {
      return e4 -= 446, le()[e4];
    }
    function le() {
      var e4 = ["add", "trunc", "155lLtFOq", "pingsCounter", "4086IUlLAj", "getAvgPingTime", "pingsTime", "getMinPingTime", "3297kYzbuV", "_minPing", "max", "209ceTxXW", "7629296LuBAjt", "494876dgeRCg", "6pwuyoV", "131396WFqiFM", "lastMeasurementWeight", "_maxPing", "10090494JuKfDv", "623050SgbiCn", "465124cYTSEL", "averagePing", "min"];
      return (le = function() {
        return e4;
      })();
    }
    !(function(e4) {
      for (var t4 = ce, i3 = e4(); ; ) try {
        if (641277 == parseInt(t4(461)) / 1 + -parseInt(t4(454)) / 2 * (-parseInt(t4(455)) / 3) + -parseInt(t4(456)) / 4 * (-parseInt(t4(466)) / 5) + -parseInt(t4(468)) / 6 * (parseInt(t4(449)) / 7) + -parseInt(t4(453)) / 8 + parseInt(t4(459)) / 9 + parseInt(t4(460)) / 10 * (-parseInt(t4(452)) / 11)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(le);
    class de {
      constructor() {
        var e4 = ce;
        this[e4(467)] = 0, this[e4(447)] = 0, this[e4(462)] = 0, this[e4(458)] = 0, this[e4(450)] = Number.MAX_SAFE_INTEGER;
      }
      [oe(464)](e4) {
        var t4 = oe;
        this._maxPing = Math[t4(451)](this._maxPing, e4), this[t4(450)] = Math[t4(463)](this[t4(450)], e4), this[t4(447)] += e4, this[t4(467)]++, this[t4(462)] = 0 === this[t4(462)] ? e4 : Math[t4(465)](this[t4(462)] * (1 - P[t4(457)]) + e4 * P[t4(457)]);
      }
      [oe(446)]() {
        return this[oe(462)];
      }
      getMaxPingTime() {
        return this[oe(458)];
      }
      [oe(448)]() {
        return this[oe(450)];
      }
      getSimpleAveragePingTime() {
        var e4 = oe;
        return this[e4(447)] / this[e4(467)];
      }
    }
    function ue() {
      const e4 = ["_lastPingBroadcast", "getInstance", "_isMonitoring", "ping", "10lDzeZb", "542swTldz", "535344bJexfx", "length", "now", "getPeersWithContent", "done", "7mWMwsh", "lastDownloadedSegment", "getPeers", "_pingBroadcastTimeInSeconds", "isEnabled", "monitor", "values", "115ygTsFj", "3845024GMVvjq", "842JjLyku", "apply", "p2pLoader", "testPeer", "1734486SjELvR", "timeBetweenBurstsMilliseconds", "bandwidth", "375939gCtxWU", "pingTime", "newDownloadedSegment", "value", "76AqQxeV", "_instance", "7469396fszFEo"];
      return (ue = function() {
        return e4;
      })();
    }
    const he = pe;
    function pe(e4, t4) {
      return e4 -= 157, ue()[e4];
    }
    !(function(e4) {
      const t4 = pe, i3 = e4();
      for (; ; ) try {
        if (401210 == parseInt(t4(188)) / 1 * (-parseInt(t4(173)) / 2) + -parseInt(t4(158)) / 3 + -parseInt(t4(165)) / 4 * (-parseInt(t4(186)) / 5) + parseInt(t4(174)) / 6 + parseInt(t4(179)) / 7 * (parseInt(t4(187)) / 8) + -parseInt(t4(161)) / 9 * (parseInt(t4(172)) / 10) + parseInt(t4(167)) / 11) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(ue);
    class ge {
      constructor(e4) {
        const t4 = pe;
        this[t4(160)] = /* @__PURE__ */ new Map(), this[t4(162)] = /* @__PURE__ */ new Map(), this._isMonitoring = false, this[t4(182)] = 60, this[t4(168)] = Date[t4(176)](), this[t4(190)] = e4;
      }
      [he(163)](e4) {
        this[he(180)] = e4;
      }
      [he(184)]() {
        return e4 = this, i3 = function* () {
          const e5 = pe;
          if (!this._isMonitoring) for (this[e5(170)] = true; ; ) {
            if (Date.now() - this[e5(168)] > 1e3 * this._pingBroadcastTimeInSeconds) for (let t5 of this[e5(190)][e5(181)]()[e5(185)]()) this.testPeer(t5);
            else {
              for (; !this[e5(180)]; ) yield new Promise((e6) => setTimeout(e6, 1e3));
              const t5 = this[e5(190)][e5(177)](this[e5(180)]);
              t5[e5(175)] > 0 && this[e5(157)](t5[0]);
            }
            yield new Promise((t5) => setTimeout(t5, I[e5(159)]));
          }
        }, new ((t4 = void 0) || (t4 = Promise))(function(s3, n3) {
          function r3(e5) {
            try {
              o2(i3.next(e5));
            } catch (t5) {
              n3(t5);
            }
          }
          function a3(e5) {
            try {
              o2(i3.throw(e5));
            } catch (t5) {
              n3(t5);
            }
          }
          function o2(e5) {
            const i4 = pe;
            var n4;
            e5[i4(178)] ? s3(e5[i4(164)]) : (n4 = e5[i4(164)], n4 instanceof t4 ? n4 : new t4(function(e6) {
              e6(n4);
            })).then(r3, a3);
          }
          o2((i3 = i3[pe(189)](e4, [])).next());
        });
        var e4, t4, i3;
      }
      [he(157)](e4) {
        const t4 = he;
        this[t4(190)][t4(183)]() && e4[t4(171)](e4.id);
      }
      static [he(169)](e4) {
        return null != e4 && (this[he(166)] = new ge(e4)), this._instance;
      }
    }
    const fe = me;
    function me(e4, t4) {
      return e4 -= 140, ve()[e4];
    }
    function ve() {
      const e4 = ["reduce", "_options", "_bannedPeers", "_updatePeersMetricsRefCounter", "getMissingPeers", "concat", "isEnabled", "4490ACTlfj", "noContentObtained", "P2PManager", "_minPeersAvailable", "onConnected", "_sendMapToPeer", "peerFailedSegmentAbsent", "Constants", "_minNetworkLatency", "_sumVideoBytes", "428271sKUIqV", "getLastBandwith", "forEach", "_accumBw", "getMinPingTime", "_destroyed", "_maxNetworkLatency", "announcedP2P", "resource", "_uploadRequestsFailed", "_packageFound", "_timeoutRequests", "p2pId", "_cdnObject", "Active downloads vs max concurrencui P2PMO -> ", "resetOnPing", " last msg -> ", "getLastUploadsTraffic", "_sendMapToAllPeersV0", "_sumNetworkLatency", "sendSegment", "_peersUsed", "_offerInterval", "start", "endTime", "set", "8sNqMlT", "triedP2P", "addPeerResponse", "_samplesResponseBytes", "_chunkUploadDiscardedCount", "_byteDownloadCount", "verbose", "peerSegmentUploadRequest", "P2PSMAP Send map all v0 size: ", "delete", "_chunkDownloadCount", "337385XprcaL", "36xTttfq", "Warning", "1040781kVcxpk", "_byteUploadCount", "P2P", "pathname", "peerCloseListener", "indexOf", "getPeersNothing", "bind", "videoId", ") already reached", "getSegment", "max", "_failedRequests", "6399ioSXpN", "getId", "411707JmktcC", "isAudio", "getLastResponses", "trunc", "_samplesNetworkLatency", " size -> ", "12ItuLHu", "_sumResponseBytes", "_activeDownloads", "sort", "realBodySize", "_maxConcurrent", "_peersParallelUsed", "  audio -> ", "P2P adding the candidate. ", "peerSegmentLoaded", "getPeers", "_peers", "4XTWQHl", "byteLength", "MAX_SAFE_INTEGER", "rendition", "_sumVideoTime", "_maxConnectedPeers", "trackerAnnounce", "BANNING Peer -> ", "push", "map", "_segmentAbsentRequests", " delay ", "consumeOnly", "_storage", "size", "origRes", "getLastDownloadsTraffic", "_samplesThroughput", "_peerConnectionTime", "peerCanceledSegmentUpload", "timeouts", "P2P MAP send map to peer  ", "getCdnObject", "_isEnabled", "_p2pManager", "peer", "_minResponseBytes", "P2P support disabled.", "isBehind", "setBandwidth", "_sumResponseTime", "splice", "from", "slice", "_samplesResponseTime", " peer-timeouts: ", "_availablePeersMap", "https://localhost", "maxParallelP2PDownloads", "getOldestRequestTS", "_timeoutDiscardedBytes", "maxConcurrency", "random", "values", "disable", "onDiscovery", "_cdnPingTimeBean", "getAvgPingTime", " peers: ", "_accountCode", "isMaxPeers", "_activeDownloadIds", "debug", "data", " | ", "_warningListener", "updatePeerMetrics", "getPeersAhead", "undefined", "has", "enabled", "_maxResponseBytes", "_segmentsRequested", "P2PRS Requesting segment ", "upload", " available from peer ", "request", "_maxPeersParallelUsed", "P2P Warning ", "getStats", "getSegmentMap", "getUploadedUniqPeers", "_maxThroughput", "destroy", " pos: ", "_monitoringStarted", "add", "_maxPeersAvailable", "isDownloading", "setContent", "consecutiveHaveSegment", "route", "peerSegmentProgress", "sendMap", "P2P support enabled ", "_sumThroughput", "_minPeersParallelUsed", "P2P dependency does not exist. Disabling P2P!", "min", "addResponse", "maxConnectedPeers", " not available ", "P2P ADDPEERCANDIDATE - received message from ", "_downloadedPeers", "_sendNewSegmentToAllPeersV1", "P2PSMAP new segment to all peers: ", "_errorRequests", "getStorage", "p2p", "Already banned peer -> ", "getLastLatencyP2P", "length", "_minResponseTime", "now", "tracker", "monitor", "_errorListener", "_uplodadedPeers", "_candidates", "Already have max peers", "P2P peer already exist. ", "time", "_chunkUploadCount", "_totalPeerSet", "getLastSegmentDataMessagesTime", "_maxResponseTime", "sendJoin", "3565969AgFTWa", "_downloadMillisVideo", "_peerDiscoveryTime", "getDownloadBandwidth", "_uploadRequests", "get", "storeSegment", "_minBandwidth", "_maxBandwidth", "_downloadedChunksVideo", "createMap", "notice", "_performReset", "isAhead", "getPeersWithContent", "_activePeerSet", "getMaxPeers", "_downloadedBytesVideo", "getBannedPeers", "error", "301464oNnTFb", "P2P Requesting new segment ", "_byteUploadDiscardedCount", "_minThroughput", "getUploadedChunks", "getVersion", "WebRtcEvents", "sendNewSegmentAvailable", "lastMeasurementWeight", "getSegmentDataMessages", "initialBw", "yes", "peerSegmentUpload", "getLastSegmentCreatedAt", "getMaxSize", "startMonitoring", "_downloadMillis"];
      return (ve = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = me, i3 = e4();
      for (; ; ) try {
        if (251443 == -parseInt(t4(229)) / 1 + parseInt(t4(140)) / 2 + -parseInt(t4(174)) / 3 * (-parseInt(t4(247)) / 4) + parseInt(t4(211)) / 5 * (-parseInt(t4(235)) / 6) + -parseInt(t4(214)) / 7 * (parseInt(t4(200)) / 8) + -parseInt(t4(227)) / 9 * (parseInt(t4(164)) / 10) + -parseInt(t4(364)) / 11 * (-parseInt(t4(212)) / 12)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(ve);
    class ye {
      constructor(e4, t4, i3) {
        const s3 = me;
        this[s3(311)] = A.upload, this[s3(270)] = false, this._packageFound = false, this[s3(240)] = A[s3(288)], this._maxConnectedPeers = A[s3(337)], this[s3(246)] = /* @__PURE__ */ new Map(), this[s3(159)] = /* @__PURE__ */ new Map(), this[s3(355)] = /* @__PURE__ */ new Map(), this[s3(237)] = 0, this[s3(309)] = /* @__PURE__ */ new Map(), this[s3(298)] = [], this[s3(322)] = false, this[s3(376)] = false, this[s3(340)] = /* @__PURE__ */ new Map(), this._uplodadedPeers = /* @__PURE__ */ new Map(), this[s3(372)] = 0, this[s3(371)] = Number[s3(249)], this[s3(287)] = 0, this[s3(226)] = 0, this[s3(185)] = 0, this[s3(257)] = 0, this[s3(343)] = 0, this[s3(156)] = 0, this[s3(205)] = 0, this[s3(210)] = 0, this[s3(360)] = /* @__PURE__ */ new Set(), this._activePeerSet = /* @__PURE__ */ new Set(), this[s3(283)] = /* @__PURE__ */ new Map(), this[s3(160)] = 0, this[s3(196)] = 45e3, this._accumBw = re.initialBw, this[s3(365)] = 0, this[s3(381)] = 0, this._downloadedChunksVideo = 0, this[s3(142)] = 0, this._chunkUploadDiscardedCount = 0, this[s3(359)] = 0, this._byteUploadCount = 0, this._uploadRequests = 0, this._uploadRequestsFailed = 0, this[s3(179)] = false, this[s3(296)] = e4, this._options = t4, this._storage = i3, this[s3(187)] = new re(s3(216), s3(216), "", "", "", 1, false, 0, 0, false, false), this[s3(187)][s3(276)](this[s3(177)]), this[s3(187)].setLastResponses(this.getLastResponses()), this._cdnPingTimeBean = new de(), window.P2PManager ? this[s3(184)] = true : n2.default[s3(375)](r2.BalancerTag, s3(334));
      }
      [fe(163)]() {
        return this[fe(184)] && this._isEnabled;
      }
      enable() {
        this[fe(270)] = true;
      }
      [fe(291)]() {
        this[fe(270)] = false;
      }
      [fe(344)]() {
        return this[fe(260)];
      }
      [fe(318)]() {
        return this._uplodadedPeers.size;
      }
      [fe(304)]() {
        const e4 = fe;
        let t4 = 0;
        for (const i3 of this[e4(246)][e4(290)]()) i3.isAhead && t4++;
        return t4;
      }
      getPeersBehind() {
        const e4 = fe;
        let t4 = 0;
        for (const i3 of this[e4(246)][e4(290)]()) i3[e4(275)] && t4++;
        return t4;
      }
      [fe(220)]() {
        const e4 = fe;
        let t4 = 0;
        for (const i3 of this[e4(246)].values()) i3[e4(377)] || i3.isBehind || t4++;
        return t4;
      }
      getId() {
        const e4 = fe;
        var t4;
        return null === (t4 = this[e4(271)]) || void 0 === t4 ? void 0 : t4[e4(228)]();
      }
      [fe(269)]() {
        return this[fe(187)];
      }
      resetP2PConnection() {
        this[fe(376)] = true;
      }
      [fe(363)]() {
        const e4 = fe;
        var t4, i3;
        if (this[e4(184)] && this[e4(270)]) {
          const s3 = new URL(null !== (t4 = this[e4(158)][e4(182)]) && void 0 !== t4 ? t4 : "https://localhost"), n3 = this[e4(296)] + (this[e4(158)][e4(222)] || s3[e4(217)]);
          null === (i3 = this[e4(271)]) || void 0 === i3 || i3.rejoin(n3);
        }
      }
      setSettings(e4) {
        const t4 = fe;
        var i3;
        if (this._packageFound && !this[t4(270)]) if (e4[t4(345)] && e4[t4(345)][t4(307)]) {
          this._isEnabled = true, this[t4(311)] = !e4[t4(345)][t4(259)] || A[t4(311)], this[t4(240)] = e4.p2p[t4(285)] || A[t4(288)], this[t4(252)] = e4[t4(345)][t4(337)] || A[t4(337)];
          const s3 = new URL(null !== (i3 = this[t4(158)][t4(182)]) && void 0 !== i3 ? i3 : t4(284)), a3 = this[t4(296)] + (this._options[t4(222)] || s3[t4(217)]);
          this[t4(271)] = new window[t4(166)](this, a3, { tracker: e4[t4(345)][t4(253)] || A[t4(351)], accountCode: this._accountCode, announcePeers: e4[t4(345)].peerRequestsPerAnnounce }), this[t4(271)].on(window[t4(166)][t4(171)][t4(146)].Error, ye[t4(353)][t4(221)](this)).on(window[t4(166)][t4(171)][t4(146)][t4(213)], ye._warningListener.bind(this))[t4(197)](), n2.default[t4(299)](r2.BalancerTag, t4(331) + this.getId());
        } else n2.default[t4(299)](r2.BalancerTag, t4(274)), this._isEnabled = false;
      }
      [fe(155)]() {
        const e4 = fe;
        this[e4(322)] || (this._monitoringStarted = true, ge.getInstance()[e4(352)]());
      }
      [fe(297)]() {
        const e4 = fe;
        return this[e4(246)][e4(261)] > this[e4(252)] && (n2.default[e4(206)](r2.BalancerTag, "Max peers reached -> " + this[e4(246)][e4(261)]), true);
      }
      [fe(161)]() {
        const e4 = fe;
        return this[e4(252)] - this[e4(246)].size;
      }
      [fe(380)]() {
        return this[fe(252)];
      }
      getBannedPeers() {
        return this[fe(159)];
      }
      getUploadRequests() {
        return this[fe(368)];
      }
      getUploadRequestsFailed() {
        return this[fe(183)];
      }
      [fe(224)](e4) {
        const t4 = fe;
        return this._storage[t4(224)](e4[t4(186)]);
      }
      [fe(378)](e4) {
        const t4 = fe;
        if (this._destroyed || 0 == this[t4(246)][t4(261)]) return [];
        const i3 = [];
        for (const a3 of this[t4(246)][t4(290)]()) if (0 == a3[t4(317)]()[t4(348)]) {
          const e5 = Date[t4(350)]() - a3[t4(361)]();
          (e5 > 3e4 && a3[t4(149)]() < 2 || e5 > 12e4) && (this[t4(159)].set(a3.id, true), a3[t4(320)](), this[t4(218)](a3), n2.default[t4(206)](r2.BalancerTag, t4(254) + a3.id + " SM Size-> " + a3[t4(317)]()[t4(348)] + t4(190) + e5 / 1e3 + "s messages: " + a3[t4(149)]()));
        } else (!a3[t4(325)]() || a3[t4(145)]() >= 2) && a3.getSegmentMap().length > 0 && a3.getSegmentMap().indexOf(e4[t4(186)]) >= 0 && i3[t4(255)](a3);
        if (0 == i3.length) return [];
        let s3 = [];
        for (const n3 of i3) n3[t4(347)]() > 0 && n3.getLastLatencyP2P() < 5 && s3[t4(255)](n3);
        if (0 == s3[t4(348)]) for (const n3 of i3) n3[t4(347)]() > 0 && n3[t4(347)]() < 7 && s3[t4(255)](n3);
        if (0 == s3[t4(348)]) {
          let e5 = [];
          for (const n3 of i3) 0 == n3.getLastBandwith() && 0 == n3[t4(267)] && s3[t4(255)](n3), n3[t4(175)]() > 0 && e5[t4(255)](n3);
          e5 = e5[t4(238)]((e6, i4) => i4[t4(175)]() - e6[t4(175)]()), s3 = e5[t4(348)] < 4 ? s3[t4(162)](e5) : s3[t4(162)](e5[t4(280)](0, 3));
        }
        return 0 == s3.length && (s3 = i3), s3;
      }
      [fe(313)](e4, t4) {
        const i3 = fe;
        var s3, a3, o2;
        if (!this[i3(184)]) return false;
        if (n2.default[i3(206)](r2.BalancerTag, i3(188) + this._activeDownloads + " " + this[i3(240)]), this[i3(237)] > this._maxConcurrent && n2.default[i3(206)](r2.BalancerTag, "Problem max concurrency " + this._activeDownloads), !(this[i3(237)] <= this[i3(240)])) return n2.default[i3(299)](r2.BalancerTag, "P2P Unable to request to more peers max concurrency (" + this[i3(240)] + i3(223)), false;
        {
          n2.default.verbose(r2.BalancerTag, i3(141) + e4.p2pId + i3(301) + (null === (s3 = e4[i3(250)]) || void 0 === s3 ? void 0 : s3[i3(230)]) + i3(295) + this[i3(246)].size);
          const t5 = this[i3(378)](e4);
          if (t5.length > 0) {
            const s4 = Array[i3(279)](t5).sort((e5, t6) => 0.5 - Math[i3(289)]())[0];
            return this[i3(309)][i3(199)](e4[i3(186)], e4), this._activeDownloads++, e4[i3(201)] = true, s4[i3(313)](e4[i3(186)]), e4[i3(272)] = s4, s4[i3(327)]++, n2.default[i3(206)](r2.BalancerTag, i3(310) + e4[i3(186)] + "  audio -> " + (null === (a3 = e4[i3(250)]) || void 0 === a3 || a3[i3(230)], i3(151), "no") + i3(312) + s4.id + i3(234) + s4[i3(317)]().length + i3(321) + s4[i3(317)]()[i3(219)](e4[i3(186)]) + i3(282) + s4[i3(267)]), true;
          }
        }
        return n2.default.verbose(r2.BalancerTag, "P2P Requesting segment " + e4[i3(186)] + i3(242) + (null === (o2 = e4[i3(250)]) || void 0 === o2 ? void 0 : o2[i3(230)]) + i3(338)), false;
      }
      [fe(202)](e4) {
        const t4 = fe;
        this[t4(187)][t4(336)](e4);
      }
      [fe(231)]() {
        const e4 = fe;
        return Array[e4(279)](this._peers[e4(290)]())[e4(256)]((t4) => t4[e4(231)]())[e4(157)]((e5, t4) => [...e5, ...t4], []).sort((t4, i3) => i3.time - t4[e4(358)]);
      }
      addPeerLatency(e4) {
        const t4 = fe;
        this[t4(293)][t4(323)](e4), this[t4(187)].avgPingTime = this[t4(293)].getAvgPingTime(), typeof this[t4(193)] === t4(305) ? this[t4(193)] = e4 : this._sumNetworkLatency += e4, void 0 === this[t4(172)] ? this._minNetworkLatency = e4 : this[t4(172)] = Math[t4(335)](this[t4(172)], e4), void 0 === this._maxNetworkLatency ? this[t4(180)] = e4 : this[t4(180)] = Math[t4(225)](this[t4(180)], e4), typeof this[t4(233)] === t4(305) ? this._samplesNetworkLatency = 1 : this._samplesNetworkLatency += 1;
      }
      static [fe(353)](e4) {
        const t4 = fe;
        n2.default[t4(383)](r2.BalancerTag, "P2P Error: ", e4);
      }
      static [fe(302)](e4) {
        const t4 = fe;
        n2.default.warn(r2.BalancerTag, t4(315), e4);
      }
      [fe(370)](e4) {
        const t4 = fe;
        if (this[t4(311)]) {
          const i3 = this._storage[t4(370)](e4);
          !e4[t4(181)] && i3 && (e4.announcedP2P = true, this._sendNewSegmentToAllPeersV1(e4), this._sendMapToAllPeersV0());
          const s3 = this[t4(298)].indexOf(e4[t4(186)]);
          s3 >= 0 && this[t4(298)][t4(278)](s3);
        } else if (!e4[t4(181)]) {
          e4[t4(181)] = true;
          const i3 = this[t4(260)][t4(374)]();
          this[t4(246)][t4(176)]((e5) => {
            e5[t4(330)](i3);
          });
        }
      }
      [fe(192)]() {
        const e4 = fe;
        if (this._destroyed) return;
        const t4 = this[e4(260)][e4(374)](), i3 = Date[e4(350)]() - this[e4(260)][e4(153)]();
        n2.default[e4(206)](r2.BalancerTag, e4(208) + t4.length + " / " + this._peers.size + e4(258) + i3), t4[e4(348)] > 0 && this[e4(246)][e4(176)]((i4) => {
          const s3 = e4;
          0 == i4.getVersion() && i4[s3(330)](t4);
        });
      }
      [fe(341)](e4) {
        const t4 = fe;
        if (this[t4(179)]) return;
        const i3 = this._storage[t4(374)]();
        n2.default[t4(206)](r2.BalancerTag, t4(342) + i3.length), i3[t4(348)] > 0 && this[t4(246)][t4(176)]((i4) => {
          const s3 = t4;
          i4[s3(145)]() > 0 && i4[s3(147)](e4[s3(186)], e4[s3(261)], this[s3(260)][s3(154)](), e4.createdAt);
        });
      }
      [fe(169)](e4) {
        const t4 = fe;
        if (this[t4(179)]) return;
        const i3 = this[t4(260)].createMap();
        n2.default.verbose(r2.BalancerTag, t4(268) + i3[t4(348)] + " " + e4);
        let s3 = false;
        this._peers[t4(176)]((n3) => {
          const r3 = t4;
          n3.id == e4 && (n3[r3(330)](i3), s3 = true);
        }), !s3 && n2.default.verbose(r2.BalancerTag, "Problem peer doen't exists?");
      }
      addPeerCandidate(e4, t4) {
        const i3 = fe;
        var s3;
        if (!this[i3(179)]) if (this._availablePeersMap[i3(199)](e4.id, Date[i3(350)]()), null == this[i3(159)].get(e4.id)) if (n2.default[i3(206)](r2.BalancerTag, i3(339) + e4.id + " "), this[i3(297)]()) n2.default[i3(299)](r2.BalancerTag, i3(356));
        else {
          if (!this[i3(246)][i3(306)](e4.id)) {
            !this[i3(355)][i3(306)](e4.id) && this._candidates[i3(199)](e4.id, []);
            const a3 = new Z(this, e4, t4);
            null === (s3 = this[i3(355)][i3(369)](e4.id)) || void 0 === s3 || s3.push(a3), n2.default[i3(206)](r2.BalancerTag, "P2P New peer candidate " + a3.id);
          }
          this.updatePeerMetrics();
        }
        else n2.default[i3(299)](r2.BalancerTag, i3(346) + e4.id);
      }
      peerConnect(e4) {
        const t4 = fe;
        var i3;
        n2.default[t4(206)](r2.BalancerTag, "CREATEPEERCONNECTING"), this[t4(179)] || (this[t4(283)][t4(199)](e4.id, Date.now()), this[t4(382)]()[t4(369)](e4.id) || (this[t4(297)]() ? n2.default[t4(299)](r2.BalancerTag, t4(356)) : (this._peers[t4(306)](e4.id) ? (n2.default[t4(299)](r2.BalancerTag, t4(357) + e4.id), e4[t4(320)]()) : (n2.default.debug(r2.BalancerTag, t4(243) + e4.id), this._peers[t4(199)](e4.id, e4), this[t4(379)][t4(323)](e4.id), this[t4(360)][t4(323)](e4.id), null === (i3 = this[t4(355)][t4(369)](e4.id)) || void 0 === i3 || i3[t4(176)]((i4) => {
          e4 != i4 && i4[t4(320)]();
        }), this[t4(355)].delete(e4.id), this[t4(169)](e4.id)), this[t4(303)]())));
      }
      [fe(218)](e4) {
        const t4 = fe, i3 = e4;
        this[t4(246)][t4(209)](i3.id), this[t4(379)][t4(209)](i3.id);
        const s3 = this[t4(355)][t4(369)](i3.id);
        if (s3) {
          const e5 = s3[t4(219)](i3);
          e5 > -1 && (s3[t4(278)](e5, 1), !s3[t4(348)] && this[t4(355)][t4(209)](i3.id));
        }
        this[t4(303)]();
      }
      [fe(207)](e4, t4, i3) {
        const s3 = fe;
        this[s3(368)]++;
        let a3 = this[s3(354)].get(e4.id);
        if (null == a3 && (a3 = 0), this[s3(354)].set(e4.id, a3), this._destroyed) return;
        const o2 = this._storage.getSegment(t4);
        let c2 = false;
        o2 && o2[s3(300)][s3(248)] > 1 ? (e4[s3(194)](t4, o2, i3), c2 = true) : (e4.sendNoSegment(t4, i3), this._sendMapToPeer(e4.id), this[s3(183)]++), n2.default[s3(206)](r2.BalancerTag, "P2PUR Peer requested segment -> " + c2 + s3(301) + t4 + " " + (null == o2 ? void 0 : o2.size) + " " + (null == o2 ? void 0 : o2[s3(300)][s3(248)]) + s3(301) + e4.id + " " + i3 + " " + (null == o2 ? void 0 : o2[s3(262)]));
      }
      [fe(244)](e4, t4, i3, s3) {
        const n3 = fe;
        var r3;
        this[n3(237)]--, this._chunkDownloadCount++, this[n3(156)] += i3, this[n3(205)] += s3[n3(248)], typeof this[n3(236)] === n3(305) ? this[n3(236)] = s3[n3(248)] : this[n3(236)] += s3[n3(248)], typeof this._minResponseBytes === n3(305) ? this[n3(273)] = s3[n3(248)] : this[n3(273)] = Math[n3(335)](this[n3(273)], s3.byteLength), void 0 === this[n3(308)] ? this[n3(308)] = s3[n3(248)] : this[n3(308)] = Math[n3(225)](this[n3(308)], s3[n3(248)]), void 0 === this[n3(203)] ? this[n3(203)] = 1 : this[n3(203)] += 1, null === (r3 = this[n3(309)][n3(369)](t4)) || void 0 === r3 || r3[n3(326)](s3);
        const a3 = Math[n3(232)](s3[n3(248)] / (i3 / 1e3));
        this[n3(177)] = this[n3(177)] !== re[n3(150)] ? Math.trunc(this[n3(177)] * (1 - P[n3(148)]) + a3 * P[n3(148)]) : a3, this[n3(187)].setBandwidth(this._accumBw), typeof this[n3(332)] === n3(305) ? this[n3(332)] = a3 : this._sumThroughput += a3, typeof this[n3(143)] === n3(305) ? this[n3(143)] = a3 : this._minThroughput = Math[n3(335)](this._minThroughput, a3), typeof this[n3(319)] === n3(305) ? this[n3(319)] = a3 : this[n3(319)] = Math[n3(225)](this[n3(319)], a3), typeof this[n3(264)] === n3(305) ? this[n3(264)] = 1 : this._samplesThroughput += 1, typeof this[n3(173)] === n3(305) ? this[n3(173)] = s3.byteLength : this[n3(173)] += s3[n3(248)], typeof this[n3(251)] === n3(305) ? this[n3(251)] = i3 : this._sumVideoTime += i3, typeof this[n3(277)] === n3(305) ? this[n3(277)] = i3 : this[n3(277)] += i3, typeof this[n3(349)] === n3(305) ? this[n3(349)] = i3 : this[n3(349)] = Math[n3(335)](this[n3(349)], i3), typeof this._maxResponseTime === n3(305) ? this[n3(362)] = i3 : this[n3(362)] = Math[n3(225)](this._maxResponseTime, i3), typeof this._samplesResponseTime === n3(305) ? this[n3(281)] = 1 : this[n3(281)] += 1;
        const o2 = this[n3(309)].get(t4);
        if (o2) {
          const e5 = o2[n3(328)];
          h[n3(176)]((t5) => {
            const r4 = n3;
            e5[r4(219)](t5) >= 0 && (null == o2.rendition || !o2[r4(250)].isAudio) && (this._downloadMillisVideo += i3, this._downloadedBytesVideo += s3[r4(248)], this._downloadedChunksVideo++);
          }), o2[n3(198)] = Date[n3(350)](), o2[n3(239)] = s3[n3(248)], this[n3(370)](o2), this[n3(309)][n3(209)](t4);
        }
      }
      [fe(329)](e4, t4, i3, s3, n3) {
        const r3 = fe;
        if (0 == n3) return;
        const a3 = this[r3(309)][r3(369)](t4);
        if (a3 && (a3[r3(198)] = Date[r3(350)]()), a3 && !this[r3(260)].getSegment(a3.id) && (n3 > 0 && (a3.realBodySize = n3), this[r3(370)](a3)), a3 && (a3[r3(300)] = s3), a3 && a3.id) {
          const e5 = this[r3(260)][r3(224)](a3.id);
          e5 && (e5.data = s3);
        }
      }
      peerFailedSegmentTimeout(e4, t4, i3) {
        const s3 = fe;
        var n3;
        this._timeoutDiscardedBytes += i3 || 0, this._timeoutRequests++, this._activeDownloads--, this._failedRequests++, null === (n3 = this[s3(309)][s3(369)](t4)) || void 0 === n3 || n3[s3(165)](), this[s3(309)].delete(t4);
      }
      [fe(170)](e4, t4) {
        const i3 = fe;
        var s3;
        this._segmentAbsentRequests++, this[i3(237)]--, this[i3(226)]++, null === (s3 = this[i3(309)][i3(369)](t4)) || void 0 === s3 || s3[i3(165)](), this[i3(309)][i3(209)](t4);
      }
      [fe(152)](e4) {
        const t4 = fe;
        this[t4(215)] += e4, this[t4(359)]++;
      }
      getUploadedBytes() {
        return this[fe(215)];
      }
      [fe(144)]() {
        return this[fe(359)];
      }
      [fe(266)](e4) {
        const t4 = fe;
        this[t4(142)] += e4, this[t4(204)]++;
      }
      [fe(320)]() {
        const e4 = fe;
        if (this[e4(271)]) try {
          this._p2pManager[e4(320)](), delete this._p2pManager;
        } catch (t4) {
        }
        for (const [, i3] of this[e4(355)]) i3.forEach((t4) => {
          t4[e4(320)]();
        });
        for (const [, i3] of this[e4(246)]) i3[e4(320)]();
        try {
          this[e4(179)] = true, this[e4(260)][e4(320)]();
        } catch (t4) {
        }
      }
      [fe(286)]() {
        const e4 = fe;
        let t4 = Date.now();
        return this[e4(246)].forEach((i3) => {
          const s3 = e4, n3 = i3[s3(286)]();
          n3 && (t4 = Math[s3(335)](t4, n3));
        }), t4;
      }
      [fe(245)]() {
        return this[fe(246)];
      }
      [fe(316)]() {
        const e4 = fe;
        let t4 = 0, i3 = 0, s3 = 0, n3 = 0, r3 = 0;
        return this._peers[e4(176)]((a3) => {
          const o2 = e4;
          a3[o2(367)]() > 0 && (t4 += a3[o2(367)](), this[o2(372)] = Math[o2(232)](Math[o2(225)](this[o2(372)], a3.getDownloadBandwidth())), this[o2(371)] = Math[o2(232)](Math.min(this._minBandwidth, a3.getDownloadBandwidth())), i3++), s3 += a3[o2(263)](), n3 += a3[o2(191)](), r3 += a3.getTotalSendTime();
        }), t4 /= i3 || 1, t4 = Math[e4(232)](t4), { downloadEnabled: true, uploadEnabled: this[e4(311)], uploadedBytes: this[e4(215)], uploadedTime: r3, uploadedChunks: this[e4(359)], discardedUploadedChunks: this._chunkUploadDiscardedCount, discardedUploadedBytes: this[e4(142)], downloadedSegments: this[e4(210)], downloadedBytes: this[e4(205)], discardedDownloadedBytes: this[e4(287)], failedRequests: { total: this[e4(226)], absent: this[e4(257)], timeout: this._timeoutRequests, error: this[e4(343)] }, activePeers: this[e4(246)][e4(261)], totalPeers: this[e4(246)][e4(261)], downloadMillis: this._downloadMillis, maxBandwidth: this[e4(372)], minBandwidth: this[e4(371)], downloadAvgBw: t4, lastSecondsDownloadTraffic: s3, lastSecondsUploadTraffic: n3, downloadMillisVideo: this[e4(365)], downloadBytesVideo: this._downloadedBytesVideo, downloadChunksVideo: this[e4(373)], avgPingTime: this[e4(293)][e4(294)](), minPingTime: this[e4(293)][e4(178)](), maxPingTime: this[e4(293)].getMaxPingTime(), sumResponseBytes: this._sumResponseBytes, minResponseBytes: this[e4(273)], maxResponseBytes: this[e4(308)], samplesResponseBytes: this[e4(203)], sumResponseTime: this[e4(277)], minResponseTime: this[e4(349)], maxResponseTime: this._maxResponseTime, samplesResponseTime: this[e4(281)], sumNetworkLatency: this[e4(193)], minNetworkLatency: this[e4(172)], maxNetworkLatency: this[e4(180)], samplesNetworkLatency: this._samplesNetworkLatency, sumThroughput: this[e4(332)], minThroughput: this._minThroughput, maxThroughput: this[e4(319)], samplesThroughput: this[e4(264)], sumVideoBytes: this[e4(173)], sumVideoTime: this[e4(251)], peersAvailable: this._peersAvailable, maxPeersAvailable: this[e4(324)], minPeersAvailable: this[e4(167)], peersUsed: this[e4(195)], peersParallelUsed: this[e4(241)], maxPeersParallelUsed: this[e4(314)], minPeersParallelUsed: this._minPeersParallelUsed, peerDiscoveryTime: this[e4(366)], peerConnectionTime: this[e4(265)] };
      }
      [fe(189)]() {
        const e4 = fe;
        this[e4(236)] = void 0, this[e4(273)] = void 0, this[e4(308)] = void 0, this[e4(203)] = void 0, this._sumResponseTime = void 0, this[e4(349)] = void 0, this[e4(362)] = void 0, this[e4(281)] = void 0, this[e4(193)] = void 0, this[e4(172)] = void 0, this[e4(180)] = void 0, this[e4(233)] = void 0, this._sumThroughput = void 0, this._minThroughput = void 0, this[e4(319)] = void 0, this[e4(264)] = void 0, this._sumVideoBytes = void 0, this[e4(251)] = void 0, this[e4(265)] = void 0, this._peerDiscoveryTime = void 0, this[e4(160)] = 0;
      }
      onOffer(e4, t4) {
        const i3 = fe;
        this[i3(196)] = t4, this[i3(283)].set(e4, Date[i3(350)]());
      }
      [fe(303)]() {
        const e4 = fe, t4 = Date[e4(350)]() - this[e4(196)] + 15e3;
        this._availablePeersMap[e4(176)]((i3, s3) => {
          const n3 = e4;
          i3 < t4 && this._availablePeersMap[n3(209)](s3);
        }), this[e4(160)]++, this._peersUsed = this[e4(246)][e4(261)], this._peersParallelUsed = this[e4(379)][e4(261)], this._peersAvailable = this._availablePeersMap[e4(261)], 1 == this[e4(160)] ? (this[e4(333)] = this[e4(379)][e4(261)], this._maxPeersParallelUsed = this[e4(379)][e4(261)], this[e4(167)] = this[e4(283)].size, this[e4(324)] = this[e4(283)][e4(261)]) : ((null == this[e4(333)] || this[e4(333)] > this[e4(379)].size) && (this[e4(333)] = this[e4(379)][e4(261)]), (null == this[e4(314)] || this[e4(314)] < this[e4(379)][e4(261)]) && (this[e4(314)] = this._activePeerSet[e4(261)]), (null == this[e4(167)] || this[e4(167)] > this[e4(283)][e4(261)]) && (this[e4(167)] = this[e4(283)][e4(261)]), (null == this[e4(324)] || this[e4(324)] < this._availablePeersMap[e4(261)]) && (this[e4(324)] = this[e4(283)].size));
      }
      [fe(168)](e4) {
        this[fe(265)] = e4;
      }
      [fe(292)](e4) {
        this[fe(366)] = e4;
      }
    }
    const Te = Ee;
    function Se() {
      const e4 = ["floor", "values", "16191263xssSLU", "20403pzbRXg", "Selected ", "_options", "46146348vLuehz", "setChecked", " Active switching method -> ", "Original", "active", "size", "cdnPriority", "filter", "time", "maximumRelativeDeltaForTrial", "currentCDN", "Fastest CDN is -> ", " is: ", "lastUpdatedState", "_getNotUsedCdn", " of ", "name", "get", "_highetsSegmentBandwidth", "getBandwidthInBits", "delete", "_getCdnToProbe", "_cdnPriority", "130142VRaime", "CDN Candidates -> ", "getBandwidth", "splice", "getVideoBandwidth", " because not used yet", "last bandwidth", "length", "banned", "debug", "_bestScoredCdn", "_cdnList", " reference bandwidth ", "_p2pLoader", "isManifest", "some", "toFixed", "316TLvBtk", "_activeSwitching", "_bandwidthThreshold", "from", "avgPingTime", "2022jwxGLO", "23926MgtEvH", "Estimated bandwidth based on ", "forEach", "useP2P", "6329395vqsLZq", "push", "10bceaGk", "26253WSUfYP", "latency", "Current bandwidth for ", "isChecked", "set", "getCDN", "sort", " | estimated bandwidth ", "noProbing", "downloadedChunks", "27TkbfVD", "clear", "_qualityPriority", "424KxLzhc", " Mbps", "usedOnce", "getLastResponse", "P2P", "getPeersWithContent"];
      return (Se = function() {
        return e4;
      })();
    }
    function Ee(e4, t4) {
      return e4 -= 173, Se()[e4];
    }
    !(function(e4) {
      const t4 = Ee, i3 = e4();
      for (; ; ) try {
        if (885344 == -parseInt(t4(206)) / 1 * (parseInt(t4(244)) / 2) + parseInt(t4(218)) / 3 * (parseInt(t4(183)) / 4) + -parseInt(t4(193)) / 5 + parseInt(t4(188)) / 6 * (parseInt(t4(189)) / 7) + -parseInt(t4(209)) / 8 * (parseInt(t4(196)) / 9) + parseInt(t4(195)) / 10 * (-parseInt(t4(217)) / 11) + parseInt(t4(221)) / 12) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Se);
    class be {
      constructor(e4, t4, i3, s3, n3, r3) {
        const a3 = Ee;
        this._cdnList = e4, this[a3(184)] = s3, this[a3(185)] = t4, this[a3(239)] = i3, this[a3(179)] = n3, this[a3(220)] = r3;
      }
      [Te(201)](e4, t4) {
        const i3 = Te;
        let s3 = "Original";
        const a3 = /* @__PURE__ */ new Map();
        let o2 = 0, c2 = true;
        if (this._cdnList[i3(191)](function(e5, t5) {
          const s4 = i3;
          o2 += e5[s4(205)], !e5[s4(174)] && e5[s4(225)] && (a3[s4(200)](t5, e5), c2 = false);
        }), c2 && (a3[i3(207)](), this[i3(177)][i3(191)](function(e5, t5) {
          e5[i3(225)] && (e5.banned = false, a3.set(t5, e5));
        })), (0 === this._p2pLoader[i3(214)](e4)[i3(173)] || !e4[i3(192)]) && a3[i3(241)](i3(213)), n2.default.verbose(r2.BalancerTag, i3(245) + a3[i3(226)] + i3(236) + this[i3(177)][i3(226)] + i3(223) + this._activeSwitching), a3[i3(241)](i3(224)), 0 == a3.size) return s3 = i3(224), !this[i3(184)] && o2 > 0 && (s3 = t4[i3(231)]), t4.currentCDN = s3, 0 === s3[i3(173)] ? i3(224) : s3;
        if (a3.size > 0) if (this._activeSwitching) switch (t4[i3(231)], this[i3(184)]) {
          case y.qualityPriority:
            s3 = this[i3(208)](e4, a3, t4);
            break;
          case y[i3(227)]:
            s3 = this[i3(243)](e4, a3, t4);
            break;
          default:
            let n3;
            n3 = this[i3(176)](e4, a3), s3 = null === n3 ? "" : n3[i3(237)];
        }
        else {
          let n3;
          n3 = this[i3(176)](e4, a3), null === n3 || n3[i3(199)]() ? s3 = 0 !== o2 || e4[i3(180)] ? t4[i3(231)] : "" : (s3 = n3[i3(237)], t4.currentCDN = s3, n3[i3(222)]());
        }
        return s3 && "" != s3.trim() ? s3 : "Original";
      }
      [Te(208)](e4, t4, i3) {
        const s3 = Te, a3 = this[s3(220)][s3(204)] ? new Map(this[s3(177)]) : t4;
        0 === this[s3(179)][s3(214)](e4)[s3(173)] && a3[s3(241)](s3(213));
        const o2 = this._getCdnToProbe(a3, y.qualityPriority, i3[s3(231)]);
        if (o2) return n2.default[s3(175)](r2.BalancerTag, "Performing probe to " + o2[s3(237)]), i3.currentCDN = o2[s3(237)], o2[s3(237)];
        const c2 = this[s3(235)](e4);
        if (c2) return n2.default[s3(175)](r2.BalancerTag, s3(219) + c2 + s3(249)), c2;
        let l2 = "", d2 = 0;
        return t4[s3(191)]((e5) => {
          const t5 = s3, i4 = e5[t5(248)]();
          n2.default.verbose(r2.BalancerTag, e5[t5(237)] + t5(178) + i4 / 1e6 + t5(203) + e5[t5(246)]() + " highest segment bandwidth -> " + this[t5(239)] / 1e6), d2 < e5[t5(246)]() && (d2 = e5[t5(246)](), l2 = e5[t5(237)]);
        }), n2.default.debug(r2.BalancerTag, s3(232) + l2), i3[s3(231)] = l2, l2;
      }
      [Te(243)](e4, t4, i3) {
        const s3 = Te;
        var a3, o2;
        const c2 = this._options[s3(204)] ? new Map(this[s3(177)]) : t4;
        0 === this[s3(179)][s3(214)](e4)[s3(173)] && c2[s3(241)](s3(213));
        const l2 = this[s3(242)](c2, y[s3(227)], i3[s3(231)]);
        if (l2) return n2.default.debug(r2.BalancerTag, "Performing probe to " + l2[s3(237)]), i3.currentCDN = l2[s3(237)], l2[s3(237)];
        const d2 = Array.from(t4[s3(216)]()).filter((e5) => e5[s3(240)]() / 1e3 > this[s3(185)] && !e5.banned);
        if (!d2[s3(181)]((e5) => e5[s3(237)] === i3[s3(231)])) {
          const e5 = t4[s3(238)](i3.currentCDN);
          e5 && (e5[s3(234)] = 3);
        }
        let u2 = null !== (o2 = null === (a3 = d2[0]) || void 0 === a3 ? void 0 : a3[s3(237)]) && void 0 !== o2 ? o2 : "";
        if ("" === u2) {
          const e5 = Array.from(t4[s3(216)]());
          e5.sort((e6, t5) => t5[s3(246)]() - e6.getBandwidth()), u2 = e5[0][s3(237)];
        }
        return i3[s3(231)] = u2, u2;
      }
      _bestScoredCdn(e4, t4) {
        var i3;
        return null !== (i3 = Array[Te(186)](t4.values())[0]) && void 0 !== i3 ? i3 : null;
      }
      [Te(235)](e4) {
        const t4 = Te, i3 = [];
        for (const [r3, a3] of this[t4(177)]) a3.active && !a3[t4(174)] && !a3[t4(211)] && i3[t4(194)](a3[t4(237)]);
        if (0 === this._p2pLoader[t4(214)](e4).length || !e4[t4(192)]) {
          const e5 = i3.indexOf("P2P");
          e5 > -1 && i3[t4(247)](e5, 1);
        }
        if (0 == i3[t4(173)]) return;
        const s3 = i3[Math[t4(215)](Math.random() * i3[t4(173)])], n3 = this[t4(177)][t4(238)](s3);
        return null != n3 && (n3[t4(211)] = true), s3;
      }
      [Te(242)](e4, t4, i3) {
        const s3 = Te;
        let a3 = Array[s3(186)](e4[s3(216)]())[s3(228)]((e5) => e5.name !== i3);
        if (t4 === y[s3(227)]) {
          a3 = [];
          for (const [t5, n3] of e4) {
            if (t5 === i3) break;
            a3[s3(194)](n3);
          }
        }
        a3[s3(202)]((e5, t5) => e5[s3(212)]()[s3(229)] - t5[s3(212)]()[s3(229)]);
        const o2 = e4.get(i3);
        if (!o2) return;
        const c2 = o2.avgPingTime, l2 = o2[s3(240)](), d2 = t4 === y[s3(227)] ? 1e3 * this[s3(185)] : o2[s3(240)](), u2 = a3.filter((e5) => {
          const t5 = s3;
          if (Date.now() - e5[t5(212)]()[t5(229)] >= P.minimumDurationSinceLastUsedForTrialMilliseconds) return true;
          const a4 = true === this[t5(220)].noProbing, o3 = a4 ? e5.getBandwidthInBits() : c2 * l2 / e5[t5(187)];
          return n2.default.debug(r2.BalancerTag, t5(190) + t5(a4 ? 250 : 197) + " for " + e5[t5(237)] + t5(233) + (o3 / 1e6).toFixed(2) + " Mbps"), n2.default[t5(175)](r2.BalancerTag, t5(198) + i3 + ": " + (l2 / 1e6)[t5(182)](2) + t5(210)), (o3 - d2) / d2 >= -P[t5(230)];
        });
        return 0 === u2[s3(173)] ? void 0 : u2.sort((e5, t5) => e5[s3(212)]().time - t5[s3(212)]()[s3(229)])[0];
      }
    }
    function Ae(e4, t4) {
      return e4 -= 247, _e()[e4];
    }
    const we = Ae;
    function _e() {
      const e4 = ["setLoader", "bannedTime", "timeBetweenCallsMilliseconds", "avgPingTime", "shouldMonitor", "newDownloadedSegment", "7117605zUnEjO", "getNextProbingSegment", "getIsEnabled", "probeOnlyOnBanned", "ORIGINAL", "includes", "bannedCount", "onCodavelFailedResponse", "error", "onerror", "probingPolicy", "setNoProbing", "banned", "9932616uKLnFh", "_performGetCheck", "7XDhnng", "1GHfqJV", "chunkExpirationProbingMs", "monitoring", "warn", "loader", "floor", "getInstance", "lastPingTime", "1450282aYIonT", "values", "&rnpaw=", "status", "lastUpdatedState", "_instance", "testCdn", "set", "_cdns", "failures", "BANNING CDN ", "onload", "unbannedTime", "_isMonitoring", "done", "1650NIlBFc", "readyState", "onCodavelSucessfullResponse", "__awaiter", "url", "setRequestHeader", "lastDownloadedSegment", "Probing with range failed and HEAD probing is disabled by policy.", "timeBetweenBurstsMilliseconds", "setHeadOnBannedOnly", "bannedRefTicToc", "verbose", "open", "lowestPingTime", "HEAD", "_performHeadCheck", "8998530kYqzhu", "throw", "send", "HEALTHY CDN ", "next", "isCodavel", "name", "provider", "timeout", "apply", "PINGTIME No available resources to test ", "addParametersToUrl", "getTime", "usedOrProbed", " // ", "noProbing", "BANNING CDN DUE TO TIMEOUT ", "CDNLoader", "updateUrl", "now", "_performCheck", "GET", "P2P", "7740096DlRziU", "59763YrPLNU", "pingsTime", "authenticate_probes", "enabled", "6288284qQVWWa", "random", "auth", "getMinPingTime", "isRangeCompatible", "highestPingTime", "_afterCheck", "Probing with range failed failed. Falling back to HEAD request on the next probe", "updateCdnList", "3VklsHo"];
      return (_e = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = Ae, i3 = e4();
      for (; ; ) try {
        if (802625 == -parseInt(t4(280)) / 1 * (parseInt(t4(288)) / 2) + parseInt(t4(257)) / 3 * (parseInt(t4(248)) / 4) + parseInt(t4(264)) / 5 + -parseInt(t4(319)) / 6 * (-parseInt(t4(279)) / 7) + -parseInt(t4(342)) / 8 + -parseInt(t4(277)) / 9 + -parseInt(t4(303)) / 10 * (parseInt(t4(343)) / 11)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(_e);
    var Ie = function(e4, t4, i3, s3) {
      return new (i3 || (i3 = Promise))(function(t5, n3) {
        const r3 = Ae;
        function a3(e5) {
          try {
            c2(s3.next(e5));
          } catch (t6) {
            n3(t6);
          }
        }
        function o2(e5) {
          const t6 = Ae;
          try {
            c2(s3[t6(320)](e5));
          } catch (i4) {
            n3(i4);
          }
        }
        function c2(e5) {
          var s4;
          e5[Ae(302)] ? t5(e5.value) : (s4 = e5.value, s4 instanceof i3 ? s4 : new i3(function(e6) {
            e6(s4);
          })).then(a3, o2);
        }
        c2((s3 = s3[r3(328)](e4, []))[r3(323)]());
      });
    };
    class Pe {
      constructor() {
        const e4 = we;
        this.pingsTime = /* @__PURE__ */ new Map(), this[e4(282)] = /* @__PURE__ */ new Map(), this[e4(301)] = false, this._cdns = /* @__PURE__ */ new Map(), this[e4(262)] = true, this.probeOnlyOnBanned = false, this[e4(334)] = false;
      }
      static getInstance(e4) {
        const t4 = we;
        return !this[t4(293)] && (this._instance = new Pe()), null != e4 && this._instance[t4(258)](e4), this[t4(293)];
      }
      [we(258)](e4) {
        const t4 = we;
        this[t4(284)] = e4, this[t4(262)] = true;
      }
      [we(256)](e4) {
        this[we(296)] = e4;
      }
      [we(263)](e4) {
        this[we(309)] = e4;
      }
      stopMonitor() {
        this[we(262)] = false;
      }
      [we(312)](e4 = false) {
        this[we(267)] = e4;
      }
      [we(275)](e4 = false) {
        this.noProbing = e4;
      }
      monitor(e4) {
        return Ie(this, 0, void 0, function* () {
          const t4 = Ae;
          this._cdns = e4;
          const i3 = /* @__PURE__ */ new Map();
          for (const s3 of e4[t4(289)]()) i3[t4(295)](s3[t4(325)], new de()), this.pingsTime = i3;
          if (!this[t4(301)]) for (this[t4(301)] = true; this.shouldMonitor; ) {
            let e5 = this[t4(265)]();
            for (; !e5; ) yield new Promise((e6) => setTimeout(e6, 1e3)), e5 = this[t4(265)]();
            if (!this.noProbing && this[t4(309)]) for (const i4 of this[t4(296)].values()) this[t4(309)] && i4.name !== t4(341) && (yield this[t4(294)](i4, this[t4(309)]), yield new Promise((e6) => setTimeout(e6, I[t4(260)])));
            yield new Promise((e6) => setTimeout(e6, I[t4(311)]));
          }
        });
      }
      [we(265)]() {
        const e4 = we;
        if (!this[e4(309)]) return null;
        let t4 = this[e4(309)];
        return this[e4(309)].timestamp ? (/* @__PURE__ */ new Date())[e4(331)]() - this[e4(309)].timestamp < P[e4(281)] ? t4 : null : t4;
      }
      _afterCheck(e4, t4) {
        const i3 = we;
        var s3, n3, r3;
        const a3 = Date[i3(338)]() - e4;
        Pe[i3(286)]()[i3(282)][i3(295)](t4.name, a3);
        const o2 = Pe[i3(286)]()[i3(344)].get(t4.name);
        null == o2 || o2.add(a3), t4[i3(287)] = a3, t4.avgPingTime = null !== (s3 = null == o2 ? void 0 : o2.getAvgPingTime()) && void 0 !== s3 ? s3 : t4[i3(261)], t4[i3(253)] = null !== (n3 = null == o2 ? void 0 : o2.getMaxPingTime()) && void 0 !== n3 ? n3 : t4[i3(253)], t4[i3(316)] = null !== (r3 = null == o2 ? void 0 : o2[i3(251)]()) && void 0 !== r3 ? r3 : t4[i3(316)], t4.addProbe(a3);
      }
      testCdn(e4, t4) {
        return Ie(this, 0, void 0, function* () {
          const i3 = Ae;
          if (this[i3(284)] && this[i3(284)][i3(266)] && e4.active && e4[i3(326)] != i3(268) && (!this[i3(267)] || e4[i3(276)])) if (t4) {
            let s3 = this[i3(284)][i3(336)][i3(337)](t4, true, e4[i3(325)]);
            if (s3 = t4[i3(330)](s3), s3) {
              const t5 = Math[i3(285)](1e9 * Math[i3(249)]());
              s3 = s3[i3(269)]("?") ? s3 + i3(290) + t5 : s3 + "?rnpaw=" + t5;
              let a3 = 0;
              e4[i3(252)] && P[i3(274)][i3(269)](i3(340)) && (a3 = yield this[i3(278)](e4, s3)), 1 === a3 && (e4[i3(252)] = false, P.probingPolicy.includes(i3(317)) ? n2.default[i3(283)](r2.BalancerTag, i3(255)) : n2.default[i3(272)](r2.BalancerTag, i3(310))), (!e4.isRangeCompatible && P.probingPolicy[i3(269)](i3(317)) || !P[i3(274)].includes("GET") && P[i3(274)][i3(269)](i3(317))) && (a3 = yield this[i3(318)](e4, s3));
            } else n2.default[i3(314)](r2.BalancerTag, "UNABLE TO GENERATE URL FOR PROBING CHECK " + e4[i3(325)] + i3(333) + t4[i3(307)]);
          } else n2.default.verbose(r2.BalancerTag, i3(329) + e4[i3(325)]);
        });
      }
      [we(278)](e4, t4) {
        return Ie(this, 0, void 0, function* () {
          const i3 = Ae;
          return yield this[i3(339)](i3(340), e4, t4);
        });
      }
      [we(318)](e4, t4) {
        return Ie(this, 0, void 0, function* () {
          const i3 = Ae;
          return yield this._performCheck(i3(317), e4, t4);
        });
      }
      [we(339)](e4, t4, i3) {
        return Ie(this, 0, void 0, function* () {
          const s3 = Ae, a3 = new XMLHttpRequest(), o2 = Date[s3(338)](), c2 = this;
          return t4[s3(332)] = true, new Promise(function(l2, d2) {
            const u2 = s3;
            a3[u2(299)] = function() {
              const s4 = u2;
              if (4 === a3[s4(304)]) {
                let d3 = 0;
                if (e4 === s4(340) && 206 !== a3[s4(291)] && a3[s4(291)] >= 200 && a3[s4(291)] < 400) d3 = 1;
                else if (a3.status >= 200 && a3[s4(291)] < 300) {
                  if (t4.banned) {
                    const e5 = Date[s4(338)]();
                    t4.bannedTime += e5 - t4.bannedRefTicToc, t4[s4(313)] = e5, t4.banned = false, t4.unBannedCount++;
                  }
                  t4[s4(297)] = 0, n2.default[s4(314)](r2.BalancerTag, s4(322) + i3 + " " + a3[s4(291)]), t4.lastUpdatedState = 0, t4[s4(324)]() && null != c2[s4(284)] && c2.loader[s4(336)][s4(305)]();
                } else if (a3[s4(291)] >= 400) {
                  if (n2.default[s4(314)](r2.BalancerTag, s4(298) + i3 + " " + a3.status), null != t4[s4(250)] && t4.auth[s4(247)] && !t4[s4(250)][s4(345)]) {
                    if (403 != a3[s4(291)] && !t4[s4(276)]) {
                      const e5 = Date[s4(338)]();
                      t4.unbannedTime += e5 - t4[s4(313)], t4[s4(313)] = e5, t4[s4(276)] = true, t4.bannedCount++;
                    }
                  } else if (!t4[s4(276)]) {
                    const e5 = Date[s4(338)]();
                    t4.unbannedTime += e5 - t4.bannedRefTicToc, t4[s4(313)] = e5, t4[s4(276)] = true, t4[s4(270)]++;
                  }
                  t4[s4(292)] = 1, t4[s4(324)]() && null != c2.loader && c2[s4(284)][s4(336)][s4(271)](1);
                }
                0 === d3 && c2[s4(254)](o2, t4), l2(d3);
              }
            }, a3[u2(273)] = function() {
              const e5 = u2;
              if (n2.default.verbose(r2.BalancerTag, e5(298) + i3 + " " + a3[e5(291)]), t4[e5(276)]) {
                const i4 = Date[e5(338)]();
                t4.bannedTime += i4 - t4.bannedRefTicToc, t4[e5(313)] = i4;
              } else {
                const i4 = Date.now();
                t4.unbannedTime += i4 - t4.bannedRefTicToc, t4[e5(313)] = i4, t4[e5(276)] = true, t4.bannedCount++;
              }
              t4[e5(292)] = 2, t4[e5(324)]() && null != c2[e5(284)] && c2.loader[e5(336)][e5(271)](2), l2(0);
            }, a3.ontimeout = function() {
              const e5 = u2;
              if (n2.default[e5(314)](r2.BalancerTag, e5(335) + i3 + " " + a3.status), t4[e5(276)]) {
                const i4 = Date[e5(338)]();
                t4[e5(259)] += i4 - t4[e5(313)], t4.bannedRefTicToc = i4;
              } else {
                const i4 = Date.now();
                t4[e5(300)] += i4 - t4[e5(313)], t4[e5(313)] = i4, t4[e5(276)] = true, t4[e5(270)]++;
              }
              t4.lastUpdatedState = 2, t4[e5(324)]() && null != c2[e5(284)] && c2[e5(284)].CDNLoader[e5(271)](2), l2(0);
            }, a3[u2(315)](e4, i3), e4 === u2(340) && a3[u2(308)]("Range", "bytes=1-1"), a3[u2(327)] = I.callTimeoutMilliseconds, a3[u2(321)]();
          });
        });
      }
    }
    var Re = i2(61);
    const De = Le;
    function Ne() {
      const e4 = ["videoId", "string", "1938504AMtqzc", ": expected String, got ", "isDev", "updateTime", "processNumber", "Backend option ", "Unknown customData option: ", "balanceSubtitles", "processListWithAddFeature", ": undefined (null)", " (converted from string)", "Processing list with __add__ feature", "5163952JvpzzD", ": expected Boolean, got ", "799445oVCMRt", "boolean", "No customData.options received from backend", "isLive", ": expected Number, got ", "stripPathRegex", "signManifestUsingApi", "applyCustomOptionsToBalancerOptions", "Replacing list with customData values", "isArray", "jwtToken", " is empty string - preserving existing value", "false", "jwtAuthType", "every", "502644UrgJfi", "probeOnlyOnBanned", "toLowerCase", "authData", ": expected String[], got ", "slice", " keys", "Applied backend option ", "stripPathForDomainRegex", "processString", "true", "Added item to list: ", "debug", "domainWhitelistRegex", "object", ": object with ", ": [", "balanceAudio", "1476874unFqzL", "profileName", ". Preserving original value.", "301554waPJbH", "allowSpecialDelimitersInUrl", "push", "domainWhitelist", ": expected Object, got ", "Invalid type for ", "balanceManifests", "processObject", "469kpvrAm", "forceDecisionCall", "keys", ": [] (null -> empty array)", "__add__", "514PbGJAs", "bucketName", "processBoolean", "processStringArray", "chunkExpirationProbingMs"];
      return (Ne = function() {
        return e4;
      })();
    }
    function Le(e4, t4) {
      return e4 -= 232, Ne()[e4];
    }
    !(function(e4) {
      const t4 = Le, i3 = e4();
      for (; ; ) try {
        if (194137 == parseInt(t4(270)) / 1 * (parseInt(t4(275)) / 2) + -parseInt(t4(262)) / 3 + parseInt(t4(241)) / 4 + parseInt(t4(296)) / 5 + parseInt(t4(282)) / 6 + parseInt(t4(259)) / 7 + -parseInt(t4(294)) / 8) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Ne);
    class Ce {
      static [De(233)](e4, t4) {
        const i3 = De;
        t4 ? (n2.default.debug(r2.BalancerTag, "Processing customData.options from backend:", t4), Object.keys(t4).forEach((s3) => {
          const a3 = i3, o2 = t4[s3];
          switch (s3) {
            case a3(263):
              this.processBoolean(s3, o2, e4, "allowSpecialDelimitersInUrl", false);
              break;
            case a3(244):
              this[a3(269)](s3, o2, e4, a3(244));
              break;
            case "balanceManifests":
              this.processBoolean(s3, o2, e4, a3(268), false);
              break;
            case a3(276):
              this[a3(250)](s3, o2, e4, a3(276));
              break;
            case "balanceAudio":
              this.processBoolean(s3, o2, e4, a3(258), true);
              break;
            case "balanceSubtitles":
              this[a3(277)](s3, o2, e4, a3(289), true);
              break;
            case a3(279):
              this[a3(286)](s3, o2, e4, a3(279));
              break;
            case a3(265):
              this[a3(278)](s3, o2, e4, a3(265));
              break;
            case a3(254):
              this.processStringArray(s3, o2, e4, a3(254));
              break;
            case "noProbing":
              this[a3(277)](s3, o2, e4, "noProbing", false);
              break;
            case "probingOnlyOnBanned":
              this[a3(277)](s3, o2, e4, a3(242), false);
              break;
            case "stripPathForDomainRegex":
              this[a3(278)](s3, o2, e4, a3(249));
              break;
            case a3(301):
              this[a3(250)](s3, o2, e4, a3(301));
              break;
            case a3(280):
              this.processString(s3, o2, e4, a3(280));
              break;
            case a3(260):
              this[a3(250)](s3, o2, e4, a3(260));
              break;
            case a3(299):
              this.processBoolean(s3, o2, e4, a3(299), false);
              break;
            case "isDev":
              this.processBoolean(s3, o2, e4, a3(284), false);
              break;
            case "forceDecisionCall":
              this[a3(277)](s3, o2, e4, a3(271), false);
              break;
            case a3(232):
              this.processBoolean(s3, o2, e4, "signManifestUsingApi", false);
              break;
            case a3(236):
              this[a3(250)](s3, o2, e4, a3(236));
              break;
            case a3(239):
              this.processString(s3, o2, e4, a3(239));
              break;
            case a3(285):
              this.processNumber(s3, o2, e4, a3(285));
              break;
            default:
              n2.default.debug(r2.BalancerTag, a3(288) + s3);
          }
        })) : n2.default[i3(253)](r2.BalancerTag, i3(298));
      }
      static [De(277)](e4, t4, i3, s3, a3) {
        const o2 = De;
        if (null === t4) i3[s3] = a3, n2.default[o2(253)](r2.BalancerTag, o2(248) + e4 + ": " + a3 + " (null -> default)");
        else if ("" === t4) n2.default[o2(253)](r2.BalancerTag, o2(287) + e4 + o2(237));
        else if (typeof t4 === o2(297)) i3[s3] = t4, n2.default[o2(253)](r2.BalancerTag, "Applied backend option " + e4 + ": " + t4);
        else if (typeof t4 !== o2(281) || t4[o2(243)]() !== o2(251) && t4.toLowerCase() !== o2(238)) void 0 !== t4 && n2.default[o2(253)](r2.BalancerTag, "Invalid type for " + e4 + o2(295) + typeof t4 + o2(261));
        else {
          const a4 = t4[o2(243)]() === o2(251);
          i3[s3] = a4, n2.default[o2(253)](r2.BalancerTag, "Applied backend option " + e4 + ": " + a4 + o2(292));
        }
      }
      static processString(e4, t4, i3, s3) {
        const a3 = De;
        null === t4 ? (i3[s3] = void 0, n2.default[a3(253)](r2.BalancerTag, a3(248) + e4 + ": undefined (null)")) : "string" == typeof t4 ? (i3[s3] = t4, n2.default.debug(r2.BalancerTag, a3(248) + e4 + ": " + t4)) : void 0 !== t4 && n2.default.debug(r2.BalancerTag, a3(267) + e4 + a3(283) + typeof t4 + a3(261));
      }
      static [De(286)](e4, t4, i3, s3) {
        const a3 = De;
        if (null === t4) i3[s3] = void 0, n2.default.debug(r2.BalancerTag, "Applied backend option " + e4 + a3(291));
        else if ("number" == typeof t4) i3[s3] = t4, n2.default[a3(253)](r2.BalancerTag, a3(248) + e4 + ": " + t4);
        else if (typeof t4 !== a3(281) || isNaN(Number(t4))) void 0 !== t4 && n2.default.debug(r2.BalancerTag, a3(267) + e4 + a3(300) + typeof t4 + a3(261));
        else {
          const o2 = Number(t4);
          i3[s3] = o2, n2.default.debug(r2.BalancerTag, a3(248) + e4 + ": " + o2 + a3(292));
        }
      }
      static [De(278)](e4, t4, i3, s3) {
        const a3 = De;
        if (null === t4) i3[s3] = [], n2.default.debug(r2.BalancerTag, a3(248) + e4 + a3(273));
        else if (Array[a3(235)](t4) && t4[a3(240)]((e5) => typeof e5 === a3(281) || null === e5)) {
          const o2 = this[a3(290)](t4, i3[s3]);
          i3[s3] = o2, n2.default.debug(r2.BalancerTag, a3(248) + e4 + a3(257) + o2.join(", ") + "]");
        } else void 0 !== t4 && n2.default[a3(253)](r2.BalancerTag, a3(267) + e4 + a3(245) + typeof t4 + a3(261));
      }
      static [De(269)](e4, t4, i3, s3) {
        const a3 = De;
        null === t4 ? (i3[s3] = void 0, n2.default[a3(253)](r2.BalancerTag, "Applied backend option " + e4 + a3(291))) : typeof t4 !== a3(255) || Array[a3(235)](t4) ? void 0 !== t4 && n2.default[a3(253)](r2.BalancerTag, a3(267) + e4 + a3(266) + typeof t4 + a3(261)) : (i3[s3] = t4, n2.default[a3(253)](r2.BalancerTag, a3(248) + e4 + a3(256) + Object[a3(272)](t4).length + a3(247)));
      }
      static [De(290)](e4, t4) {
        const i3 = De;
        if (e4.length > 0 && e4[0] === i3(274)) {
          n2.default[i3(253)](r2.BalancerTag, i3(293));
          const s3 = e4[i3(246)](1), a3 = t4 ? [...t4] : [];
          return s3.forEach((e5) => {
            const t5 = i3;
            a3.includes(e5) ? n2.default[t5(253)](r2.BalancerTag, "Skipped duplicate item: " + e5) : (a3[t5(264)](e5), n2.default[t5(253)](r2.BalancerTag, t5(252) + e5));
          }), a3;
        }
        return n2.default[i3(253)](r2.BalancerTag, i3(234)), e4;
      }
    }
    const Oe = Be;
    function Be(e4, t4) {
      return e4 -= 467, ke()[e4];
    }
    function ke() {
      const e4 = ["getBucket", "lastCodavelRequestStatus", "debug", "activeSwitchingPriority", "_cdnPeakBandwidth", "processedApiCall", "codavelProvidersState", "isCodavel", "signManifestUsingApi", "24049620otgWEw", "onCodavelSwitched", "_cdnList", "isMasterPlaylist", "domainWhitelistRegex", "apiCallErrors", "lastPreferedVideoBandwidth", "unbannedTime", "concat", "price", "downloadedBytes", "_cdnLastInstantBandwith", "_bandwidthThreshold", "maximumRelativeDeltaForTrial", "?orresource=", "get", "usedOnce", "_method", "apply", "setNoProbing", "replace", "5837444hHzyyW", "Stripped URL: ", "requestTimeoutMilliseconds", "forEach", "trunc", "onCodavelSucessfullResponse", "Origin", "decisionCallWaitTime", "codavelBanCount", "Error parsing Balancer API response for signed URL: ", "verbose", "probingPolicy", "changeStatusCDN", "codavelSwitchesDueToConnectivity", "updateCDNStatsOnFailure", "forceDecisionCall", "updateCDNStatsOnSuccess", "codavelSwitchesDueToErrors", "isValidUrl", "applyCustomOptionsToBalancerOptions", "filter", "getSegmentDuration", "avgApiCallResponseTime", " | ", " (regex: ", "discarded", "lastUpdatedState", "6186150PIzRDi", "value", "codavelUnbanCount", "timeBetweenBurstsMilliseconds", "auth", "currentRenditionPos", "&orresource= ", "BalancerVariables", "auth_action_info", "clear", "updateSettings", "downloadedChunks", "name", "976224jSIBzu", "isNotOnWhitelist", "codavelBanRefTicToc", "stripPathRegex", "cdnBWEstimation", "lastMeasurementWeight", "_cdnInstantBandwith", "authenticate_probes", "Disabled", "duration", "customData", "progressDownloadedBytes", "segmentDuration", "host", "_activeSwitching", "lastUsedCdn", "cdnBalanceMethod", "route", "score", "signUrl", "isDev", "url", "isManifest", "_highestRenditionBandwidth", "decisionReloadIntervalPerManifestMilliseconds", "codavelSwitches", "_highestChunkBandwidth", "bannedRefTicToc", "getRouteAndFilename", "6hpGDXn", "downloadedBytesForScoring", "domainWhitelist", "setMaxBandwidth", "GET", "getCdnList", "retries", "next", "parse", "FAILED -> ", "bandwidth", "incrementSwitchesDueToErrors", "signed_url", "totalFail", "then", "9534623UdliWE", "_lastChunksLapse", "DECISION_FINISHED", "status", "timeBetweenCallsMilliseconds", "codavelSwitchesDueToQuality", "1543536cxgfnl", "signed_url_info", "probeOnlyOnBanned", "length", "maxApiCallResponseTime", "VERBOSE", "apiHost", "Original", "_activeRequests", "fileName", "_lastChunkTime", "instantBandwidth", "push", "addResp", "isNotOnCdnList", "Quality priority", "bannedCount", "getSignedUrlFromApi", "cdnName", "announcedCdns", "cdnTimeout", "token", "profileName", "incrementSwitchesDueToConnectivity", "map", "LAST_USED_CDN", "balanceManifests", "open", "activeSwitching", "latencyProbe", "getAccountCode", "maxBandwidth", "updateCodavelBanTimes", "getForceDecision", "rendition", "providers", "codavelAllBanned", "pathName", "http://", "setHeadOnBannedOnly", "_responseUUID", "getRecommendedManifest", "sign_all_requests", "Updated", "New url -> ", "getStats", "minRequestSizeForBwEstimateKB", "getActiveRequests", "_options", "formatParameters", "initializated", "active", "priorityCdn", " -> banned ", "STREBOPX", "downloadMillis", "minimumDurationSinceLastUsedForTrialMilliseconds", "size", "updateCdnList", "stripPathForDomainRegex", "incrementSwitches", "startMonitoring", "isEnabled", "_activeCdnRequests", "Bypassed ", "getFastDataService", "chunkExpirationProbingMs", "], nor one of the whitelisted domains [", "origRes", "qualityPriority", "send", "_p2pLoader", "emit", "from", "values", "1xXGxuY", "isLive", "https", "monitor", "now", "startsWith", "_retries", "codavelUnbanTime", "STREBOOS", "Invalid regex expression ", "getInstance", "bucketName", "setLogLevel", "delete", "codavelBanTime", "join", "p2pAvailable", "weight", "currentRenditionBandwidth", "getCommonVariable", "_probingInfo", "set", "minApiCallResponseTime", "2256950DSfrUH", "indexOf", "test", "parser", "_probeOnBanned", "enabled", "updateUrl", "callTimeoutMilliseconds", "getMaxBandwidth", "bolinaAvailable", "match", "setSettings", "includes", "72hpLeat", "Found a match for stripping path...(cdn: ", "absolute", "firstHugeChunkSize", "Products", "apiCallResponses", "provider", "noProbing", "_resource", "getSecure", "No matching path found to strip in URL: ", "dnsEnabled", "cdnPriority", "failures", "gotEmptyResponse", "updateProgressStats", "min", "P2P", "bannedTime", "onFailedApiResponse", "onSucessfullApiResponse", "BALANCER", "renditionCount", "failed", "_secure", "readTimeoutMilliseconds", "_firstRequestTime", "Error updating url -> ", "response", ", url: ", "default", "resource", "_totalDownloadedBytes", "path", "_noProbing", "https://", "_failedRequests", "banned", "monitoringStarted", "] (balancerManifest: ", "&advanceproxy=true", "changeCDN", "getCdnObject", "UUID", "warn", "getCDN"];
      return (ke = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = Be, i3 = e4();
      for (; ; ) try {
        if (986955 == parseInt(t4(563)) / 1 * (-parseInt(t4(586)) / 2) + -parseInt(t4(488)) / 3 + parseInt(t4(675)) / 4 + parseInt(t4(702)) / 5 + parseInt(t4(467)) / 6 * (parseInt(t4(482)) / 7) + parseInt(t4(715)) / 8 * (parseInt(t4(599)) / 9) + -parseInt(t4(654)) / 10) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(ke);
    class xe extends j {
      constructor(e4, t4, i3, s3) {
        const n3 = Be;
        super(), this[n3(666)] = T[n3(629)], this[n3(656)] = /* @__PURE__ */ new Map(), this[n3(551)] = /* @__PURE__ */ new Map(), this[n3(496)] = /* @__PURE__ */ new Map(), this._failedRequests = 0, this._chunkCount = 0, this[n3(583)] = { currentCDN: "" }, this[n3(741)] = 0, this._highestRenditionBandwidth = 0, this[n3(665)] = /* @__PURE__ */ new Map(), this[n3(721)] = /* @__PURE__ */ new Map(), this._cdnPeakBandwidth = /* @__PURE__ */ new Map(), this[n3(569)] = /* @__PURE__ */ new Map(), this._totalDownloadedBytes = 0, this[n3(625)] = 0, this[n3(498)] = 0, this[n3(483)] = 0, this[n3(581)] = 0, this[n3(707)] = 0, this[n3(621)] = 0, this.initializated = false, this[n3(637)] = false, this[n3(524)] = false, this[n3(683)] = 0, this[n3(704)] = 0, this[n3(577)] = 0, this[n3(570)] = 0, this[n3(740)] = 0, this.codavelSwitchesDueToConnectivity = 0, this[n3(692)] = 0, this[n3(487)] = 0, this.codavelBanRefTicToc = Date.now(), this[n3(646)] = 0, this[n3(651)] = /* @__PURE__ */ new Map(), this[n3(650)] = false, this.avgApiCallResponseTime = void 0, this[n3(585)] = void 0, this[n3(492)] = void 0, this.apiCallErrors = void 0, this[n3(604)] = void 0, this[n3(579)] = false, this[n3(595)] = false, this.activeSwitchingPriority = "", this.priorityCdn = "", this.announcedCdns = 0, this[n3(727)] = void 0, this[n3(536)] = e4, this._resource = t4, this[n3(559)] = i3, this.apiHost = s3;
      }
      [Oe(608)]() {
        const e4 = Oe;
        return null != this[e4(623)] && this[e4(623)];
      }
      [Oe(535)]() {
        return this[Oe(496)];
      }
      [Oe(613)]() {
        const e4 = Oe;
        this[e4(538)] = false, this[e4(656)][e4(711)]();
      }
      [Oe(597)](e4, t4) {
        const i3 = Oe;
        var s3, a3, o2, c2, l2, d2, h2, p2, g2, f2, m2, v2, S2, E2, b2, A2, w2, R2, D2, N2, C2, O2, B2, k2, x2, M2, U2, V2, q2, F2, X2, H2, G2, j2, W2, Y2, z2, K2, J2, Q2, Z2, $2;
        if (this[i3(538)]) return this.updateSettings(e4, t4);
        this[i3(656)] = /* @__PURE__ */ new Map();
        try {
          true === (null == e4 ? void 0 : e4[i3(647)]) && n2.default[i3(575)](n2.LogLevel[i3(493)]);
          let r3 = L[i3(693)](null !== (s3 = this[i3(536)].resource) && void 0 !== s3 ? s3 : "") ? L[i3(743)](this._options.resource) : { route: "", fileName: "" };
          this[i3(623)] = (null !== (o2 = null === (a3 = this[i3(536)][i3(630)]) || void 0 === a3 ? void 0 : a3[i3(587)]("https://")) && void 0 !== o2 ? o2 : -1) > -1 || void 0, this._resource.fileName = r3[i3(497)], this[i3(607)][i3(732)] = r3[i3(732)], this[i3(528)] = e4[i3(642)], this[i3(671)] = e4[i3(731)], this[i3(729)] = e4.activeSwitching, this[i3(666)] = null !== (c2 = e4.bandwidthThreshold) && void 0 !== c2 ? c2 : T.default, this[i3(590)] = e4.probeOnlyOnBanned, this[i3(633)] = e4.noProbing;
          let ee2 = void 0 !== e4.activeSwitching;
          Pe[i3(573)]().setNoProbing(null !== (l2 = this[i3(633)]) && void 0 !== l2 ? l2 : this[i3(536)].noProbing), this[i3(729)] === y[i3(611)] ? Pe.getInstance()[i3(527)](null !== (d2 = this[i3(590)]) && void 0 !== d2 ? d2 : this[i3(536)].probeOnlyOnBanned) : Pe.getInstance().setHeadOnBannedOnly(false), P[i3(720)] = null !== (g2 = null === (p2 = null === (h2 = e4[i3(725)]) || void 0 === h2 ? void 0 : h2[i3(719)]) || void 0 === p2 ? void 0 : p2.lastMeasurementWeight) && void 0 !== g2 ? g2 : P[i3(720)], P.maximumRelativeDeltaForTrial = null !== (v2 = null === (m2 = null === (f2 = e4[i3(725)]) || void 0 === f2 ? void 0 : f2[i3(719)]) || void 0 === m2 ? void 0 : m2.maximumRelativeDeltaForTrial) && void 0 !== v2 ? v2 : P[i3(667)], P[i3(544)] = null !== (b2 = null === (E2 = null === (S2 = e4.customData) || void 0 === S2 ? void 0 : S2.cdnBWEstimation) || void 0 === E2 ? void 0 : E2[i3(544)]) && void 0 !== b2 ? b2 : P.minimumDurationSinceLastUsedForTrialMilliseconds, I.callTimeoutMilliseconds = null !== (R2 = null === (w2 = null === (A2 = e4[i3(725)]) || void 0 === A2 ? void 0 : A2[i3(517)]) || void 0 === w2 ? void 0 : w2[i3(593)]) && void 0 !== R2 ? R2 : I[i3(593)], I[i3(705)] = null !== (C2 = null === (N2 = null === (D2 = e4[i3(725)]) || void 0 === D2 ? void 0 : D2[i3(517)]) || void 0 === N2 ? void 0 : N2[i3(705)]) && void 0 !== C2 ? C2 : I[i3(705)], I[i3(486)] = null !== (k2 = null === (B2 = null === (O2 = e4[i3(725)]) || void 0 === O2 ? void 0 : O2[i3(517)]) || void 0 === B2 ? void 0 : B2[i3(486)]) && void 0 !== k2 ? k2 : I[i3(486)], u[i3(682)] = null !== (x2 = e4[i3(682)]) && void 0 !== x2 ? x2 : u[i3(682)], u[i3(739)] = null !== (M2 = e4[i3(739)]) && void 0 !== M2 ? M2 : u[i3(739)], _[i3(534)] = null !== (U2 = e4[i3(534)]) && void 0 !== U2 ? U2 : _[i3(534)], _[i3(624)] = null !== (F2 = null === (q2 = null === (V2 = e4[i3(725)]) || void 0 === V2 ? void 0 : V2.cdnTimeout) || void 0 === q2 ? void 0 : q2[i3(624)]) && void 0 !== F2 ? F2 : _[i3(624)], _[i3(677)] = null !== (G2 = null === (H2 = null === (X2 = e4[i3(725)]) || void 0 === X2 ? void 0 : X2[i3(508)]) || void 0 === H2 ? void 0 : H2[i3(677)]) && void 0 !== G2 ? G2 : _.requestTimeoutMilliseconds, P.chunkExpirationProbingMs = null !== (z2 = null !== (Y2 = null === (W2 = null === (j2 = e4[i3(725)]) || void 0 === j2 ? void 0 : j2[i3(517)]) || void 0 === W2 ? void 0 : W2[i3(554)]) && void 0 !== Y2 ? Y2 : this[i3(536)][i3(554)]) && void 0 !== z2 ? z2 : P.chunkExpirationProbingMs, P[i3(686)] = null !== (Q2 = null !== (J2 = null === (K2 = e4[i3(725)]) || void 0 === K2 ? void 0 : K2[i3(686)]) && void 0 !== J2 ? J2 : this[i3(536)][i3(686)]) && void 0 !== Q2 ? Q2 : P[i3(686)], Ce[i3(694)](this[i3(536)], null === (Z2 = e4.customData) || void 0 === Z2 ? void 0 : Z2.options);
          let te2 = false, ie2 = [];
          ie2 = ee2 ? (null === ($2 = e4[i3(523)]) || void 0 === $2 ? void 0 : $2[i3(662)](e4[i3(700)] || [])) || [] : e4[i3(523)] || [], this._p2pLoader[i3(550)]() && (this[i3(551)][i3(616)] = 0, this[i3(656)][i3(584)](i3(616), this[i3(559)][i3(641)]())), this[i3(579)] = this[i3(559)][i3(550)](), this._activeSwitching == i3(557) ? this[i3(648)] = i3(503) : this[i3(729)] == i3(611) ? this[i3(648)] = "CDN priority" : this.activeSwitchingPriority = "Disabled";
          let se2 = false;
          ie2[i3(678)]((s4) => {
            const n3 = i3, r4 = s4[n3(733)] || 0, a4 = L.isValidUrl(s4[n3(736)]) ? L[n3(743)](s4[n3(736)])[n3(732)] : "";
            te2 = te2 || a4 === t4;
            const o3 = new re(s4[n3(605)], s4[n3(714)], s4[n3(728)], s4.path, a4, r4, a4 === t4, s4[n3(663)], s4[n3(580)], s4[n3(601)], s4.dnsEnabled, s4[n3(706)], e4[n3(589)]);
            o3[n3(728)] = s4[n3(728)], this[n3(656)][n3(584)](s4[n3(714)], o3), this[n3(651)] = new Map(Array[n3(561)](this[n3(656)][n3(562)]())[n3(695)]((e5) => e5.isCodavel())[n3(512)]((e5) => [e5[n3(714)], e5[n3(636)]])), this.updateCodavelBanTimes(), this[n3(551)][s4[n3(714)]] = 0, !se2 && (this[n3(540)] = s4[n3(714)], se2 = true);
          });
        } catch (ee2) {
          n2.default[i3(643)](r2.BalancerTag, ee2);
        }
        this[i3(507)] = this[i3(656)][i3(545)] - (this[i3(559)].isEnabled() ? 1 : 0), this[i3(538)] = true;
      }
      [Oe(712)](e4, t4) {
        const i3 = Oe;
        var s3, r3, a3, o2, c2, l2, d2, h2, p2, g2, f2, m2, v2, T2, S2, E2, b2, A2, w2, R2, D2, N2, C2, O2, B2, k2, x2, M2, U2, V2, q2, F2, X2, H2, G2, j2, W2, Y2;
        true === (null == e4 ? void 0 : e4[i3(647)]) && n2.default[i3(575)](n2.LogLevel[i3(493)]), e4[i3(516)], this[i3(671)] = e4[i3(731)], this[i3(729)] = e4[i3(516)], this[i3(590)] = e4[i3(490)], this._noProbing = e4[i3(606)], this[i3(579)] = this[i3(559)].isEnabled(), this[i3(729)] == i3(557) ? this[i3(648)] = "Quality priority" : "cdnPriority" == this[i3(729)] ? this[i3(648)] = "CDN priority" : this.activeSwitchingPriority = i3(723), Pe[i3(573)]()[i3(673)](null !== (s3 = this[i3(633)]) && void 0 !== s3 ? s3 : this._options.noProbing), this[i3(729)] === y[i3(611)] ? Pe[i3(573)]().setHeadOnBannedOnly(null !== (r3 = this._probeOnBanned) && void 0 !== r3 ? r3 : this[i3(536)][i3(490)]) : Pe[i3(573)]().setHeadOnBannedOnly(false), P.lastMeasurementWeight = null !== (c2 = null === (o2 = null === (a3 = e4[i3(725)]) || void 0 === a3 ? void 0 : a3[i3(719)]) || void 0 === o2 ? void 0 : o2[i3(720)]) && void 0 !== c2 ? c2 : P[i3(720)], P.maximumRelativeDeltaForTrial = null !== (h2 = null === (d2 = null === (l2 = e4[i3(725)]) || void 0 === l2 ? void 0 : l2.cdnBWEstimation) || void 0 === d2 ? void 0 : d2.maximumRelativeDeltaForTrial) && void 0 !== h2 ? h2 : P.maximumRelativeDeltaForTrial, P[i3(544)] = null !== (f2 = null === (g2 = null === (p2 = e4[i3(725)]) || void 0 === p2 ? void 0 : p2.cdnBWEstimation) || void 0 === g2 ? void 0 : g2[i3(544)]) && void 0 !== f2 ? f2 : P.minimumDurationSinceLastUsedForTrialMilliseconds, I[i3(593)] = null !== (T2 = null === (v2 = null === (m2 = e4[i3(725)]) || void 0 === m2 ? void 0 : m2[i3(517)]) || void 0 === v2 ? void 0 : v2[i3(593)]) && void 0 !== T2 ? T2 : I[i3(593)], I[i3(705)] = null !== (b2 = null === (E2 = null === (S2 = e4[i3(725)]) || void 0 === S2 ? void 0 : S2[i3(517)]) || void 0 === E2 ? void 0 : E2[i3(705)]) && void 0 !== b2 ? b2 : I[i3(705)], I[i3(486)] = null !== (R2 = null === (w2 = null === (A2 = e4.customData) || void 0 === A2 ? void 0 : A2.latencyProbe) || void 0 === w2 ? void 0 : w2[i3(486)]) && void 0 !== R2 ? R2 : I.timeBetweenCallsMilliseconds, u[i3(682)] = null !== (D2 = e4[i3(682)]) && void 0 !== D2 ? D2 : u[i3(682)], u[i3(739)] = null !== (N2 = e4.decisionReloadIntervalPerManifestMilliseconds) && void 0 !== N2 ? N2 : u.decisionReloadIntervalPerManifestMilliseconds, _.minRequestSizeForBwEstimateKB = null !== (C2 = e4[i3(534)]) && void 0 !== C2 ? C2 : _.minRequestSizeForBwEstimateKB, _.requestTimeoutMilliseconds = null !== (k2 = null === (B2 = null === (O2 = e4[i3(725)]) || void 0 === O2 ? void 0 : O2.cdnTimeout) || void 0 === B2 ? void 0 : B2[i3(677)]) && void 0 !== k2 ? k2 : _[i3(677)], _[i3(624)] = null !== (U2 = null === (M2 = null === (x2 = e4.customData) || void 0 === x2 ? void 0 : x2[i3(508)]) || void 0 === M2 ? void 0 : M2.readTimeoutMilliseconds) && void 0 !== U2 ? U2 : _[i3(624)], P[i3(554)] = null !== (X2 = null !== (F2 = null === (q2 = null === (V2 = e4[i3(725)]) || void 0 === V2 ? void 0 : V2[i3(517)]) || void 0 === q2 ? void 0 : q2.chunkExpirationProbingMs) && void 0 !== F2 ? F2 : this._options[i3(554)]) && void 0 !== X2 ? X2 : P[i3(554)], P[i3(686)] = null !== (j2 = null !== (G2 = null === (H2 = e4.customData) || void 0 === H2 ? void 0 : H2.probingPolicy) && void 0 !== G2 ? G2 : this._options.probingPolicy) && void 0 !== j2 ? j2 : P[i3(686)], Ce[i3(694)](this[i3(536)], null === (W2 = e4[i3(725)]) || void 0 === W2 ? void 0 : W2.options);
        const z2 = (null === (Y2 = e4.providers) || void 0 === Y2 ? void 0 : Y2[i3(662)](e4.discarded || [])) || [], K2 = /* @__PURE__ */ new Map();
        let J2 = false;
        z2.forEach((s4) => {
          const n3 = i3, r4 = this._cdnList.get(s4.name);
          if (r4) {
            r4[n3(539)] = true, r4[n3(728)] != s4[n3(728)] && (r4[n3(728)] = s4[n3(728)]), r4.path != s4.path && (r4[n3(632)] = s4[n3(632)]);
            let e5 = L.getRouteAndFilename(s4[n3(736)])[n3(732)];
            r4[n3(736)] != e5 && (r4.url = e5), r4[n3(706)] != s4[n3(706)] && (r4[n3(706)] = s4.auth), K2[n3(584)](s4[n3(714)], r4);
          } else {
            const i4 = s4[n3(733)] || 0, r5 = L[n3(743)](s4.url)[n3(732)], a4 = new re(s4[n3(605)], s4.name, s4.host, s4.path, r5, i4, r5 === t4, s4.price, s4[n3(580)], s4.absolute, s4[n3(610)], s4.auth, e4.parser);
            this[n3(656)][n3(584)](s4[n3(714)], a4), K2[n3(584)](s4[n3(714)], a4), this[n3(551)][s4[n3(714)]] = 0;
          }
          !J2 && (this[n3(540)] = s4[n3(714)], J2 = true);
        }), this[i3(507)] = this[i3(656)].size - (this._p2pLoader[i3(550)]() ? 1 : 0), this._cdnList = K2;
        const Q2 = z2[i3(512)]((e5) => e5[i3(714)]);
        this[i3(656)][i3(678)]((e5) => {
          const t5 = i3;
          Q2[t5(598)](e5[t5(714)]) || "ORIGINAL" == e5.provider || "P2P" == e5[t5(605)] || (e5[t5(539)] = false);
        }), this.codavelProvidersState = new Map(Array[i3(561)](this[i3(656)][i3(562)]())[i3(695)]((e5) => e5[i3(652)]())[i3(512)]((e5) => [e5[i3(714)], e5[i3(636)]])), this[i3(520)]();
      }
      [Oe(549)]() {
        const e4 = Oe;
        this[e4(729)] && (this[e4(637)] ? Pe[e4(573)]()[e4(546)](this[e4(656)]) : (this[e4(637)] = true, Pe[e4(573)]()[e4(566)](this[e4(656)])));
      }
      [Oe(689)](e4, t4) {
        const i3 = Oe;
        if (this[i3(551)][e4] < 1) return;
        this[i3(614)]();
        const s3 = this[i3(656)].get(e4);
        if (this._activeCdnRequests[e4]--, 0 == t4.retries && this[i3(635)]++, null != s3 && s3.retries--, s3 && !s3.banned) {
          if (s3[i3(636)]) {
            const e5 = Date[i3(567)]();
            s3[i3(617)] += e5 - s3[i3(742)], s3[i3(742)] = e5;
          } else {
            const e5 = Date.now();
            s3[i3(661)] += e5 - s3[i3(742)], s3.bannedRefTicToc = e5, s3[i3(636)] = true, s3[i3(504)]++;
          }
          s3.banned = true, s3.bannedCount++;
        }
        s3 && n2.default.verbose(r2.BalancerTag, i3(476) + s3[i3(714)] + i3(541) + s3[i3(636)]), s3 && (t4[i3(622)] = true, s3[i3(501)](t4), s3[i3(612)]++, s3[i3(480)]++, s3.usedOnce = true), this[i3(651)] = new Map(Array.from(this[i3(656)].values())[i3(695)]((e5) => e5[i3(652)]()).map((e5) => [e5.name, e5.banned])), this[i3(520)]();
      }
      removeActiveSegment(e4) {
        const t4 = Oe;
        this._activeRequests[t4(576)](e4.id), this._activeCdnRequests[e4[t4(506)]]--, this._chunkCount++;
      }
      [Oe(691)](e4) {
        const t4 = Oe;
        var i3, s3;
        if (e4[t4(657)] && (this.segmentDuration = e4.segmentDuration), this[t4(614)](), null != e4[t4(726)]) {
          if (this[t4(631)] = this[t4(631)] + e4[t4(545)], 0 != e4[t4(724)]) {
            const i4 = 8 * e4[t4(545)] / e4.duration;
            this._highestChunkBandwidth < i4 && (this[t4(741)] = i4);
          }
          null === (i3 = this._cdnList[t4(669)]((null == e4 ? void 0 : e4[t4(506)]) || "")) || void 0 === i3 || i3.addResp(e4);
        } else e4[t4(737)] && (this[t4(536)][t4(653)] || this._options[t4(514)]) && (null === (s3 = this[t4(656)][t4(669)]((null == e4 ? void 0 : e4[t4(506)]) || "")) || void 0 === s3 || s3.addResp(e4));
        this[t4(651)] = new Map(Array[t4(561)](this[t4(656)][t4(562)]())[t4(695)]((e5) => e5[t4(652)]()).map((e5) => [e5[t4(714)], e5.banned])), this[t4(520)]();
      }
      [Oe(472)]() {
        return this[Oe(656)];
      }
      [Oe(614)]() {
        const e4 = Oe, t4 = /* @__PURE__ */ new Map(), i3 = /* @__PURE__ */ new Map();
        this._activeRequests[e4(678)]((i4) => {
          const s3 = e4, n3 = i4[s3(499)], r3 = i4[s3(506)];
          let a3 = t4[s3(669)](r3);
          null == a3 && (a3 = 0), a3 += n3, t4[s3(584)](r3, a3);
        }), this[e4(721)] = t4, t4[e4(678)]((t5, i4) => {
          const s3 = e4, n3 = this._cdnPeakBandwidth[s3(669)](i4);
          null == n3 ? this[s3(649)][s3(584)](i4, t5) : n3 < t5 && this[s3(649)].set(i4, t5);
        }), t4[e4(678)]((t5, i4) => {
          const s3 = e4;
          0 != t5 && this[s3(665)][s3(584)](i4, t5);
        }), i3[e4(678)]((e5, t5) => {
        });
      }
      [Oe(505)](e4, i3, s3) {
        const a3 = Oe;
        var o2, c2, l2;
        const d2 = t3.default[a3(573)]()[a3(553)]()[a3(518)](), u2 = null !== (o2 = this._options[a3(510)]) && void 0 !== o2 ? o2 : "", h2 = null !== (c2 = this[a3(536)][a3(574)]) && void 0 !== c2 ? c2 : a3(629), p2 = (this[a3(536)][a3(735)], null !== (l2 = this._options.isLive) && void 0 !== l2 && l2);
        let g2 = i3;
        const f2 = new XMLHttpRequest();
        let m2 = g2 + "/" + d2 + "/" + (this._options[a3(510)] ? u2 + "/" : "") + a3(734);
        m2 = m2[a3(674)]("//", "/"), m2 = "https://" + m2;
        const v2 = { resource: e4, live: "" + p2, extended: "true", npawPluginInfo: "true", originCode: null !== this[a3(536)].bucketName && void 0 !== this[a3(536)].bucketName ? h2 : "", v: t3.default.getPluginVersion() };
        if (f2[a3(515)](a3(471), m2 + L[a3(537)](v2), false), f2[a3(558)](), f2[a3(485)] >= 200 && f2.status <= 300) try {
          if (f2[a3(627)]) {
            const e5 = JSON[a3(475)](f2.response);
            for (const t4 of e5[a3(523)]) if (t4[a3(714)] === s3 && t4[a3(706)] && t4[a3(706)].signed_url_info) return t4[a3(706)][a3(489)][a3(479)];
          }
        } catch (y2) {
          n2.default[a3(647)](r2.BalancerTag, a3(684) + y2);
        }
        else n2.default[a3(647)](r2.BalancerTag, "Error: unable to obtain API response for signed URL (status: " + f2[a3(485)] + ")");
      }
      [Oe(592)](e4, i3 = false, s3) {
        const a3 = Oe;
        var o2, c2, l2, d2, u2, h2, p2, g2, f2, m2, v2, y2, T2, S2;
        const E2 = this[a3(502)](e4[a3(736)]), b2 = this[a3(716)](e4.url), A2 = e4.isManifest && !e4[a3(622)], w2 = E2 && b2, _2 = null !== (o2 = this[a3(536)][a3(514)]) && void 0 !== o2 && o2 || null !== (c2 = this[a3(536)][a3(653)]) && void 0 !== c2 && c2;
        if (_2) {
          if (E2 && b2) {
            const t4 = Array[a3(561)](this[a3(656)][a3(562)]())[a3(512)]((e5) => '"' + e5[a3(728)] + '"'), i4 = (null !== (l2 = this[a3(536)][a3(469)]) && void 0 !== l2 ? l2 : [])[a3(662)](null !== (d2 = this[a3(536)][a3(658)]) && void 0 !== d2 ? d2 : []).map((e5) => '"' + e5 + '"');
            return void n2.default[a3(647)](r2.BalancerTag, a3(552) + e4.url + " because its host is not one of the currently active CDN hosts: [" + t4.join(",") + a3(555) + i4.join(",") + a3(638) + _2 + ")");
          }
        } else if (A2 || w2) {
          if (E2 && b2) {
            const t4 = Array[a3(561)](this[a3(656)][a3(562)]())[a3(512)]((e5) => '"' + e5[a3(728)] + '"'), i4 = (null !== (u2 = this[a3(536)][a3(469)]) && void 0 !== u2 ? u2 : []).concat(null !== (h2 = this[a3(536)][a3(658)]) && void 0 !== h2 ? h2 : []).map((e5) => '"' + e5 + '"');
            n2.default[a3(647)](r2.BalancerTag, a3(552) + e4[a3(736)] + " because its host is not one of the currently active CDN hosts: [" + t4[a3(578)](",") + a3(555) + i4[a3(578)](",") + "]");
          }
          return;
        }
        if (s3) {
          const o3 = this[a3(656)][a3(669)](s3);
          if (o3) {
            let c3 = (e4[a3(736)][a3(568)](a3(565)) ? a3(634) : a3(526)) + o3[a3(728)], l3 = false;
            if (this[a3(536)][a3(547)]) for (const t4 of this[a3(536)][a3(547)]) new RegExp(t4)[a3(588)](c3) && (n2.default.verbose(r2.BalancerTag, a3(600) + s3 + a3(628) + e4[a3(736)] + ")"), l3 = true);
            if (o3.provider === a3(571) || o3[a3(605)] === a3(542) ? c3 += "/" + t3.default[a3(573)]()[a3(553)]()[a3(518)]() + "/" + (null !== (p2 = this._options.profileName) && void 0 !== p2 ? p2 : a3(629)) + "/" + (null !== (g2 = this[a3(536)][a3(574)]) && void 0 !== g2 ? g2 : "default") : !l3 && (c3 += o3[a3(632)]), c3 += e4[a3(525)], ("STREBOOS" === o3.provider || "STREBOPX" === o3[a3(605)]) && (c3 += c3[a3(598)]("?") ? a3(708) + e4[a3(556)] : a3(668) + e4[a3(556)]), o3.provider === a3(542) && (c3 += a3(639)), null != o3[a3(706)] && o3[a3(706)][a3(591)] && (!i3 || i3 && o3[a3(706)][a3(722)])) {
              if ("append_to_url" === o3.auth[a3(710)]) {
                const e5 = (null === (f2 = o3[a3(706)][a3(489)]) || void 0 === f2 ? void 0 : f2.token) || "";
                c3 += c3.includes("?") ? "&" + e5 : "?" + e5;
              } else if (o3[a3(706)][a3(710)] === a3(530)) {
                const e5 = this.getSignedUrlFromApi(c3, this.apiHost, o3[a3(714)]);
                e5 && (c3 = e5);
              }
            }
            if (l3 && this[a3(536)][a3(718)]) {
              const e5 = new RegExp(this[a3(536)][a3(718)]), t4 = c3[a3(596)](e5);
              if (t4) {
                const e6 = t4[0];
                c3 = c3[a3(674)](e6, "/"), n2.default[a3(685)](r2.BalancerTag, a3(676) + c3);
              } else n2.default.verbose(r2.BalancerTag, a3(609) + c3 + a3(699) + this._options[a3(718)] + ")");
            }
            return c3;
          }
        }
        let I2 = /* @__PURE__ */ new Map();
        I2 = new Map(this._cdnList);
        let P2 = "", R2 = "";
        const D2 = (null === (m2 = e4[a3(522)]) || void 0 === m2 ? void 0 : m2[a3(477)]) || 0;
        for (this[a3(738)] < D2 && (this._highestRenditionBandwidth = D2); (!P2 || "" == P2) && (R2 = new be(I2, this[a3(666)], this[a3(738)], this[a3(729)], this._p2pLoader, this[a3(536)])[a3(644)](e4, this[a3(583)]), t3.default[a3(573)]().registerCommonVariable(Re.default[a3(603)][a3(620)], Re.default[a3(709)][a3(513)], R2 === a3(495) ? a3(681) : R2), R2 !== a3(616)); ) {
          const i4 = this[a3(656)].get(R2);
          try {
            if (i4 && R2 != a3(495)) {
              P2 = (e4.url[a3(568)](a3(565)) ? a3(634) : "http://") + i4[a3(728)];
              let s4 = false;
              if (this[a3(536)].stripPathForDomainRegex) for (const e5 of this[a3(536)][a3(547)]) new RegExp(e5)[a3(588)](P2) && (s4 = true);
              if (i4[a3(605)] === a3(571) || "STREBOPX" === i4[a3(605)] ? P2 += "/" + t3.default[a3(573)]().getFastDataService().getAccountCode() + "/" + (null !== (v2 = this[a3(536)][a3(510)]) && void 0 !== v2 ? v2 : a3(629)) + "/" + (null !== (y2 = this[a3(536)][a3(574)]) && void 0 !== y2 ? y2 : "default") : !s4 && (P2 += i4.path), P2 += e4[a3(525)], (i4[a3(605)] === a3(571) || "STREBOPX" === i4[a3(605)]) && (P2 += P2[a3(598)]("?") ? a3(708) + e4[a3(556)] : a3(668) + e4.origRes), i4[a3(605)] === a3(542) && (P2 += a3(639)), "" == P2 && n2.default[a3(647)](r2.BalancerTag, a3(626) + e4.url + " / " + (null === (T2 = this[a3(607)]) || void 0 === T2 ? void 0 : T2[a3(732)]) + " / " + i4[a3(714)]), s4 && this[a3(536)][a3(718)]) {
                const e5 = new RegExp(this[a3(536)][a3(718)]), t4 = P2[a3(596)](e5);
                if (t4) {
                  const e6 = t4[0];
                  P2 = P2[a3(674)](e6, "/"), n2.default[a3(685)](r2.BalancerTag, a3(676) + P2);
                } else n2.default[a3(685)](r2.BalancerTag, "No matching path found to strip in URL: " + P2 + a3(699) + this[a3(536)][a3(718)] + ")");
              }
            } else "Original" == R2 && (P2 = e4[a3(736)]);
          } catch (N2) {
          }
          I2.delete(R2);
        }
        if ("P2P" === R2) P2 = a3(616);
        else {
          this[a3(551)][R2]++;
          const t4 = this[a3(656)][a3(669)](R2);
          if (null != t4 && null != t4[a3(706)] && t4[a3(706)].enabled && (!i3 || i3 && t4.auth.authenticate_probes)) {
            if ("append_to_url" === t4[a3(706)][a3(710)]) {
              const e5 = (null === (S2 = t4[a3(706)][a3(489)]) || void 0 === S2 ? void 0 : S2[a3(509)]) || "";
              P2 += P2[a3(598)]("?") ? "&" + e5 : "?" + e5;
            } else if (t4[a3(706)].auth_action_info === a3(530)) {
              const e5 = this[a3(505)](P2, this[a3(494)], t4[a3(714)]);
              e5 && (P2 = e5);
            }
          }
          if (e4.finalUrl = P2, t4 && e4[a3(640)](P2, t4[a3(714)], t4[a3(605)]), n2.default.verbose(r2.BalancerTag, a3(532) + P2 + a3(698) + e4[a3(506)]), this[a3(730)] != R2 && this[a3(730)] !== a3(495) && void 0 !== this[a3(730)]) {
            const e5 = this[a3(656)][a3(669)](this[a3(730)]), t5 = this[a3(656)][a3(669)](R2);
            null != e5 && (e5.isCodavel() && null != t5 && !t5[a3(652)]() && (3 == e5[a3(701)] && this.onCodavelFailedResponse(3), this[a3(655)]()), e5[a3(548)](), 2 == e5[a3(701)] ? e5[a3(511)]() : 1 == e5[a3(701)] ? e5[a3(478)]() : 3 == e5[a3(701)] && e5.incrementSwitchesDueToQuality());
          }
          this.lastUsedCdn = R2;
        }
        return P2;
      }
      setResourceInfo(e4) {
        const t4 = Oe, i3 = L.isValidUrl(null != e4 ? e4 : "") ? L[t4(743)](e4) : { route: "", fileName: "" };
        this[t4(607)].fileName = i3[t4(497)], this[t4(607)].route = i3[t4(732)];
      }
      [Oe(529)]() {
        return e4 = this, s3 = function* () {
          const e5 = Be;
          let i4 = 0;
          for (; !t3.default[e5(573)]()[e5(582)](Re.default[e5(603)].BALANCER, Re.default.BalancerVariables[e5(484)]) && i4++ < 5; ) yield L.delay(300);
          if (5 === i4) return this[e5(607)].route + this[e5(607)][e5(497)];
          const s4 = Array[e5(561)](this[e5(656)][e5(562)]())[e5(695)]((t4) => t4.name !== e5(616));
          return s4[e5(491)] > 0 ? s4[0].url + this[e5(607)].fileName : this[e5(607)][e5(732)] + this._resource[e5(497)];
        }, new ((i3 = void 0) || (i3 = Promise))(function(t4, n3) {
          const r3 = Be;
          function a3(e5) {
            const t5 = Be;
            try {
              c2(s3[t5(474)](e5));
            } catch (i4) {
              n3(i4);
            }
          }
          function o2(e5) {
            try {
              c2(s3.throw(e5));
            } catch (t5) {
              n3(t5);
            }
          }
          function c2(e5) {
            const s4 = Be;
            var n4;
            e5.done ? t4(e5[s4(703)]) : (n4 = e5[s4(703)], n4 instanceof i3 ? n4 : new i3(function(e6) {
              e6(n4);
            }))[s4(481)](a3, o2);
          }
          c2((s3 = s3[r3(672)](e4, []))[r3(474)]());
        });
        var e4, i3, s3;
      }
      [Oe(533)]() {
        const e4 = Oe, t4 = [];
        let i3 = 0, s3 = 0, n3 = 0, r3 = 0, a3 = 0, o2 = 0, c2 = 0, l2 = 0;
        return this._cdnList[e4(678)]((d2) => {
          const u2 = e4;
          if ("P2P" === d2[u2(714)]) return;
          d2.updateAvailability();
          let h2 = (d2[u2(664)] || 0) / ((d2[u2(543)] || 1) / 1e3) * 8;
          const p2 = (d2[u2(468)] || 0) / ((d2.downloadTimeForScoring || 1) / 1e3) * 8;
          null == h2 && (h2 = 0);
          const g2 = this._totalDownloadedBytes / ((Date.now() - this[u2(625)]) / 1e3) * 8, f2 = this._cdnPeakBandwidth[u2(669)](d2.name) || 0, m2 = this[u2(721)][u2(669)](d2[u2(714)]) || 0, v2 = this[u2(665)][u2(669)](d2[u2(714)]) || 0;
          t4[u2(500)]({ downloadedBytes: d2[u2(664)], downloadedChunks: d2.downloadedChunks, bandwidth: Math[u2(679)](h2), instantBandwidth: Math[u2(679)](m2), lastInstantBandwidth: Math[u2(679)](v2), peakBandwidth: Math[u2(679)](f2), failures: d2.failures, totalFailures: d2.totalFail, retries: d2.retries, downloadTime: d2[u2(543)], provider: d2[u2(605)], profileName: d2[u2(714)], isActive: d2[u2(539)], ptb: g2, usedOnce: d2[u2(670)], hugeChunks: d2.hugeChunks, firstHugeChunkSize: d2[u2(602)], lastChunksLapse: this[u2(483)], maxBandwidth: d2[u2(519)], banned: d2[u2(636)], lastBandwidth: d2[u2(660)], scoringBandwidth: p2 }), i3 += d2[u2(664)], s3 += h2, n3 += f2, r3 += m2, a3 += d2[u2(713)], o2 += d2[u2(543)], c2 += d2[u2(612)], l2 += d2[u2(473)];
        }), { responseUUID: this[e4(528)], totalDownloadedBytes: i3, totalDownloadedChunks: a3, totalDownloadedTime: o2, totalFailures: c2, totalRetries: l2, activeSwitching: this._activeSwitching || "", mode: this[e4(671)] || "", totalBandwidth: Math[e4(679)](s3), totalInstantBandwidth: Math.trunc(r3), totalPeakBandwidth: Math[e4(679)](n3), cdns: t4, currentRenditionBandwidth: this[e4(581)], currentRenditionPos: this[e4(707)], renditionCount: this[e4(621)] };
      }
      [Oe(687)](e4, t4) {
        const i3 = Oe;
        let s3 = false, n3 = 0;
        return !t4 && this._cdnList[i3(678)]((e5) => {
          e5[i3(539)] && n3++;
        }), this[i3(656)].forEach((r3) => {
          const a3 = i3;
          r3[a3(714)] === e4 && (t4 && (r3[a3(539)] = true, s3 = true), !t4 && n3 > 1 && (r3[a3(539)] = false, s3 = true));
        }), s3;
      }
      [Oe(470)](e4, t4) {
        const i3 = Oe, s3 = this[i3(656)][i3(669)](e4);
        return null != s3 && (s3[i3(519)] = t4, this[i3(560)](d[i3(531)], { loader: this }), true);
      }
      [Oe(594)](e4) {
        const t4 = Oe, i3 = this[t4(656)][t4(669)](e4);
        return null != i3 ? i3[t4(519)] : 0;
      }
      [Oe(520)]() {
        const e4 = Oe, t4 = Date[e4(567)]();
        if (0 === this[e4(651)].size) return void (this[e4(717)] = t4);
        const i3 = Array[e4(561)](this[e4(651)][e4(562)]()).every((e5) => e5);
        i3 !== this[e4(524)] ? i3 ? (this[e4(570)] += t4 - this.codavelBanRefTicToc, this[e4(717)] = t4, this[e4(683)]++) : (this[e4(577)] += t4 - this.codavelBanRefTicToc, this.codavelBanRefTicToc = t4, this.codavelUnbanCount++) : i3 ? (this[e4(577)] += t4 - this[e4(717)], this[e4(717)] = t4) : (this[e4(570)] += t4 - this[e4(717)], this[e4(717)] = t4), this.codavelAllBanned = i3;
      }
      resetOnPing() {
        const e4 = Oe;
        this[e4(577)] = 0, this[e4(570)] = 0, this[e4(717)] = Date[e4(567)](), this[e4(650)] = false, this[e4(697)] = void 0, this[e4(585)] = void 0, this[e4(492)] = void 0, this[e4(659)] = void 0, this.apiCallResponses = void 0;
      }
      [Oe(655)]() {
        const e4 = Oe;
        this.codavelSwitches++, 2 == this[e4(646)] ? this[e4(688)]++ : 1 == this[e4(646)] ? this[e4(692)]++ : 3 == this[e4(646)] && this[e4(487)]++;
      }
      [Oe(680)]() {
        this[Oe(646)] = 0;
      }
      onCodavelFailedResponse(e4) {
        this[Oe(646)] = e4;
      }
      [Oe(618)]() {
        const e4 = Oe;
        null == this[e4(659)] ? this[e4(659)] = 1 : this[e4(659)] += 1, this[e4(650)] = true;
      }
      [Oe(619)](e4) {
        const t4 = Oe;
        null == this[t4(604)] ? this.apiCallResponses = 1 : this.apiCallResponses += 1, null == this.minApiCallResponseTime ? this[t4(585)] = e4 : this[t4(585)] = Math[t4(615)](this.minApiCallResponseTime, e4), null == this[t4(697)] ? this[t4(697)] = e4 : this[t4(697)] = this.avgApiCallResponseTime + (e4 - this[t4(697)]) / this[t4(604)], null == this[t4(492)] ? this[t4(492)] = e4 : this[t4(492)] = Math.max(this.maxApiCallResponseTime, e4), this[t4(650)] = true;
      }
      [Oe(645)]() {
        return this[Oe(536)].bucketName;
      }
      getIsLive() {
        const e4 = Oe;
        return this[e4(536)][e4(564)];
      }
      [Oe(521)]() {
        const e4 = Oe;
        return this._options[e4(690)];
      }
      [Oe(696)]() {
        return this[Oe(727)];
      }
      [Oe(502)](e4) {
        const t4 = Oe;
        let i3 = false;
        const s3 = new URL(e4);
        for (const n3 of this[t4(656)][t4(562)]()) if (n3[t4(728)] === s3[t4(728)]) {
          i3 = true;
          break;
        }
        return !i3;
      }
      [Oe(716)](e4) {
        const t4 = Oe;
        var i3, s3;
        let a3 = false;
        const o2 = new URL(e4);
        for (const l2 of null !== (i3 = this[t4(536)][t4(658)]) && void 0 !== i3 ? i3 : []) try {
          if (new RegExp(l2)[t4(588)](o2[t4(728)])) {
            a3 = true;
            break;
          }
        } catch (c2) {
          n2.default[t4(647)](r2.BalancerTag, t4(572) + l2);
        }
        for (const n3 of null !== (s3 = this[t4(536)][t4(469)]) && void 0 !== s3 ? s3 : []) {
          if (a3) break;
          if (n3 === o2.host) {
            a3 = true;
            break;
          }
        }
        return !a3;
      }
    }
    const Me = Ue;
    function Ue(e4, t4) {
      return e4 -= 263, Ve()[e4];
    }
    function Ve() {
      const e4 = ["endTime", "9366474SLKILS", "7zGGvMb", "undefined", "createdAt", "storeSegment", "clear", "data", "945068oQXdeS", "getLastSegmentCreatedAt", "getSegment", "6092835qZgtwW", "count", "_lastSegmentId", "startTime", "p2pId", "size", "_localMem", "_removeOldSegments", "_expTime", "get", "cachedSegmentExpiration", "27074QZvQMn", "8AtAXJC", "set", "has", "p2p", "307155VYrPAA", "safeMaxCount", "forEach", "setSettings", "now", "_loader", "2663048IaSdCJ", "getSize", "_maxSize", "expiration", "13018032cxwYnJ", "_reduceMemSize", "delete", "createMap", "getLastSegmentId", "debug"];
      return (Ve = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = Ue, i3 = e4();
      for (; ; ) try {
        if (783198 == -parseInt(t4(290)) / 1 + -parseInt(t4(291)) / 2 * (parseInt(t4(295)) / 3) + -parseInt(t4(276)) / 4 + -parseInt(t4(279)) / 5 + -parseInt(t4(269)) / 6 * (-parseInt(t4(270)) / 7) + -parseInt(t4(301)) / 8 + parseInt(t4(305)) / 9) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Ve);
    class qe {
      constructor(e4) {
        const t4 = Ue;
        this[t4(285)] = /* @__PURE__ */ new Map(), this[t4(303)] = w[t4(280)], this._expTime = w[t4(304)], this[t4(281)] = "", this[t4(300)] = e4, setInterval(() => {
          this[t4(286)]();
        }, 1e3);
      }
      [Me(298)](e4) {
        const t4 = Me, i3 = e4[t4(294)];
        i3 && (this[t4(287)] = i3[t4(289)] || w[t4(304)], this[t4(303)] = Math.min(i3.cachedSegmentsCount || w[t4(280)], w[t4(296)]));
      }
      getMaxSize() {
        return this._maxSize;
      }
      [Me(278)](e4) {
        return this[Me(285)].get(e4);
      }
      hasSegment(e4) {
        const t4 = Me;
        return this[t4(285)][t4(293)](e4);
      }
      [Me(273)](e4) {
        const t4 = Me;
        return !this.hasSegment(e4[t4(283)]) && typeof e4[t4(275)] !== t4(271) && (this[t4(281)] = e4[t4(283)], this[t4(285)][t4(292)](e4[t4(283)], e4), this[t4(263)](), true);
      }
      [Me(286)]() {
        const e4 = Me, t4 = Date.now() - this[e4(287)];
        this._localMem[e4(297)]((i3, s3) => {
          const n3 = e4;
          i3[n3(282)] < t4 && this[n3(285)].delete(s3);
        });
      }
      [Me(263)]() {
        const e4 = Me;
        let t4, i3;
        this._localMem.size - this[e4(303)] > 0 && (i3 = Date[e4(299)](), t4 = "", this[e4(285)][e4(297)]((s3, n3) => {
          const r3 = e4;
          s3.endTime < i3 && (t4 = n3, i3 = s3[r3(268)]);
        }), this[e4(285)][e4(264)](t4), this[e4(263)]());
      }
      [Me(265)]() {
        const e4 = Me, t4 = [];
        for (const [, i3] of this[e4(285)]) i3.readyForP2P ? t4.push(i3.p2pId) : n2.default[e4(267)](r2.BalancerTag, "P2P: Segment not ready yet for segment map");
        return t4;
      }
      destroy() {
        const e4 = Me;
        this[e4(285)][e4(274)]();
      }
      [Me(302)]() {
        const e4 = Me;
        return this[e4(285)][e4(284)];
      }
      [Me(266)]() {
        return this._lastSegmentId;
      }
      [Me(277)]() {
        const e4 = Me;
        var t4;
        return (null === (t4 = this[e4(285)][e4(288)](this[e4(281)])) || void 0 === t4 ? void 0 : t4[e4(272)]) || 0;
      }
    }
    var Fe = i2(8641), Xe = i2.n(Fe);
    function He() {
      var e4 = ["51333ROIlNl", "1694352ZRkAwa", "3087228NbyCyu", "10464167AIwYvY", "919107ggekiI", "726430UKmnys", "2711464oHlmcX", "152WmGczV", "10rGnbiI"];
      return (He = function() {
        return e4;
      })();
    }
    function Ge(e4, t4) {
      return e4 -= 452, He()[e4];
    }
    !(function(e4) {
      for (var t4 = Ge, i3 = e4(); ; ) try {
        if (759231 == -parseInt(t4(455)) / 1 + -parseInt(t4(460)) / 2 + parseInt(t4(459)) / 3 + -parseInt(t4(456)) / 4 * (-parseInt(t4(458)) / 5) + parseInt(t4(452)) / 6 + -parseInt(t4(453)) / 7 + parseInt(t4(457)) / 8 * (parseInt(t4(454)) / 9)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(He);
    class je {
      constructor() {
        this.uri = "", this.pos = 0;
      }
    }
    const We = ze;
    function Ye() {
      const e4 = ["62526MfJkSz", "targetDuration", "10xYYrjI", "10069362Rxzwdd", "getSegments", "20138dDKJas", "pos", "59sONkZU", "addSegment", "bandwidth", "uri", "6135maQLXc", "2179128nYepIi", "getSegment", "7BijYqk", "segments", "2495628DLEuXv", "isMaxRendition", "set", "isAudio", "8799901NwABUT", "2332aDCIkJ"];
      return (Ye = function() {
        return e4;
      })();
    }
    function ze(e4, t4) {
      return e4 -= 461, Ye()[e4];
    }
    !(function(e4) {
      const t4 = ze, i3 = e4();
      for (; ; ) try {
        if (973763 == -parseInt(t4(473)) / 1 * (parseInt(t4(471)) / 2) + -parseInt(t4(466)) / 3 + parseInt(t4(465)) / 4 * (parseInt(t4(477)) / 5) + -parseInt(t4(469)) / 6 * (-parseInt(t4(480)) / 7) + parseInt(t4(478)) / 8 + -parseInt(t4(482)) / 9 + parseInt(t4(468)) / 10 * (-parseInt(t4(464)) / 11)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Ye);
    class Ke {
      constructor() {
        const e4 = ze;
        this[e4(476)] = "", this[e4(475)] = 0, this[e4(463)] = false, this.bandwidthPosition = -1, this[e4(467)] = 0, this[e4(481)] = /* @__PURE__ */ new Map(), this[e4(461)] = false;
      }
      [We(474)](e4, t4, i3) {
        const s3 = We;
        let n3 = new je();
        n3[s3(476)] = t4, n3[s3(472)] = i3, this[s3(481)][s3(462)](e4, n3);
      }
      [We(479)](e4) {
        return this[We(481)].get(e4);
      }
      getSegmentsSize() {
        return this[We(481)].size;
      }
      [We(470)]() {
        return this[We(481)];
      }
    }
    function Je(e4, t4) {
      return e4 -= 191, Qe()[e4];
    }
    function Qe() {
      const e4 = ["4adYZus", "11dAWLEd", "audio", "2033170OsXvSz", "length", "705qUOjMD", "uri", "forEach", "[HlsParser] First occurrence of parsing error for ", "MAX_LOGGED_ERRORS", "isAudio", "targetDuration", "loggedErrors", "variants", "includes", "shift", "1485iofPhK", "2392BhmoXU", "595035sedTbj", "error", "setOptions", "864216fMlFUb", "message", "6498uDMUqE", "isMasterPlaylist", "bandwidth", "467340pMisqr", "UnknownError", "parse", "18476eENZhj", "addRendition"];
      return (Qe = function() {
        return e4;
      })();
    }
    const Ze = Je;
    !(function(e4) {
      const t4 = Je, i3 = e4();
      for (; ; ) try {
        if (149229 == parseInt(t4(194)) / 1 * (-parseInt(t4(196)) / 2) + parseInt(t4(217)) / 3 + -parseInt(t4(191)) / 4 + parseInt(t4(201)) / 5 * (-parseInt(t4(219)) / 6) + -parseInt(t4(214)) / 7 + -parseInt(t4(213)) / 8 * (-parseInt(t4(212)) / 9) + -parseInt(t4(199)) / 10 * (-parseInt(t4(197)) / 11)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Qe), Xe()[Ze(216)]({ silent: true });
    class $e {
      static parse(e4, t4, i3) {
        const s3 = Ze;
        var n3;
        try {
          const n4 = Xe()[s3(193)](t4);
          if (n4[s3(220)]) null != n4[s3(209)] && n4[s3(209)][s3(203)](function(e5) {
            const t5 = s3, n5 = new Ke();
            n5[t5(221)] = e5.bandwidth, n5[t5(202)] = e5[t5(202)], i3[t5(195)](e5[t5(202)], n5), null != e5[t5(198)] && e5[t5(198)][t5(203)](function(e6) {
              const s4 = t5, n6 = new Ke();
              n6[s4(202)] = e6.uri, n6[s4(206)] = true, i3[s4(195)](e6.uri, n6);
            });
          });
          else {
            let t5 = false;
            i3.getRenditions()[s3(203)]((r3, a3) => {
              const o2 = s3;
              e4.endsWith(a3) && (null != n4.segments && n4.segments[o2(203)](function(e5) {
                const t6 = o2;
                i3.addSegment(a3, e5[t6(202)], e5.uri);
              }), null != n4[o2(207)] && (r3[o2(207)] = n4[o2(207)]), t5 = true);
            });
          }
          return n4;
        } catch (r3) {
          const e5 = (null === (n3 = null == r3 ? void 0 : r3.constructor) || void 0 === n3 ? void 0 : n3.name) || s3(192);
          return !this.loggedErrors[s3(210)](e5) && (this.loggedErrors[s3(200)] >= this[s3(205)] && this[s3(208)][s3(211)](), this[s3(208)].push(e5)), { isMasterPlaylist: false, variants: void 0, segments: void 0, targetDuration: void 0 };
        }
      }
    }
    $e[Ze(208)] = [], $e.MAX_LOGGED_ERRORS = 20;
    var et = i2(9731), tt = i2.n(et), it = i2(2553), st = i2.n(it);
    const nt = function(e4, t4) {
      if (/^[a-z]+:/i.test(t4)) return t4;
      /^data:/.test(e4) && (e4 = st().location && st().location.href || "");
      var i3 = "function" == typeof st().URL, s3 = /^\/\//.test(e4), n3 = !st().location && !/\/\//i.test(e4);
      if (i3 ? e4 = new (st()).URL(e4, st().location || "http://example.com") : /\/\//i.test(e4) || (e4 = tt().buildAbsoluteURL(st().location && st().location.href || "", e4)), i3) {
        var r3 = new URL(t4, e4);
        return n3 ? r3.href.slice(18) : s3 ? r3.href.slice(r3.protocol.length) : r3.href;
      }
      return tt().buildAbsoluteURL(e4, t4);
    };
    var rt = i2(1048).hp, at = i2(7937);
    const ot = (e4) => !!e4 && "object" == typeof e4, ct = (...e4) => e4.reduce((e5, t4) => ("object" != typeof t4 || Object.keys(t4).forEach((i3) => {
      Array.isArray(e5[i3]) && Array.isArray(t4[i3]) ? e5[i3] = e5[i3].concat(t4[i3]) : ot(e5[i3]) && ot(t4[i3]) ? e5[i3] = ct(e5[i3], t4[i3]) : e5[i3] = t4[i3];
    }), e5), {}), lt = (e4) => Object.keys(e4).map((t4) => e4[t4]), dt = (e4) => e4.reduce((e5, t4) => e5.concat(t4), []), ut = (e4) => {
      if (!e4.length) return [];
      const t4 = [];
      for (let i3 = 0; i3 < e4.length; i3++) t4.push(e4[i3]);
      return t4;
    }, ht = ({ baseUrl: e4 = "", source: t4 = "", range: i3 = "", indexRange: s3 = "" }) => {
      const n3 = { uri: t4, resolvedUri: nt(e4 || "", t4) };
      if (i3 || s3) {
        const e5 = (i3 || s3).split("-");
        let t5, r3 = st().BigInt ? st().BigInt(e5[0]) : parseInt(e5[0], 10), a3 = st().BigInt ? st().BigInt(e5[1]) : parseInt(e5[1], 10);
        r3 < Number.MAX_SAFE_INTEGER && "bigint" == typeof r3 && (r3 = Number(r3)), a3 < Number.MAX_SAFE_INTEGER && "bigint" == typeof a3 && (a3 = Number(a3)), t5 = "bigint" == typeof a3 || "bigint" == typeof r3 ? st().BigInt(a3) - st().BigInt(r3) + st().BigInt(1) : a3 - r3 + 1, "bigint" == typeof t5 && t5 < Number.MAX_SAFE_INTEGER && (t5 = Number(t5)), n3.byterange = { length: t5, offset: r3 };
      }
      return n3;
    }, pt = (e4) => (e4 && "number" != typeof e4 && (e4 = parseInt(e4, 10)), isNaN(e4) ? null : e4), gt = { static(e4) {
      const { duration: t4, timescale: i3 = 1, sourceDuration: s3, periodDuration: n3 } = e4, r3 = pt(e4.endNumber), a3 = t4 / i3;
      return "number" == typeof r3 ? { start: 0, end: r3 } : "number" == typeof n3 ? { start: 0, end: n3 / a3 } : { start: 0, end: s3 / a3 };
    }, dynamic(e4) {
      const { NOW: t4, clientOffset: i3, availabilityStartTime: s3, timescale: n3 = 1, duration: r3, periodStart: a3 = 0, minimumUpdatePeriod: o2 = 0, timeShiftBufferDepth: c2 = 1 / 0 } = e4, l2 = pt(e4.endNumber), d2 = (t4 + i3) / 1e3, u2 = s3 + a3, h2 = d2 + o2 - u2, p2 = Math.ceil(h2 * n3 / r3), g2 = Math.floor((d2 - u2 - c2) * n3 / r3), f2 = Math.floor((d2 - u2) * n3 / r3);
      return { start: Math.max(0, g2), end: "number" == typeof l2 ? l2 : Math.min(p2, f2) };
    } }, ft = (e4) => {
      const { type: t4, duration: i3, timescale: s3 = 1, periodDuration: n3, sourceDuration: r3 } = e4, { start: a3, end: o2 } = gt[t4](e4), c2 = ((e5, t5) => {
        const i4 = [];
        for (let s4 = e5; s4 < t5; s4++) i4.push(s4);
        return i4;
      })(a3, o2).map(/* @__PURE__ */ ((e5) => (t5) => {
        const { duration: i4, timescale: s4 = 1, periodStart: n4, startNumber: r4 = 1 } = e5;
        return { number: r4 + t5, duration: i4 / s4, timeline: n4, time: t5 * i4 };
      })(e4));
      if ("static" === t4) {
        const e5 = c2.length - 1, t5 = "number" == typeof n3 ? n3 : r3;
        c2[e5].duration = t5 - i3 / s3 * e5;
      }
      return c2;
    }, mt = (e4) => {
      const { baseUrl: t4, initialization: i3 = {}, sourceDuration: s3, indexRange: n3 = "", periodStart: r3, presentationTime: a3, number: o2 = 0, duration: c2 } = e4;
      if (!t4) throw new Error("NO_BASE_URL");
      const l2 = ht({ baseUrl: t4, source: i3.sourceURL, range: i3.range }), d2 = ht({ baseUrl: t4, source: t4, indexRange: n3 });
      if (d2.map = l2, c2) {
        const t5 = ft(e4);
        t5.length && (d2.duration = t5[0].duration, d2.timeline = t5[0].timeline);
      } else s3 && (d2.duration = s3, d2.timeline = r3);
      return d2.presentationTime = a3 || r3, d2.number = o2, [d2];
    }, vt = (e4, t4, i3) => {
      const s3 = e4.sidx.map ? e4.sidx.map : null, n3 = e4.sidx.duration, r3 = e4.timeline || 0, a3 = e4.sidx.byterange, o2 = a3.offset + a3.length, c2 = t4.timescale, l2 = t4.references.filter((e5) => 1 !== e5.referenceType), d2 = [], u2 = e4.endList ? "static" : "dynamic", h2 = e4.sidx.timeline;
      let p2, g2 = h2, f2 = e4.mediaSequence || 0;
      p2 = "bigint" == typeof t4.firstOffset ? st().BigInt(o2) + t4.firstOffset : o2 + t4.firstOffset;
      for (let m2 = 0; m2 < l2.length; m2++) {
        const e5 = t4.references[m2], a4 = e5.referencedSize, o3 = e5.subsegmentDuration;
        let l3;
        l3 = "bigint" == typeof p2 ? p2 + st().BigInt(a4) - st().BigInt(1) : p2 + a4 - 1;
        const v2 = mt({ baseUrl: i3, timescale: c2, timeline: r3, periodStart: h2, presentationTime: g2, number: f2, duration: o3, sourceDuration: n3, indexRange: "".concat(p2, "-").concat(l3), type: u2 })[0];
        s3 && (v2.map = s3), d2.push(v2), p2 += "bigint" == typeof p2 ? st().BigInt(a4) : a4, g2 += o3 / c2, f2++;
      }
      return e4.segments = d2, e4;
    }, yt = ["AUDIO", "SUBTITLES"], Tt = 1 / 60, St = (e4) => {
      return (t4 = e4, i3 = ({ timeline: e5 }) => e5, lt(t4.reduce((e5, t5) => (t5.forEach((t6) => {
        e5[i3(t6)] = t6;
      }), e5), {}))).sort((e5, t5) => e5.timeline > t5.timeline ? 1 : -1);
      var t4, i3;
    }, Et = (e4) => {
      let t4 = [];
      var i3, s3;
      return i3 = e4, s3 = (e5, i4, s4, n3) => {
        t4 = t4.concat(e5.playlists || []);
      }, yt.forEach(function(e5) {
        for (var t5 in i3.mediaGroups[e5]) for (var n3 in i3.mediaGroups[e5][t5]) {
          var r3 = i3.mediaGroups[e5][t5][n3];
          s3(r3);
        }
      }), t4;
    }, bt = ({ playlist: e4, mediaSequence: t4 }) => {
      e4.mediaSequence = t4, e4.segments.forEach((t5, i3) => {
        t5.number = e4.mediaSequence + i3;
      });
    }, At = (e4) => e4 && e4.uri + "-" + ((e5) => {
      let t4;
      return t4 = "bigint" == typeof e5.offset || "bigint" == typeof e5.length ? st().BigInt(e5.offset) + st().BigInt(e5.length) - st().BigInt(1) : e5.offset + e5.length - 1, "".concat(e5.offset, "-").concat(t4);
    })(e4.byterange), wt = (e4) => {
      const t4 = e4.reduce(function(e5, t5) {
        return e5[t5.attributes.baseUrl] || (e5[t5.attributes.baseUrl] = []), e5[t5.attributes.baseUrl].push(t5), e5;
      }, {});
      let i3 = [];
      return Object.values(t4).forEach((e5) => {
        const t5 = lt(e5.reduce((e6, t6) => {
          const i4 = t6.attributes.id + (t6.attributes.lang || "");
          return e6[i4] ? (t6.segments && (t6.segments[0] && (t6.segments[0].discontinuity = true), e6[i4].segments.push(...t6.segments)), t6.attributes.contentProtection && (e6[i4].attributes.contentProtection = t6.attributes.contentProtection)) : (e6[i4] = t6, e6[i4].attributes.timelineStarts = []), e6[i4].attributes.timelineStarts.push({ start: t6.attributes.periodStart, timeline: t6.attributes.periodStart }), e6;
        }, {}));
        i3 = i3.concat(t5);
      }), i3.map((e5) => (e5.discontinuityStarts = (e5.segments || []).reduce((e6, t5, i4) => (t5.discontinuity && e6.push(i4), e6), []), e5));
    }, _t = (e4, t4) => {
      const i3 = At(e4.sidx), s3 = i3 && t4[i3] && t4[i3].sidx;
      return s3 && vt(e4, s3, e4.sidx.resolvedUri), e4;
    }, It = (e4, t4 = {}) => {
      if (!Object.keys(t4).length) return e4;
      for (const i3 in e4) e4[i3] = _t(e4[i3], t4);
      return e4;
    }, Pt = ({ attributes: e4, segments: t4, sidx: i3, discontinuityStarts: s3 }) => {
      const n3 = { attributes: { NAME: e4.id, AUDIO: "audio", SUBTITLES: "subs", RESOLUTION: { width: e4.width, height: e4.height }, CODECS: e4.codecs, BANDWIDTH: e4.bandwidth, "PROGRAM-ID": 1 }, uri: "", endList: "static" === e4.type, timeline: e4.periodStart, resolvedUri: e4.baseUrl || "", targetDuration: e4.duration, discontinuityStarts: s3, timelineStarts: e4.timelineStarts, segments: t4 };
      return e4.frameRate && (n3.attributes["FRAME-RATE"] = e4.frameRate), e4.contentProtection && (n3.contentProtection = e4.contentProtection), e4.serviceLocation && (n3.attributes.serviceLocation = e4.serviceLocation), i3 && (n3.sidx = i3), n3;
    }, Rt = ({ attributes: e4 }) => "video/mp4" === e4.mimeType || "video/webm" === e4.mimeType || "video" === e4.contentType, Dt = ({ attributes: e4 }) => "audio/mp4" === e4.mimeType || "audio/webm" === e4.mimeType || "audio" === e4.contentType, Nt = ({ attributes: e4 }) => "text/vtt" === e4.mimeType || "text" === e4.contentType, Lt = (e4) => e4 ? Object.keys(e4).reduce((t4, i3) => {
      const s3 = e4[i3];
      return t4.concat(s3.playlists);
    }, []) : [], Ct = ({ dashPlaylists: e4, locations: t4, contentSteering: i3, sidxMapping: s3 = {}, previousManifest: n3, eventStream: r3 }) => {
      if (!e4.length) return {};
      const { sourceDuration: a3, type: o2, suggestedPresentationDelay: c2, minimumUpdatePeriod: l2 } = e4[0].attributes, d2 = wt(e4.filter(Rt)).map(Pt), u2 = wt(e4.filter(Dt)), h2 = wt(e4.filter(Nt)), p2 = e4.map((e5) => e5.attributes.captionServices).filter(Boolean), g2 = { allowCache: true, discontinuityStarts: [], segments: [], endList: true, mediaGroups: { AUDIO: {}, VIDEO: {}, "CLOSED-CAPTIONS": {}, SUBTITLES: {} }, uri: "", duration: a3, playlists: It(d2, s3) };
      l2 >= 0 && (g2.minimumUpdatePeriod = 1e3 * l2), t4 && (g2.locations = t4), i3 && (g2.contentSteering = i3), "dynamic" === o2 && (g2.suggestedPresentationDelay = c2), r3 && r3.length > 0 && (g2.eventStream = r3);
      const f2 = 0 === g2.playlists.length, m2 = u2.length ? ((e5, t5 = {}, i4 = false) => {
        let s4;
        const n4 = e5.reduce((e6, n5) => {
          const r4 = n5.attributes.role && n5.attributes.role.value || "", a4 = n5.attributes.lang || "";
          let o3 = n5.attributes.label || "main";
          if (a4 && !n5.attributes.label) {
            const e7 = r4 ? " (".concat(r4, ")") : "";
            o3 = "".concat(n5.attributes.lang).concat(e7);
          }
          e6[o3] || (e6[o3] = { language: a4, autoselect: true, default: "main" === r4, playlists: [], uri: "" });
          const c3 = _t((({ attributes: e7, segments: t6, sidx: i5, mediaSequence: s5, discontinuitySequence: n6, discontinuityStarts: r5 }, a5) => {
            const o4 = { attributes: { NAME: e7.id, BANDWIDTH: e7.bandwidth, CODECS: e7.codecs, "PROGRAM-ID": 1 }, uri: "", endList: "static" === e7.type, timeline: e7.periodStart, resolvedUri: e7.baseUrl || "", targetDuration: e7.duration, discontinuitySequence: n6, discontinuityStarts: r5, timelineStarts: e7.timelineStarts, mediaSequence: s5, segments: t6 };
            return e7.contentProtection && (o4.contentProtection = e7.contentProtection), e7.serviceLocation && (o4.attributes.serviceLocation = e7.serviceLocation), i5 && (o4.sidx = i5), a5 && (o4.attributes.AUDIO = "audio", o4.attributes.SUBTITLES = "subs"), o4;
          })(n5, i4), t5);
          return e6[o3].playlists.push(c3), void 0 === s4 && "main" === r4 && (s4 = n5, s4.default = true), e6;
        }, {});
        return s4 || (n4[Object.keys(n4)[0]].default = true), n4;
      })(u2, s3, f2) : null, v2 = h2.length ? ((e5, t5 = {}) => e5.reduce((e6, i4) => {
        const s4 = i4.attributes.label || i4.attributes.lang || "text", n4 = i4.attributes.lang || "und";
        return e6[s4] || (e6[s4] = { language: n4, default: false, autoselect: false, playlists: [], uri: "" }), e6[s4].playlists.push(_t((({ attributes: e7, segments: t6, mediaSequence: i5, discontinuityStarts: s5, discontinuitySequence: n5 }) => {
          void 0 === t6 && (t6 = [{ uri: e7.baseUrl, timeline: e7.periodStart, resolvedUri: e7.baseUrl || "", duration: e7.sourceDuration, number: 0 }], e7.duration = e7.sourceDuration);
          const r4 = { NAME: e7.id, BANDWIDTH: e7.bandwidth, "PROGRAM-ID": 1 };
          e7.codecs && (r4.CODECS = e7.codecs);
          const a4 = { attributes: r4, uri: "", endList: "static" === e7.type, timeline: e7.periodStart, resolvedUri: e7.baseUrl || "", targetDuration: e7.duration, timelineStarts: e7.timelineStarts, discontinuityStarts: s5, discontinuitySequence: n5, mediaSequence: i5, segments: t6 };
          return e7.serviceLocation && (a4.attributes.serviceLocation = e7.serviceLocation), a4;
        })(i4), t5)), e6;
      }, {}))(h2, s3) : null, y2 = d2.concat(Lt(m2), Lt(v2)), T2 = y2.map(({ timelineStarts: e5 }) => e5);
      var S2, E2;
      return g2.timelineStarts = St(T2), S2 = y2, E2 = g2.timelineStarts, S2.forEach((e5) => {
        e5.mediaSequence = 0, e5.discontinuitySequence = E2.findIndex(function({ timeline: t5 }) {
          return t5 === e5.timeline;
        }), e5.segments && e5.segments.forEach((e6, t5) => {
          e6.number = t5;
        });
      }), m2 && (g2.mediaGroups.AUDIO.audio = m2), v2 && (g2.mediaGroups.SUBTITLES.subs = v2), p2.length && (g2.mediaGroups["CLOSED-CAPTIONS"].cc = p2.reduce((e5, t5) => t5 ? (t5.forEach((t6) => {
        const { channel: i4, language: s4 } = t6;
        e5[s4] = { autoselect: false, default: false, instreamId: i4, language: s4 }, t6.hasOwnProperty("aspectRatio") && (e5[s4].aspectRatio = t6.aspectRatio), t6.hasOwnProperty("easyReader") && (e5[s4].easyReader = t6.easyReader), t6.hasOwnProperty("3D") && (e5[s4]["3D"] = t6["3D"]);
      }), e5) : e5, {})), n3 ? (({ oldManifest: e5, newManifest: t5 }) => {
        const i4 = e5.playlists.concat(Et(e5)), s4 = t5.playlists.concat(Et(t5));
        return t5.timelineStarts = St([e5.timelineStarts, t5.timelineStarts]), (({ oldPlaylists: e6, newPlaylists: t6, timelineStarts: i5 }) => {
          t6.forEach((t7) => {
            t7.discontinuitySequence = i5.findIndex(function({ timeline: e7 }) {
              return e7 === t7.timeline;
            });
            const s5 = ((e7, t8) => {
              for (let i6 = 0; i6 < e7.length; i6++) if (e7[i6].attributes.NAME === t8) return e7[i6];
              return null;
            })(e6, t7.attributes.NAME);
            if (!s5) return;
            if (t7.sidx) return;
            const n4 = t7.segments[0], r4 = s5.segments.findIndex(function(e7) {
              return Math.abs(e7.presentationTime - n4.presentationTime) < Tt;
            });
            if (-1 === r4) return bt({ playlist: t7, mediaSequence: s5.mediaSequence + s5.segments.length }), t7.segments[0].discontinuity = true, t7.discontinuityStarts.unshift(0), void ((!s5.segments.length && t7.timeline > s5.timeline || s5.segments.length && t7.timeline > s5.segments[s5.segments.length - 1].timeline) && t7.discontinuitySequence--);
            s5.segments[r4].discontinuity && !n4.discontinuity && (n4.discontinuity = true, t7.discontinuityStarts.unshift(0), t7.discontinuitySequence--), bt({ playlist: t7, mediaSequence: s5.segments[r4].number });
          });
        })({ oldPlaylists: i4, newPlaylists: s4, timelineStarts: t5.timelineStarts }), t5;
      })({ oldManifest: n3, newManifest: g2 }) : g2;
    }, Ot = (e4, t4, i3) => {
      const { NOW: s3, clientOffset: n3, availabilityStartTime: r3, timescale: a3 = 1, periodStart: o2 = 0, minimumUpdatePeriod: c2 = 0 } = e4, l2 = (s3 + n3) / 1e3 + c2 - (r3 + o2);
      return Math.ceil((l2 * a3 - t4) / i3);
    }, Bt = (e4, t4) => {
      const { type: i3, minimumUpdatePeriod: s3 = 0, media: n3 = "", sourceDuration: r3, timescale: a3 = 1, startNumber: o2 = 1, periodStart: c2 } = e4, l2 = [];
      let d2 = -1;
      for (let u2 = 0; u2 < t4.length; u2++) {
        const h2 = t4[u2], p2 = h2.d, g2 = h2.r || 0, f2 = h2.t || 0;
        let m2;
        if (d2 < 0 && (d2 = f2), f2 && f2 > d2 && (d2 = f2), g2 < 0) {
          const o3 = u2 + 1;
          m2 = o3 === t4.length ? "dynamic" === i3 && s3 > 0 && n3.indexOf("$Number$") > 0 ? Ot(e4, d2, p2) : (r3 * a3 - d2) / p2 : (t4[o3].t - d2) / p2;
        } else m2 = g2 + 1;
        const v2 = o2 + l2.length + m2;
        let y2 = o2 + l2.length;
        for (; y2 < v2; ) l2.push({ number: y2, duration: p2 / a3, time: d2, timeline: c2 }), d2 += p2, y2++;
      }
      return l2;
    }, kt = /\$([A-z]*)(?:(%0)([0-9]+)d)?\$/g, xt = (e4, t4) => e4.replace(kt, /* @__PURE__ */ ((e5) => (t5, i3, s3, n3) => {
      if ("$$" === t5) return "$";
      if (void 0 === e5[i3]) return t5;
      const r3 = "" + e5[i3];
      return "RepresentationID" === i3 ? r3 : (n3 = s3 ? parseInt(n3, 10) : 1, r3.length >= n3 ? r3 : "".concat(new Array(n3 - r3.length + 1).join("0")).concat(r3));
    })(t4)), Mt = (e4, t4) => {
      const i3 = { RepresentationID: e4.id, Bandwidth: e4.bandwidth || 0 }, { initialization: s3 = { sourceURL: "", range: "" } } = e4, n3 = ht({ baseUrl: e4.baseUrl, source: xt(s3.sourceURL, i3), range: s3.range });
      var r3, a3;
      return (a3 = t4, (r3 = e4).duration || a3 ? r3.duration ? ft(r3) : Bt(r3, a3) : [{ number: r3.startNumber || 1, duration: r3.sourceDuration, time: 0, timeline: r3.periodStart }]).map((t5) => {
        i3.Number = t5.number, i3.Time = t5.time;
        const s4 = xt(e4.media || "", i3), r4 = e4.timescale || 1, a4 = e4.presentationTimeOffset || 0, o2 = e4.periodStart + (t5.time - a4) / r4;
        return { uri: s4, timeline: t5.timeline, duration: t5.duration, resolvedUri: nt(e4.baseUrl || "", s4), map: n3, number: t5.number, presentationTime: o2 };
      });
    }, Ut = (e4, t4) => {
      const { duration: i3, segmentUrls: s3 = [], periodStart: n3 } = e4;
      if (!i3 && !t4 || i3 && t4) throw new Error("SEGMENT_TIME_UNSPECIFIED");
      const r3 = s3.map((t5) => ((e5, t6) => {
        const { baseUrl: i4, initialization: s4 = {} } = e5, n4 = ht({ baseUrl: i4, source: s4.sourceURL, range: s4.range }), r4 = ht({ baseUrl: i4, source: t6.media, range: t6.mediaRange });
        return r4.map = n4, r4;
      })(e4, t5));
      let a3;
      return i3 && (a3 = ft(e4)), t4 && (a3 = Bt(e4, t4)), a3.map((t5, i4) => {
        if (r3[i4]) {
          const s4 = r3[i4], a4 = e4.timescale || 1, o2 = e4.presentationTimeOffset || 0;
          return s4.timeline = t5.timeline, s4.duration = t5.duration, s4.number = t5.number, s4.presentationTime = n3 + (t5.time - o2) / a4, s4;
        }
      }).filter((e5) => e5);
    }, Vt = ({ attributes: e4, segmentInfo: t4 }) => {
      let i3, s3;
      t4.template ? (s3 = Mt, i3 = ct(e4, t4.template)) : t4.base ? (s3 = mt, i3 = ct(e4, t4.base)) : t4.list && (s3 = Ut, i3 = ct(e4, t4.list));
      const n3 = { attributes: e4 };
      if (!s3) return n3;
      const r3 = s3(i3, t4.segmentTimeline);
      if (i3.duration) {
        const { duration: e5, timescale: t5 = 1 } = i3;
        i3.duration = e5 / t5;
      } else r3.length ? i3.duration = r3.reduce((e5, t5) => Math.max(e5, Math.ceil(t5.duration)), 0) : i3.duration = 0;
      return n3.attributes = i3, n3.segments = r3, t4.base && i3.indexRange && (n3.sidx = r3[0], n3.segments = []), n3;
    }, qt = (e4) => e4.map(Vt), Ft = (e4, t4) => ut(e4.childNodes).filter(({ tagName: e5 }) => e5 === t4), Xt = (e4) => e4.textContent.trim(), Ht = (e4) => {
      const t4 = /P(?:(\d*)Y)?(?:(\d*)M)?(?:(\d*)D)?(?:T(?:(\d*)H)?(?:(\d*)M)?(?:([\d.]*)S)?)?/.exec(e4);
      if (!t4) return 0;
      const [i3, s3, n3, r3, a3, o2] = t4.slice(1);
      return 31536e3 * parseFloat(i3 || 0) + 2592e3 * parseFloat(s3 || 0) + 86400 * parseFloat(n3 || 0) + 3600 * parseFloat(r3 || 0) + 60 * parseFloat(a3 || 0) + parseFloat(o2 || 0);
    }, Gt = { mediaPresentationDuration: (e4) => Ht(e4), availabilityStartTime(e4) {
      return /^\d+-\d+-\d+T\d+:\d+:\d+(\.\d+)?$/.test(t4 = e4) && (t4 += "Z"), Date.parse(t4) / 1e3;
      var t4;
    }, minimumUpdatePeriod: (e4) => Ht(e4), suggestedPresentationDelay: (e4) => Ht(e4), type: (e4) => e4, timeShiftBufferDepth: (e4) => Ht(e4), start: (e4) => Ht(e4), width: (e4) => parseInt(e4, 10), height: (e4) => parseInt(e4, 10), bandwidth: (e4) => parseInt(e4, 10), frameRate: (e4) => parseFloat(e4.split("/").reduce((e5, t4) => e5 / t4)), startNumber: (e4) => parseInt(e4, 10), timescale: (e4) => parseInt(e4, 10), presentationTimeOffset: (e4) => parseInt(e4, 10), duration(e4) {
      const t4 = parseInt(e4, 10);
      return isNaN(t4) ? Ht(e4) : t4;
    }, d: (e4) => parseInt(e4, 10), t: (e4) => parseInt(e4, 10), r: (e4) => parseInt(e4, 10), presentationTime: (e4) => parseInt(e4, 10), DEFAULT: (e4) => e4 }, jt = (e4) => e4 && e4.attributes ? ut(e4.attributes).reduce((e5, t4) => {
      const i3 = Gt[t4.name] || Gt.DEFAULT;
      return e5[t4.name] = i3(t4.value), e5;
    }, {}) : {}, Wt = { "urn:uuid:1077efec-c0b2-4d02-ace3-3c1e52e2fb4b": "org.w3.clearkey", "urn:uuid:edef8ba9-79d6-4ace-a3c8-27dcd51d21ed": "com.widevine.alpha", "urn:uuid:9a04f079-9840-4286-ab92-e65be0885f95": "com.microsoft.playready", "urn:uuid:f239e769-efa3-4850-9c16-a903c6932efb": "com.adobe.primetime", "urn:mpeg:dash:mp4protection:2011": "mp4protection" }, Yt = (e4, t4) => t4.length ? dt(e4.map(function(e5) {
      return t4.map(function(t5) {
        const i3 = Xt(t5), s3 = nt(e5.baseUrl, i3), n3 = ct(jt(t5), { baseUrl: s3 });
        return s3 !== i3 && !n3.serviceLocation && e5.serviceLocation && (n3.serviceLocation = e5.serviceLocation), n3;
      });
    })) : e4, zt = (e4) => {
      const t4 = Ft(e4, "SegmentTemplate")[0], i3 = Ft(e4, "SegmentList")[0], s3 = i3 && Ft(i3, "SegmentURL").map((e5) => ct({ tag: "SegmentURL" }, jt(e5))), n3 = Ft(e4, "SegmentBase")[0], r3 = i3 || t4, a3 = r3 && Ft(r3, "SegmentTimeline")[0], o2 = i3 || n3 || t4, c2 = o2 && Ft(o2, "Initialization")[0], l2 = t4 && jt(t4);
      l2 && c2 ? l2.initialization = c2 && jt(c2) : l2 && l2.initialization && (l2.initialization = { sourceURL: l2.initialization });
      const d2 = { template: l2, segmentTimeline: a3 && Ft(a3, "S").map((e5) => jt(e5)), list: i3 && ct(jt(i3), { segmentUrls: s3, initialization: jt(c2) }), base: n3 && ct(jt(n3), { initialization: jt(c2) }) };
      return Object.keys(d2).forEach((e5) => {
        d2[e5] || delete d2[e5];
      }), d2;
    }, Kt = (e4) => dt(Ft(e4.node, "EventStream").map((t4) => {
      const i3 = jt(t4), s3 = i3.schemeIdUri;
      return Ft(t4, "Event").map((t5) => {
        const n3 = jt(t5), r3 = n3.presentationTime || 0, a3 = i3.timescale || 1, o2 = n3.duration || 0, c2 = r3 / a3 + e4.attributes.start;
        return { schemeIdUri: s3, value: i3.value, id: n3.id, start: c2, end: c2 + o2 / a3, messageData: Xt(t5) || n3.messageData, contentEncoding: i3.contentEncoding, presentationTimeOffset: i3.presentationTimeOffset || 0 };
      });
    })), Jt = (e4, t4) => (i3, s3) => {
      const n3 = Yt(t4, Ft(i3.node, "BaseURL")), r3 = ct(e4, { periodStart: i3.attributes.start });
      "number" == typeof i3.attributes.duration && (r3.periodDuration = i3.attributes.duration);
      const a3 = Ft(i3.node, "AdaptationSet"), o2 = zt(i3.node);
      return dt(a3.map(/* @__PURE__ */ ((e5, t5, i4) => (s4) => {
        const n4 = jt(s4), r4 = Yt(t5, Ft(s4, "BaseURL")), a4 = Ft(s4, "Role")[0], o3 = { role: jt(a4) };
        let c2 = ct(e5, n4, o3);
        const l2 = Ft(s4, "Accessibility")[0], d2 = "urn:scte:dash:cc:cea-608:2015" === (u2 = jt(l2)).schemeIdUri ? ("string" != typeof u2.value ? [] : u2.value.split(";")).map((e6) => {
          let t6, i5;
          return i5 = e6, /^CC\d=/.test(e6) ? [t6, i5] = e6.split("=") : /^CC\d$/.test(e6) && (t6 = e6), { channel: t6, language: i5 };
        }) : "urn:scte:dash:cc:cea-708:2015" === u2.schemeIdUri ? ("string" != typeof u2.value ? [] : u2.value.split(";")).map((e6) => {
          const t6 = { channel: void 0, language: void 0, aspectRatio: 1, easyReader: 0, "3D": 0 };
          if (/=/.test(e6)) {
            const [i5, s5 = ""] = e6.split("=");
            t6.channel = i5, t6.language = e6, s5.split(",").forEach((e7) => {
              const [i6, s6] = e7.split(":");
              "lang" === i6 ? t6.language = s6 : "er" === i6 ? t6.easyReader = Number(s6) : "war" === i6 ? t6.aspectRatio = Number(s6) : "3D" === i6 && (t6["3D"] = Number(s6));
            });
          } else t6.language = e6;
          return t6.channel && (t6.channel = "SERVICE" + t6.channel), t6;
        }) : void 0;
        var u2;
        d2 && (c2 = ct(c2, { captionServices: d2 }));
        const h2 = Ft(s4, "Label")[0];
        if (h2 && h2.childNodes.length) {
          const e6 = h2.childNodes[0].nodeValue.trim();
          c2 = ct(c2, { label: e6 });
        }
        const p2 = Ft(s4, "ContentProtection").reduce((e6, t6) => {
          const i5 = jt(t6);
          i5.schemeIdUri && (i5.schemeIdUri = i5.schemeIdUri.toLowerCase());
          const s5 = Wt[i5.schemeIdUri];
          if (s5) {
            e6[s5] = { attributes: i5 };
            const n5 = Ft(t6, "cenc:pssh")[0];
            if (n5) {
              const t7 = Xt(n5);
              e6[s5].pssh = t7 && (function(e7) {
                for (var t8, i6 = (t8 = e7, st().atob ? st().atob(t8) : rt.from(t8, "base64").toString("binary")), s6 = new Uint8Array(i6.length), n6 = 0; n6 < i6.length; n6++) s6[n6] = i6.charCodeAt(n6);
                return s6;
              })(t7);
            }
          }
          return e6;
        }, {});
        Object.keys(p2).length && (c2 = ct(c2, { contentProtection: p2 }));
        const g2 = zt(s4), f2 = Ft(s4, "Representation"), m2 = ct(i4, g2);
        return dt(f2.map(/* @__PURE__ */ ((e6, t6, i5) => (s5) => {
          const n5 = Ft(s5, "BaseURL"), r5 = Yt(t6, n5), a5 = ct(e6, jt(s5)), o4 = zt(s5);
          return r5.map((e7) => ({ segmentInfo: ct(i5, o4), attributes: ct(a5, e7) }));
        })(c2, r4, m2)));
      })(r3, n3, o2)));
    }, Qt = (e4, t4) => {
      if (e4.length > 1 && t4({ type: "warn", message: "The MPD manifest should contain no more than one ContentSteering tag" }), !e4.length) return null;
      const i3 = ct({ serverURL: Xt(e4[0]) }, jt(e4[0]));
      return i3.queryBeforeStart = "true" === i3.queryBeforeStart, i3;
    }, Zt = (e4, t4 = {}) => {
      const { manifestUri: i3 = "", NOW: s3 = Date.now(), clientOffset: n3 = 0, eventHandler: r3 = function() {
      } } = t4, a3 = Ft(e4, "Period");
      if (!a3.length) throw new Error("INVALID_NUMBER_OF_PERIOD");
      const o2 = Ft(e4, "Location"), c2 = jt(e4), l2 = Yt([{ baseUrl: i3 }], Ft(e4, "BaseURL")), d2 = Ft(e4, "ContentSteering");
      c2.type = c2.type || "static", c2.sourceDuration = c2.mediaPresentationDuration || 0, c2.NOW = s3, c2.clientOffset = n3, o2.length && (c2.locations = o2.map(Xt));
      const u2 = [];
      return a3.forEach((e5, t5) => {
        const i4 = jt(e5), s4 = u2[t5 - 1];
        i4.start = (({ attributes: e6, priorPeriodAttributes: t6, mpdType: i5 }) => "number" == typeof e6.start ? e6.start : t6 && "number" == typeof t6.start && "number" == typeof t6.duration ? t6.start + t6.duration : t6 || "static" !== i5 ? null : 0)({ attributes: i4, priorPeriodAttributes: s4 ? s4.attributes : null, mpdType: c2.type }), u2.push({ node: e5, attributes: i4 });
      }), { locations: c2.locations, contentSteeringInfo: Qt(d2, r3), representationInfo: dt(u2.map(Jt(c2, l2))), eventStream: dt(u2.map(Kt)) };
    }, $t = (e4) => {
      if ("" === e4) throw new Error("DASH_EMPTY_MANIFEST");
      const t4 = new at.DOMParser();
      let i3, s3;
      try {
        i3 = t4.parseFromString(e4, "application/xml"), s3 = i3 && "MPD" === i3.documentElement.tagName ? i3.documentElement : null;
      } catch (n3) {
      }
      if (!s3 || s3 && s3.getElementsByTagName("parsererror").length > 0) throw new Error("DASH_INVALID_XML");
      return s3;
    }, ei = "1.3.1", ti = (e4, t4 = {}) => {
      const i3 = Zt($t(e4), t4), s3 = qt(i3.representationInfo);
      return Ct({ dashPlaylists: s3, locations: i3.locations, contentSteering: i3.contentSteeringInfo, sidxMapping: t4.sidxMapping, previousManifest: t4.previousManifest, eventStream: i3.eventStream });
    }, ii = (e4) => ((e5) => {
      const t4 = Ft(e5, "UTCTiming")[0];
      if (!t4) return null;
      const i3 = jt(t4);
      switch (i3.schemeIdUri) {
        case "urn:mpeg:dash:utc:http-head:2014":
        case "urn:mpeg:dash:utc:http-head:2012":
          i3.method = "HEAD";
          break;
        case "urn:mpeg:dash:utc:http-xsdate:2014":
        case "urn:mpeg:dash:utc:http-iso:2014":
        case "urn:mpeg:dash:utc:http-xsdate:2012":
        case "urn:mpeg:dash:utc:http-iso:2012":
          i3.method = "GET";
          break;
        case "urn:mpeg:dash:utc:direct:2014":
        case "urn:mpeg:dash:utc:direct:2012":
          i3.method = "DIRECT", i3.value = Date.parse(i3.value);
          break;
        default:
          throw new Error("UNSUPPORTED_UTC_TIMING_SCHEME");
      }
      return i3;
    })($t(e4));
    function si() {
      const e4 = ["debug", "../", "startsWith", "1593pbnhWj", "replace", "uri", "parse", "17836cuIABv", "339945YQPpDM", "10nbzMep", "playlists", "addRendition", "9006816oVsOGh", "4JVOuTJ", "13276659TwhsOm", "attributes", "4512535WZfjbG", "1686AicgkA", "2260836ucTdIX", "bandwidth", "670ADogRL", "resolvedUri", "segments"];
      return (si = function() {
        return e4;
      })();
    }
    const ni = ri;
    function ri(e4, t4) {
      return e4 -= 300, si()[e4];
    }
    !(function(e4) {
      const t4 = ri, i3 = e4();
      for (; ; ) try {
        if (792772 == -parseInt(t4(313)) / 1 * (-parseInt(t4(307)) / 2) + parseInt(t4(318)) / 3 + parseInt(t4(300)) / 4 * (-parseInt(t4(303)) / 5) + -parseInt(t4(304)) / 6 * (-parseInt(t4(317)) / 7) + -parseInt(t4(322)) / 8 + -parseInt(t4(305)) / 9 * (-parseInt(t4(319)) / 10) + parseInt(t4(301)) / 11) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(si);
    class ai {
      static [ni(316)](t4, i3, s3, a3) {
        const o2 = ni, c2 = i3;
        try {
          let i4 = e3[o2(316)](c2, { url: t4 })[o2(320)];
          for (var l2 of i4) {
            let e4 = new Ke();
            e4[o2(306)] = l2[o2(302)].BANDWIDTH, e4[o2(315)] = l2[o2(308)], e4.targetDuration = l2.targetDuration;
            let t5 = e4.uri;
            for (var d2 of ((!e4[o2(315)] || "" == e4[o2(315)]) && (t5 = l2[o2(302)]), s3[o2(321)](t5, e4), l2[o2(309)])) {
              let e5 = d2[o2(315)];
              for (; e5[o2(312)](o2(311)); ) e5 = e5[o2(314)](o2(311), "");
              s3.addSegment(t5, d2[o2(308)], e5);
            }
          }
        } catch ($i2) {
          n2.default[o2(310)](r2.BalancerTag, "Error parsing MPD manifest: ", $i2);
        }
      }
    }
    const oi = ci;
    function ci(e4, t4) {
      return e4 -= 178, li()[e4];
    }
    function li() {
      const e4 = ["length", "includes", "slice", "690510fPaKXI", "toJSON", "downloadTimeMs", "peer", "cdnName", "addParametersToUrl", "startTime", "timeout", "host", "94ucyLHv", "lastEstimatedTime", "total", "setContent", "data", "isMedia", "params", "parse", " renditions -> ", "getEntriesByType", "triedCdns", ".mpd", "arrayBuffer", "pathName", "duration", "forceHttp", "origRes", "p2pId", "getNewUrl", "endTime", "segmentDuration", "emit", "Util", "initialEstimatedTime", "progressDownloadedBytesLastUpdate", "compressedBytes", "targetDuration", "route", "endsWith", "1728188wgOfXh", "undefined", "announcedP2P", "170982dgIvxw", "verbose", "isManifest", "realBodySize", "23585kIOmqC", "function", "trunc", "High risk of buffer. ", "failed", "now", "finalUrl", "failedOriginalCount", "triedP2P", "activeP2PSendProcesses", " Total time -> ", "updateP2PId", "12795YClzUU", "Done ", "14367771wdmACX", "size", "ORIGINAL", "Fail", "headers", "isMasterPlaylist", "ifByteArrayToString", "cachedSize", "BYTLELENGHT ", "11352800PwzIOY", "getRenditions", ".m3u8", "getTime", "bandwidth", "_resource", "getPerfLoadTime", "useP2P", "1290ajiVdn", "onProgress", "debug", "Range", "cdnProvider", "pathname", "name", "Problem slicing the array", "byteLength", "hash", "createdAt", "instantBandwidth", "readyForP2P", "P2PManager", "download", "floor", "round", "timestamp", "url", "sliceByFirstSpecial", "loaded"];
      return (li = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = ci, i3 = e4();
      for (; ; ) try {
        if (870418 == parseInt(t4(228)) / 1 + parseInt(t4(237)) / 2 * (-parseInt(t4(185)) / 3) + -parseInt(t4(266)) / 4 + -parseInt(t4(273)) / 5 * (-parseInt(t4(204)) / 6) + -parseInt(t4(269)) / 7 + parseInt(t4(196)) / 8 + -parseInt(t4(187)) / 9) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(li);
    class di extends j {
      constructor(e4, t4, i3, s3 = {}, n3 = 3, r3 = false, a3 = false) {
        const o2 = ci;
        var c2;
        super(), this[o2(250)] = "", this[o2(241)] = new ArrayBuffer(1), this[o2(188)] = 0, this[o2(200)] = 0, this.startTime = 0, this[o2(256)] = 0, this[o2(230)] = 0, this[o2(277)] = false, this[o2(235)] = false, this.progressDownloadedBytes = 0, this[o2(261)] = 0, this[o2(215)] = 0, this[o2(251)] = 0, this[o2(260)] = 0, this[o2(238)] = 0, this[o2(271)] = false, this[o2(192)] = false, this[o2(242)] = false, this[o2(218)] = true, this[o2(272)] = 0, this[o2(216)] = true, this[o2(268)] = false, this[o2(182)] = 0, this.retryBecauseNewHeaders = 0, this[o2(252)] = false, this[o2(231)] = void 0, this[o2(214)] = Date[o2(178)](), this[o2(180)] = 0, this[o2(257)] = void 0, this[o2(221)] = void 0;
        const l2 = new URL(t4);
        this[o2(222)] = t4, this[o2(179)] = t4, this[o2(253)] = t4, this[o2(236)] = l2[o2(236)], this.route = l2.pathname, this[o2(243)] = l2.search, this.headers = s3, this.retries = n3, this[o2(203)] = r3, this[o2(181)] = false, this.cdnName = "", this[o2(208)] = "", this[o2(249)] = a3, this[o2(247)] = [], this[o2(201)] = i3, this.pathName = e4, this[o2(221)] = (/* @__PURE__ */ new Date())[o2(199)](), this.id = Math[o2(219)](100 * Math.random()) + "-" + Date[o2(178)]();
        const d2 = (null === (c2 = this[o2(191)]) || void 0 === c2 ? void 0 : c2[o2(207)]) || "";
        this[o2(254)] = window[o2(217)] ? window[o2(217)].Util.hash(this.pathName + d2) : "" + this[o2(250)] + d2;
      }
      [oi(184)]() {
        const e4 = oi;
        var t4;
        if (!window.P2PManager) return;
        const i3 = (null === (t4 = this[e4(191)]) || void 0 === t4 ? void 0 : t4[e4(207)]) || "";
        n2.default[e4(206)](r2.BalancerTag, "Update P2P ID " + this[e4(250)] + i3), this[e4(254)] = window[e4(217)][e4(259)][e4(213)](this[e4(250)] + i3);
      }
      [oi(255)](e4) {
        const t4 = oi;
        let i3 = false;
        this[t4(271)] ? (this[t4(271)] && this[t4(277)] || this[t4(271)] && e4) && (i3 = true) : i3 = true;
        let s3 = i3 ? this[t4(179)] : this[t4(222)];
        return this[t4(243)] && (s3 = s3[t4(226)]("?") ? s3 + "&" + this[t4(243)] : s3 + "?" + this[t4(243)]), s3;
      }
      [oi(233)](e4) {
        const t4 = oi;
        let i3 = e4;
        return this[t4(243)] && i3 && (i3 = i3[t4(226)]("?") ? i3 + "&" + this[t4(243)] : i3 + "?" + this[t4(243)]), i3;
      }
      changeCDN(e4, t4, i3) {
        const s3 = oi;
        if (i3 != s3(189)) {
          const i4 = new URL(e4);
          this[s3(236)] = i4[s3(236)], this[s3(264)] = i4.pathname, this.triedCdns.push(t4);
        }
        this[s3(232)] = t4, this.cdnProvider = i3;
      }
      [oi(240)](e4) {
        const t4 = oi;
        this[t4(241)] = e4, this.size = e4[t4(212)], this.emit(l.Success, { segment: this, data: e4 });
      }
      noContentObtained() {
        const e4 = oi;
        this[e4(258)](l[e4(190)], { segment: this });
      }
      [oi(202)](e4) {
        const t4 = oi;
        var i3;
        if (typeof performance !== t4(267) && typeof performance[t4(246)] === t4(274)) {
          const s3 = performance[t4(246)]("resource");
          if (s3 && s3[t4(225)] > 0) for (const n3 of s3) {
            const s4 = n3[t4(229)]();
            if (null === (i3 = null == s4 ? void 0 : s4[t4(210)]) || void 0 === i3 ? void 0 : i3[t4(226)](e4)) return Math[t4(220)](null == s4 ? void 0 : s4[t4(251)]);
          }
        }
        return -1;
      }
      [oi(205)](e4, t4) {
        const i3 = oi;
        t4[i3(239)] > 0 && (this[i3(272)] = t4[i3(239)]), 0 == this[i3(261)] && (this[i3(261)] = this[i3(234)]);
        const s3 = Date[i3(178)](), a3 = s3 - this[i3(261)];
        if (this[i3(256)] = Date.now(), a3 < 150) return;
        0 != a3 && (this.instantBandwidth = (t4[i3(224)] - this.progressDownloadedBytes) / ((s3 - this[i3(261)]) / 1e3) * 8, this.progressDownloadedBytesLastUpdate = s3, t4[i3(224)] && (this.progressDownloadedBytes = t4[i3(224)]));
        const o2 = (s3 - this[i3(234)]) / (t4[i3(224)] / t4[i3(239)]);
        this.initialEstimatedTime = 0 == this[i3(260)] ? o2 : this[i3(260)], this.lastEstimatedTime = o2, this.duration > 0 && 0 != o2 && 1e3 * this[i3(251)] < o2 && n2.default.debug(r2.BalancerTag, i3(276) + this[i3(253)]), n2.default[i3(270)](r2.BalancerTag, i3(186) + this[i3(253)] + i3(183) + (Date[i3(178)]() - this[i3(234)]));
      }
      onSuccess(e4, t4, i3 = false) {
        const s3 = oi;
        if (this[s3(256)] = Date[s3(178)](), null == e4 || 0 == e4[s3(225)]) return false;
        this.downloadTimeMs = this[s3(256)] - this.startTime, this[s3(202)](this[s3(264)]);
        const a3 = i3 ? L[s3(223)](this[s3(222)]) : this[s3(222)], o2 = new URL(a3)[s3(209)];
        if (o2.endsWith(s3(198))) {
          e4 = L[s3(193)](e4);
          const t5 = $e[s3(244)](this[s3(222)], e4, this[s3(201)]);
          this.isMasterPlaylist = t5[s3(192)], n2.default[s3(206)](r2.BalancerTag, "Parsed HLS manifest -> " + this[s3(222)] + s3(245) + this._resource[s3(197)]()[s3(188)]), null != t5[s3(263)] && (this[s3(257)] = 1e3 * t5[s3(263)]);
        }
        if (o2[s3(265)](s3(248))) {
          e4 = L[s3(193)](e4);
          const t5 = { duration: void 0 };
          ai[s3(244)](this[s3(222)], e4, this._resource, t5), this[s3(192)] = true, n2.default[s3(206)](r2.BalancerTag, "Parsed DASH manifest -> " + this[s3(222)] + " renditions -> " + this[s3(201)][s3(197)]().size), null != t5.duration && (this[s3(257)] = 1e3 * t5[s3(251)]);
        }
        if (n2.default[s3(270)](r2.BalancerTag, s3(195) + e4.byteLength + " downloaded by p2p -> " + this.triedP2P), 0 != e4[s3(212)]) try {
          this.data = e4[s3(227)](0, e4[s3(212)]), this[s3(188)] = this.downloadTimeMs > 5 ? this.data[s3(212)] : 0, this[s3(194)] = this.downloadTimeMs > 5 ? 0 : this[s3(241)][s3(212)], this[s3(200)] = Math[s3(275)](this[s3(230)] > 5 ? this.data[s3(212)] / (this[s3(230)] / 1e3) : 0), this.data.byteLength > 0 && (this[s3(272)] = this.data.byteLength), this[s3(215)] = 0, this.progressDownloadedBytes = this.size;
          const i4 = parseInt(t4, 10);
          !isNaN(i4) && i4 > 0 && (this[s3(262)] = i4, this.uncompressedBytes = this.data.byteLength || e4[s3(212)] || this[s3(272)]);
        } catch (c2) {
          n2.default[s3(206)](r2.BalancerTag, s3(211));
        }
        else this[s3(241)].byteLength != this[s3(272)] && (this[s3(241)] = new ArrayBuffer(1));
        return this[s3(261)] = this[s3(256)], true;
      }
    }
    const ui = pi;
    !(function(e4) {
      const t4 = pi, i3 = e4();
      for (; ; ) try {
        if (344576 == -parseInt(t4(497)) / 1 * (parseInt(t4(484)) / 2) + -parseInt(t4(518)) / 3 + parseInt(t4(481)) / 4 * (-parseInt(t4(508)) / 5) + -parseInt(t4(479)) / 6 * (parseInt(t4(499)) / 7) + parseInt(t4(500)) / 8 * (-parseInt(t4(505)) / 9) + -parseInt(t4(494)) / 10 + parseInt(t4(483)) / 11 * (parseInt(t4(496)) / 12)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(gi);
    class hi {
      constructor() {
        const e4 = pi;
        this[e4(477)] = "", this[e4(492)] = /* @__PURE__ */ new Map(), this[e4(480)] = "", this[e4(515)] = "", this[e4(509)] = [], this.pos = 0, this[e4(506)] = 0, this.cleaning = false;
      }
      [ui(491)]() {
        const e4 = ui;
        this[e4(511)] || this.pos - this.lastCleanPos > 1e5 && (this[e4(511)] = true, this[e4(517)](this.lastCleanPos, this[e4(506)] + 5e3), this[e4(506)] = this[e4(506)] + 5e3, this[e4(511)] = false);
      }
      [ui(501)](e4, t4, i3) {
        const s3 = ui;
        var n3;
        this.pos++, null === (n3 = this[s3(492)].get(e4)) || void 0 === n3 || n3.addSegment(t4, i3, this[s3(503)]);
      }
      [ui(476)]() {
        const e4 = ui;
        let t4 = 0;
        for (let i3 of this[e4(492)][e4(514)]()) t4 += i3[e4(510)]();
        return t4;
      }
      [ui(517)](e4, t4) {
        const i3 = ui;
        for (let s3 of this[i3(492)][i3(514)]()) for (let [n3, r3] of s3[i3(487)]()) r3[i3(503)] >= e4 && r3.pos <= t4 && s3[i3(487)]().delete(n3);
      }
      [ui(504)](e4, t4) {
        const i3 = ui;
        this[i3(492)][i3(502)](e4, t4), this[i3(482)]();
      }
      [ui(498)]() {
        return this[ui(492)];
      }
      [ui(489)]() {
        const e4 = ui;
        let t4 = /* @__PURE__ */ new Map();
        return this[e4(492)][e4(485)](function(i3, s3) {
          const n3 = e4;
          i3[n3(488)] || t4[n3(502)](s3, i3);
        }), t4;
      }
      [ui(478)](e4) {
        const t4 = ui;
        let i3;
        return this[t4(492)][t4(485)](function(s3) {
          const n3 = t4;
          s3[n3(487)]()[n3(485)](function(t5) {
            e4[n3(493)](t5.uri) && (i3 = s3);
          });
        }), i3;
      }
      [ui(482)]() {
        const e4 = ui;
        let t4 = new Array();
        this[e4(492)][e4(485)](function(i3) {
          const s3 = e4;
          i3[s3(488)] || t4[s3(490)](Number(i3[s3(512)]));
        }), t4[e4(516)](function(e5, t5) {
          return e5 - t5;
        }), this[e4(509)] = t4, this.renditions.forEach((t5) => {
          const i3 = e4;
          !t5[i3(488)] && (t5[i3(507)] = this[i3(495)](t5[i3(512)]), t5.bandwidthPosition + 1 == this.bandwidths[i3(486)] && (t5[i3(513)] = true));
        });
      }
      [ui(495)](e4) {
        const t4 = ui;
        let i3 = 0, s3 = -1;
        return this.bandwidths[t4(485)](function(t5) {
          e4 == t5 && (s3 = i3), i3++;
        }), s3;
      }
    }
    function pi(e4, t4) {
      return e4 -= 476, gi()[e4];
    }
    function gi() {
      const e4 = ["getSegmentsSize", "cleaning", "bandwidth", "isMaxRendition", "values", "fileName", "sort", "delete", "991539FEtasZ", "getSize", "masterUri", "getRendition", "90nGIvGb", "route", "3676ibmwXX", "updateAvailableBandwidths", "24459545tsgUaY", "5116VrVAWT", "forEach", "length", "getSegments", "isAudio", "getVideoRenditions", "push", "clean", "renditions", "endsWith", "1216960PKsVDF", "getBandwidthsPos", "12ZhqayS", "179SLRlvj", "getRenditions", "50449QJpMXU", "666208ihpXWq", "addSegment", "set", "pos", "addRendition", "54laHdHK", "lastCleanPos", "bandwidthPosition", "1965NMVdca", "bandwidths"];
      return (gi = function() {
        return e4;
      })();
    }
    const fi = mi;
    function mi(e4, t4) {
      return e4 -= 168, vi()[e4];
    }
    function vi() {
      const e4 = ["API call failed due to a network error.", "Error parsing Balancer API response: ", "90uJBdlk", "GET", "isValidUrl", "route", "host", "unregisterCommonVariable", "storage", "includes", "getRouteAndFilename", "https://", "status", "Authorization", "open", "7293573iqPaNx", "onload", "formatParameters", "6rLWNwY", "37348CoCynP", "Removing ", "setSettings", "delete", "now", "done", "LAST_USED_CDN", "onSucessfullApiResponse", "DECISION_FINISHED", "BUCKET", "_manifestMap", "setActiveSwitchingOnLegacy", "BALANCER", "debug", "API call failed with status code ", "set", "5027240tlDLAr", "getIsEnabled", "332837JZslfH", "PROFILE_NAME", "Origin", "origin", "startMonitoring", "lastIndexOf", "BalancerVariables", "enabled", "true", "AS_ENABLED", "verbose", "isUsingLegacy", "28312kTKofp", "2736943jSWZzl", "deleteOldestFromManifestMap", "shouldPerformDecision", "Empty response received from Balancer API", "_jwtAuthType", "getCdnList", "CDNLoader", "qualityPriority", " + (host: ", "_loader", "devHost", "activeSwitching", "1290642aCmSxC", "registerCommonVariable", "Creating setTimeout for decision request with resource ", "readyState", "disable", "signManifestUsingApi", "__awaiter", "P2PLoader", "get", "split", "replace", "getInstance", "response", "has", "parse", "performHashmapCleanup", "options", "createUpdateTimer", "value", "size", "setRequestHeader", "Storing ", "onerror", "cdnPriority", "loadBalancerData", "decisionReloadIntervalPerManifestMilliseconds", "apply", "15saActa", "slice", "889EUMTRc", "Using ", "_jwtToken", " from manifest hashmap since older than ", "Not performing decision since time between requests has not passed yet.", "forEach", "Products"];
      return (vi = function() {
        return e4;
      })();
    }
    !(function(e4) {
      const t4 = mi, i3 = e4();
      for (; ; ) try {
        if (581393 == -parseInt(t4(187)) / 1 * (-parseInt(t4(168)) / 2) + -parseInt(t4(250)) / 3 * (parseInt(t4(169)) / 4) + -parseInt(t4(239)) / 5 * (parseInt(t4(212)) / 6) + -parseInt(t4(241)) / 7 * (-parseInt(t4(199)) / 8) + parseInt(t4(263)) / 9 + -parseInt(t4(185)) / 10 + -parseInt(t4(200)) / 11) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(vi);
    class yi {
      constructor(e4, t4, i3) {
        const s3 = fi;
        this[s3(179)] = /* @__PURE__ */ new Map(), this[s3(209)] = e4, this._jwtAuthType = t4, this[s3(243)] = i3;
      }
      [fi(236)](e4, i3, s3, a3, o2, c2, l2, d2, h2, p2, g2, f2, m2) {
        return v2 = this, S2 = function* () {
          const v3 = mi;
          if (!this[v3(209)][v3(186)]()) return void t3.default[v3(223)]()[v3(213)](Re.default.Products.BALANCER, Re.default[v3(193)][v3(177)], true);
          if (!this.shouldPerformDecision(i3)) return n2.default.debug(r2.BalancerTag, v3(245)), void this[v3(229)](e4, i3, s3, a3, null != o2 && o2, null != c2 && c2, d2, h2, p2, g2, f2);
          const T3 = Date[v3(173)](), S3 = L[v3(252)](i3) ? this[v3(258)](i3) : { route: "", fileName: "" };
          n2.default[v3(197)](r2.BalancerTag, "Using development environment -> " + c2);
          let E2 = c2 ? u[v3(210)] : u[v3(254)];
          E2 = p2 || E2, n2.default.debug(r2.BalancerTag, v3(242) + E2 + " for /decision requests");
          const b2 = new XMLHttpRequest();
          let A2 = E2 + "/" + e4 + "/" + (d2 ? d2 + "/" : "") + "decision";
          A2 = A2[v3(222)]("//", "/"), A2 = v3(259) + A2;
          const w2 = { resource: "" + S3[v3(253)] + S3.fileName, live: "" + s3, extended: v3(195), npawPluginInfo: v3(195), originCode: null != h2 ? h2 : "", v: t3.default.getPluginVersion()[v3(221)]("-js")[0], dynamicRules: null != g2 ? g2 : "", deviceInfo: null != f2 ? f2 : "", authData: m2 ? JSON.stringify(m2) : "" }, _2 = this;
          yield new Promise((e5, s4) => {
            const a4 = v3;
            b2[a4(264)] = function() {
              const s5 = a4;
              var o3;
              if (4 === b2[s5(215)]) {
                if (b2[s5(260)] > 0 && (10 === _2._manifestMap[s5(231)] && !_2[s5(179)][s5(225)](i3) && _2[s5(201)](), _2[s5(227)](), _2[s5(179)][s5(184)](i3, Date[s5(173)]()), n2.default[s5(197)](r2.BalancerTag, s5(233) + i3 + " in manifest hashmap")), b2.status >= 200 && b2.status <= 300) {
                  const e6 = Date[s5(173)]() - T3;
                  _2[s5(209)][s5(206)][s5(176)](e6);
                  try {
                    if (b2.response) {
                      _2[s5(228)] = JSON[s5(226)](b2[s5(224)]), t3.default[s5(223)]().registerCommonVariable(Re.default[s5(247)][s5(181)], Re.default[s5(193)][s5(188)], d2), t3.default[s5(223)]()[s5(213)](Re.default.Products[s5(181)], Re.default[s5(193)].BUCKET, h2), _2[s5(209)][s5(256)][s5(171)](_2[s5(228)]), _2[s5(209)][s5(219)] && (_2._loader[s5(219)][s5(171)](_2[s5(228)]), _2[s5(209)][s5(219)][s5(191)]()), _2[s5(209)].CDNLoader[s5(171)](_2.options, S3[s5(253)]), _2._loader[s5(206)][s5(191)]();
                      const e7 = [y[s5(235)], y[s5(207)]][s5(257)](_2[s5(228)][s5(211)]) && (_2[s5(209)].CDNLoader[s5(205)]()[s5(231)] > 0 || true === (null === (o3 = _2[s5(228)].p2p) || void 0 === o3 ? void 0 : o3[s5(194)]));
                      t3.default[s5(223)]()[s5(198)]() ? t3.default[s5(223)]()[s5(180)](e7) : t3.default[s5(223)]()[s5(213)](Re.default[s5(247)][s5(181)], Re.default[s5(193)][s5(196)], e7);
                    } else n2.default[s5(182)](r2.BalancerTag, s5(203)), _2[s5(209)][s5(219)][s5(216)](), _2._loader[s5(206)].gotEmptyResponse(), t3.default[s5(223)]()[s5(213)](Re.default[s5(247)][s5(181)], Re.default[s5(193)][s5(175)], "Origin");
                  } catch (c3) {
                    n2.default[s5(182)](r2.BalancerTag, s5(249), c3);
                  }
                } else JSON.parse(b2[s5(224)]), t3.default.getInstance().registerCommonVariable(Re.default.Products.BALANCER, Re.default[s5(193)].LAST_USED_CDN, s5(189)), n2.default.debug(r2.BalancerTag, s5(183) + b2[s5(260)]), _2._loader[s5(206)].onFailedApiResponse();
                t3.default[s5(223)]()[s5(213)](Re.default.Products.BALANCER, Re.default[s5(193)][s5(177)], true);
              }
              e5();
            }, b2[a4(234)] = function() {
              const t4 = a4;
              _2._loader[t4(206)].onFailedApiResponse(), n2.default[t4(182)](r2.BalancerTag, t4(248)), e5();
            }, l2 ? b2[a4(262)](a4(251), A2 + L[a4(265)](w2), false) : b2[a4(262)]("GET", A2 + L[a4(265)](w2)), t3.default[a4(223)]()[a4(213)](Re.default[a4(247)].BALANCER, Re.default.BalancerVariables[a4(177)], false), t3.default.getInstance()[a4(255)](Re.default[a4(247)].BALANCER, Re.default[a4(193)][a4(188)]), t3.default[a4(223)]().unregisterCommonVariable(Re.default.Products[a4(181)], Re.default[a4(193)][a4(178)]), t3.default.getInstance().unregisterCommonVariable(Re.default[a4(247)][a4(181)], Re.default[a4(193)][a4(196)]), n2.default[a4(197)](r2.BalancerTag, "Performing decision request with URL " + A2 + L.formatParameters(w2) + a4(208) + E2 + ")"), _2[a4(243)] && b2[a4(232)](a4(261), _2[a4(204)] + " " + _2._jwtToken), b2.send();
          }), this.createUpdateTimer(e4, i3, s3, a3, null != o2 && o2, null != c2 && c2, d2, h2, p2, g2, f2, m2);
        }, new ((T2 = void 0) || (T2 = Promise))(function(e5, t4) {
          function i4(e6) {
            try {
              n3(S2.next(e6));
            } catch (i5) {
              t4(i5);
            }
          }
          function s4(e6) {
            try {
              n3(S2.throw(e6));
            } catch (i5) {
              t4(i5);
            }
          }
          function n3(t5) {
            const n4 = mi;
            var r3;
            t5[n4(174)] ? e5(t5[n4(230)]) : (r3 = t5[n4(230)], r3 instanceof T2 ? r3 : new T2(function(e6) {
              e6(r3);
            })).then(i4, s4);
          }
          n3((S2 = S2[mi(238)](v2, [])).next());
        });
        var v2, T2, S2;
      }
      [fi(229)](e4, t4, i3, s3, a3, o2, c2, l2, d2, u2, h2, p2) {
        const g2 = fi;
        s3 > 0 && (n2.default[g2(197)](r2.BalancerTag, g2(214) + t4), setTimeout(() => {
          const n3 = g2;
          var r3;
          this[n3(236)](e4, t4, i3, s3, a3, o2, null !== (r3 = this[n3(228)][n3(217)]) && void 0 !== r3 && r3, c2, l2, d2, u2, h2, p2);
        }, 1e3 * s3));
      }
      getRouteAndFilename(e4) {
        const t4 = fi, i3 = new URL(e4), s3 = i3[t4(190)] + i3.pathname, n3 = s3[t4(192)]("/") + 1;
        return { route: s3[t4(240)](0, n3), fileName: s3.slice(n3) };
      }
      [fi(202)](e4) {
        const t4 = fi;
        var i3;
        if (!this._manifestMap[t4(225)](e4)) return true;
        {
          const s3 = null !== (i3 = this[t4(179)][t4(220)](e4)) && void 0 !== i3 ? i3 : Date[t4(173)]();
          if (Date[t4(173)]() - s3 > u[t4(237)]) return true;
        }
        return false;
      }
      [fi(227)]() {
        const e4 = fi;
        this._manifestMap[e4(246)]((t4, i3) => {
          const s3 = e4;
          Date.now() - t4 > u[s3(237)] && (n2.default[s3(197)](r2.BalancerTag, s3(170) + i3 + s3(244) + u[s3(237)] + "ms"), this[s3(179)][s3(172)](i3));
        });
      }
      deleteOldestFromManifestMap() {
        let e4, t4 = 1 / 0;
        this[fi(179)].forEach((i3, s3) => {
          i3 < t4 && (t4 = i3, e4 = s3);
        }), void 0 !== e4 && this._manifestMap.delete(e4);
      }
    }
    function Ti() {
      const e4 = ["throw", "next", "endTime", "__awaiter", "3333305qACyMg", "size", "14614990EwuzkG", "apply", "value", "bandwidth", "448430FARFYo", "1036120holaPq", "9999nvJLIc", "done", "30918pJdEOd", "delay", "3656IneQgn", "downloadTimeMs", "startTime", "1156065eCvFrS", "progressDownloadedBytesLastUpdate", "instantBandwidth", "now", "then", "721HZHpIw", "1xvqobm"];
      return (Ti = function() {
        return e4;
      })();
    }
    function Si(e4, t4) {
      return e4 -= 383, Ti()[e4];
    }
    !(function(e4) {
      const t4 = Si, i3 = e4();
      for (; ; ) try {
        if (341538 == parseInt(t4(405)) / 1 * (parseInt(t4(390)) / 2) + -parseInt(t4(399)) / 3 + parseInt(t4(391)) / 4 + parseInt(t4(384)) / 5 + parseInt(t4(394)) / 6 * (parseInt(t4(404)) / 7) + parseInt(t4(396)) / 8 * (parseInt(t4(392)) / 9) + -parseInt(t4(386)) / 10) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Ti);
    class Ei {
      limit(e4, t4) {
        return i3 = this, n3 = function* () {
          const i4 = Si;
          let s4 = t4[i4(385)] / (t4[i4(397)] / 1e3) * 8;
          if (0 != e4 && s4 > e4) {
            let s5 = 1e3 * t4.size * 8 / e4, n4 = (Date[i4(402)](), t4[i4(398)], s5 - t4[i4(397)]);
            n4 > 0 && (yield L[i4(395)](n4)), t4[i4(408)] = Date[i4(402)](), t4.downloadTimeMs = t4[i4(408)] - t4[i4(398)], t4[i4(389)] = t4.size / (t4[i4(397)] / 1e3), t4[i4(401)] = 0, t4[i4(400)] = t4[i4(408)];
          }
        }, new ((s3 = void 0) || (s3 = Promise))(function(e5, t5) {
          const r3 = Si;
          function a3(e6) {
            try {
              c2(n3.next(e6));
            } catch (i4) {
              t5(i4);
            }
          }
          function o2(e6) {
            const i4 = Si;
            try {
              c2(n3[i4(406)](e6));
            } catch (s4) {
              t5(s4);
            }
          }
          function c2(t6) {
            const i4 = Si;
            var n4;
            t6[i4(393)] ? e5(t6[i4(388)]) : (n4 = t6.value, n4 instanceof s3 ? n4 : new s3(function(e6) {
              e6(n4);
            }))[i4(403)](a3, o2);
          }
          c2((n3 = n3[r3(387)](i3, []))[r3(407)]());
        });
        var i3, s3, n3;
      }
    }
    function bi() {
      var e4 = ["response_time", "768843zrEmFG", "50rjNmeP", "downloaded_chunks", "3310WOJwcN", "min_network_latency", "uncompressed_video_bytes", "response_bytes_samples", "throughput_samples", "http_1XX", "max_throughput", "max_bandwidth", "internal_provider", "unbanned", "is_p2p", "switches", "switches_due_connectivity", "switches_due_quality", "internal_switches_due_errors", "max_network_latency", "http_4XX", "response_time_samples", "internal_is_banned", "avg_ping_time", "1262880oNUdGC", "2ISTXwy", "1796mXUKKc", "cache_miss_chunks", "internal_switches", "response_bytes", "compressed_video_bytes", "internal_unbanned_time", "961840biBydh", "is_banned", "banned", "max_ping_time", "max_response_time", "min_bandwidth", "338952UAYptw", "resource", "errors", "157774qFckDL", "banned_time", "downloaded_bytes", "throughput", "144249sFjEmH", "6xhwJww", "http_5XX", "switches_due_errors", "min_response_time", "internal_banned", "http_3XX"];
      return (bi = function() {
        return e4;
      })();
    }
    function Ai(e4, t4) {
      return e4 -= 333, bi()[e4];
    }
    !(function(e4) {
      for (var t4 = Ai, i3 = e4(); ; ) try {
        if (155535 == parseInt(t4(378)) / 1 + parseInt(t4(362)) / 2 * (parseInt(t4(338)) / 3) + -parseInt(t4(363)) / 4 * (-parseInt(t4(341)) / 5) + -parseInt(t4(383)) / 6 * (parseInt(t4(382)) / 7) + parseInt(t4(375)) / 8 + -parseInt(t4(361)) / 9 + parseInt(t4(339)) / 10 * (-parseInt(t4(369)) / 11)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(bi);
    class wi {
      constructor(e4, t4, i3, s3, n3, r3, a3, o2, c2, l2, d2, u2, h2, p2, g2, f2, m2, v2, y2, T2, S2, E2, b2, A2, w2, _2, I2, P2, R2, D2, N2, L2, C2, O2, B2, k2, x2, M2, U2, V2, q2, F2, X2, H2, G2, j2, W2, Y2, z2, K2, J2, Q2, Z2, $2, ee2, te2, ie2, se2, ne2, re2) {
        var ae2 = Ai;
        this.provider = e4, this[ae2(349)] = t4, this[ae2(351)] = i3, this[ae2(380)] = n3, this[ae2(340)] = r3, this[ae2(366)] = T2, this.min_response_bytes = S2, this.max_response_bytes = E2, this[ae2(344)] = b2, this[ae2(337)] = A2, this[ae2(334)] = w2, this[ae2(373)] = _2, this[ae2(358)] = I2, this.network_latency = P2, this[ae2(342)] = R2, this[ae2(356)] = D2, this.network_latency_samples = N2, this[ae2(381)] = L2, this.min_throughput = C2, this[ae2(347)] = O2, this[ae2(345)] = B2, this[ae2(377)] = a3, this[ae2(346)] = k2, this.http_2XX = x2, this[ae2(336)] = M2, this[ae2(357)] = U2, this[ae2(384)] = V2, this.unbanned_time = q2, this[ae2(379)] = F2, this[ae2(367)] = H2, this[ae2(343)] = X2, this[ae2(352)] = G2, this[ae2(353)] = j2, this[ae2(333)] = W2, this[ae2(354)] = Y2, this.time = o2, this[ae2(348)] = c2, this[ae2(374)] = l2, this[ae2(371)] = K2, this[ae2(350)] = J2, this[ae2(360)] = d2, this.min_ping_time = u2, this[ae2(372)] = h2, this[ae2(370)] = z2, this.is_active = s3, this[ae2(376)] = p2, this[ae2(337)] = A2, this.cache_hit_chunks = g2, this[ae2(364)] = f2, this.video_downloaded_bytes = m2, this.video_downloaded_chunks = v2, this.video_time = y2, this[ae2(359)] = Q2, this[ae2(335)] = Z2, this.internal_unbanned = $2, this[ae2(365)] = ee2, this.internal_switches_due_quality = te2, this.internal_switches_due_connectivity = ie2, this[ae2(355)] = se2, this.internal_banned_time = ne2, this[ae2(368)] = re2;
      }
    }
    function _i(e4, t4) {
      return e4 -= 175, Ii()[e4];
    }
    function Ii() {
      var e4 = ["timeout_errors", "min_ping_time", "response_time_samples", "1275796EbjKcf", "downloaded_bytes", "max_peers_parallel_used", "1180580TOYFuv", "video_downloaded_chunks", "video_time", "downloaded_chunks", "min_bandwidth", "min_peers_parallel_used", "min_response_bytes", "other_errors", "provider", "max_network_latency", "max_peers_available", "min_peers_available", "peers_parallel_used", "5VuIKOG", "late_uploaded_chunks", "max_ping_time", "throughput", "missed_downloaded_chunks", "internal_provider", "network_latency_samples", "3035346VawRhT", "284565wcKWFX", "upload_time", "time", "43064KCGWjO", "min_throughput", "9UlrquZ", "response_bytes_samples", "peers", "avg_ping_time", "max_throughput", "resource", "network_latency", "3042710UhcWsH", "21sjRFEh", "peer_connection_time", "min_network_latency", "active_peers", "36FLWWfz", "response_bytes", "18iSPhvg", "uploaded_bytes", "uploaded_chunks", "peer_discovery_time", "439792LgJkEs", "late_uploaded_bytes", "max_bandwidth", "min_response_time", "errors"];
      return (Ii = function() {
        return e4;
      })();
    }
    !(function(e4) {
      for (var t4 = _i, i3 = e4(); ; ) try {
        if (340783 == parseInt(t4(181)) / 1 * (parseInt(t4(179)) / 2) + -parseInt(t4(176)) / 3 + parseInt(t4(207)) / 4 * (parseInt(t4(223)) / 5) + -parseInt(t4(175)) / 6 + parseInt(t4(189)) / 7 * (-parseInt(t4(199)) / 8) + -parseInt(t4(195)) / 9 * (parseInt(t4(210)) / 10) + parseInt(t4(188)) / 11 * (parseInt(t4(193)) / 12)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Ii);
    class Pi {
      constructor(e4, t4, i3, s3, n3, r3, a3, o2, c2, l2, d2, u2, h2, p2, g2, f2, m2, v2, y2, T2, S2, E2, b2, A2, w2, _2, I2, P2, R2, D2, N2, L2, C2, O2, B2, k2, x2, M2, U2, V2, q2, F2, X2, H2, G2, j2, W2, Y2, z2, K2, J2, Q2) {
        var Z2 = _i;
        this[Z2(218)] = e4, this[Z2(228)] = t4, this.is_p2p = i3, this[Z2(208)] = s3, this[Z2(213)] = n3, this[Z2(203)] = r3, this[Z2(178)] = a3, this[Z2(201)] = o2, this[Z2(214)] = c2, this[Z2(184)] = l2, this[Z2(205)] = d2, this[Z2(225)] = u2, this[Z2(186)] = h2, this.video_downloaded_bytes = p2, this[Z2(211)] = g2, this[Z2(212)] = f2, this[Z2(196)] = m2, this[Z2(197)] = v2, this[Z2(177)] = y2, this[Z2(224)] = T2, this[Z2(200)] = S2, this.late_downloaded_bytes = E2, this[Z2(227)] = b2, this[Z2(204)] = A2, this[Z2(217)] = w2, this[Z2(192)] = _2, this[Z2(183)] = I2, this[Z2(194)] = P2, this[Z2(216)] = R2, this.max_response_bytes = D2, this[Z2(182)] = N2, this.response_time = L2, this[Z2(202)] = C2, this.max_response_time = O2, this[Z2(206)] = B2, this[Z2(187)] = k2, this[Z2(191)] = x2, this[Z2(219)] = M2, this[Z2(229)] = U2, this[Z2(226)] = V2, this[Z2(180)] = q2, this[Z2(185)] = F2, this.throughput_samples = X2, this.peers_available = H2, this[Z2(220)] = G2, this[Z2(221)] = j2, this.peers_used = W2, this[Z2(222)] = Y2, this[Z2(209)] = z2, this[Z2(215)] = K2, this[Z2(198)] = J2, this[Z2(190)] = Q2;
      }
    }
    !(function(e4) {
      for (var t4 = Di, i3 = e4(); ; ) try {
        if (214437 == -parseInt(t4(470)) / 1 + -parseInt(t4(463)) / 2 + parseInt(t4(465)) / 3 * (-parseInt(t4(467)) / 4) + -parseInt(t4(477)) / 5 * (parseInt(t4(469)) / 6) + parseInt(t4(468)) / 7 + parseInt(t4(474)) / 8 + -parseInt(t4(471)) / 9 * (-parseInt(t4(466)) / 10)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Ni);
    class Ri {
      constructor(e4, t4, i3, s3, n3, r3, a3, o2, c2, l2, d2, u2, h2, p2, g2, f2) {
        var m2 = Di;
        this.apiCallErrors = e4, this[m2(476)] = t4, this.apiCallsMinResponseTime = i3, this[m2(473)] = s3, this[m2(478)] = n3, this[m2(462)] = r3, this[m2(464)] = a3, this.videoId = o2, this[m2(459)] = c2, this[m2(472)] = l2, this[m2(460)] = d2, this[m2(461)] = u2, this[m2(479)] = h2, this.priorityCdn = p2, this[m2(475)] = g2, this.announcedCdns = f2;
      }
    }
    function Di(e4, t4) {
      return e4 -= 459, Ni()[e4];
    }
    function Ni() {
      var e4 = ["773726AxSzDV", "isLive", "14583PkKGLv", "230WjxmjK", "124feOjsj", "776342omebud", "295458TssFLm", "366252vbDmDH", "510039fshTDY", "requestPlatform", "apiCallsAvgResponseTime", "388840LQJCjh", "chunkDuration", "apiCallResponses", "35AGduGC", "apiCallsMaxResponseTime", "activeSwitchingPriority", "forceDecision", "p2pAvailable", "bolinaAvailable", "bucket"];
      return (Ni = function() {
        return e4;
      })();
    }
    const Li = Oi;
    function Ci() {
      const e4 = ["highestSegmentBandwidth", "cacheMiss", "getPluginVersion", "minApiCallResponseTime", "842230YJOhmT", "lastReportedCodavelBanTime", "getForceDecision", "isUsingLegacy", "BalancerVariables", "host", "http_1XX", "verbose", "samplesNetworkLatency", "downloadedBytesVideo", "avgApiCallResponseTime", "value", "maxResponseBytes", "maxApiCallResponseTime", "uploadedTime", "videoId", "BALANCER", "maxPeersAvailable", "errors", "totalFailures", "codavelBanCount", "getCommonVariable", "uncompressedBytes", "timeoutErrors", "MAX_SAFE_INTEGER", "minResponseTime", "apiCallErrors", "peerDiscoveryTime", "GET", "getBucket", "internal_provider", "minBandwidth", "updateData", "BalancerPing: ", "token", "MIN_SAFE_INTEGER", "lastReportedCodavelBanCount", "lastReportedCodavelSwitchesDueToConnectivity", "resetOnPing", "minPeersAvailable", "getPingTime", "861xbQxht", "getCdnList", "1158796lyzEdq", "minPeersParallelUsed", "lowestPingTime", "923680SnyTpT", "banned", "registerCommonVariable", "sumThroughput", "bucket", "lastReportedCodavelUnbanCount", "sumResponseBytes", "startsWith", "18AlSRuf", "started", "takeMax", "getViewCode", "getSegmentDuration", "then", "p2pAvailable", "lateUploadedBytes", "http_5XX", "peersUsed", "BALANCER_TRAFFIC", "apiCallsMinResponseTime", "maxThroughput", "downloadBytesVideo", "getTime", "bolinaAvailable", "CDN", "clone", "profileName", "announcedCdns", "error", "failedRequests", "get", "Consumer", "uuid", "getStats", "codavelSwitchesDueToConnectivity", "lastP2pStats", "cacheHit", "maxBandwidth", "METHOD_OPTION", "loader", "uploadedChunks", "599556SZFCpZ", "lowestSegmentBandwidth", "getInstance", "sumVideoTime", "stringify", "bannedTime", "size", "avgPingTime", "codavelSwitches", "lateDownloadedBytes", "getFastDataService", "NQS", "lastReportedCodavelSwitchesDueToQuality", "provider", "updateCodavelBanTimes", "_instance", "name", "codavelSwitchesDueToErrors", "downloadMillisVideo", "67872tcvgjD", "usedOrProbed", "takeMin", "bannedCount", "some", "missedDownloadedChunks", "priorityCdn", "P2PLoader", "minThroughput", "resource", "http_4XX", "P2P", "codavelUnbanTime", "trunc", "totalPeers", "1099290TYrKuO", "lastReportedCodavelSwitches", "switchesDueToQuality", "103367MJMcSL", "sumVideoBytes", "hasValuesChanged", "__awaiter", "updateAvailability", "codavelBanTime", "unbannedTime", "Plugin", "http_2XX", "codavelUnbanCount", "-js", "totalFail", "next", "set", "switches", "lastReportedCodavelUnbanTime", "wasStartSent", "minPingTime", "isEnabled", "switchesDueToConnectivity", "accountCode", "lastReportedCodavelSwitchesDueToErrors", "undefined", "discardedUploadedChunks", "maxPeersParallelUsed", "getCdnCacheMisses", "activeSwitchingPriority", "uploadedBytes", "http1xxResponses", "maxNetworkLatency", "active", "getReportInterval", "getOptions", "getCdnCacheHits", "CODAVEL", "stopped", "2vpjljM", "otherErrors", "http4xxResponses", "samplesResponseBytes", "highestPingTime", "samplesResponseTime", "isLive", "switchesDueToErrors", "sumResponseTime", "samplesThroughput", "discardedUploadedBytes", "timeout", "downloadedChunksVideo", "discardedDownloadedBytes", "keys", "peersParallelUsed", "values", "codavelSwitchesDueToQuality", "videoTime", "http5xxResponses", "reportRequest", "millis", "minNetworkLatency", "getFastDataSessionToken", "chunkDuration", "maxResponseTime", "1164NQdqyy", "offline", "peerConnectionTime", "maxPingTime", "lateUploadedChunks", "VIDEO_ANALYTICS", "downloadChunksVideo", "updatePeerMetrics", "minResponseBytes", "lastCdnStats", "peersAvailable", "http_3XX", "sumNetworkLatency", "report", "CDNLoader", "throw", "unBannedCount", "downloadedSegments", "activePeers", "apiCallsAvgResponseTime", "BLACK_HOLE", "http3xxResponses", "takeIf", "AnalyticsVariables", "split", "unbannedCount", "downloadedChunks", "downloadMillis", "total", "absent", "apiCallResponses", "downloadedBytes", "5zeSUSN", "compressedBytes", "http2xxResponses", "Products", "forEach"];
      return (Ci = function() {
        return e4;
      })();
    }
    function Oi(e4, t4) {
      return e4 -= 191, Ci()[e4];
    }
    !(function(e4) {
      const t4 = Oi, i3 = e4();
      for (; ; ) try {
        if (949706 == -parseInt(t4(289)) / 1 * (-parseInt(t4(216)) / 2) + -parseInt(t4(250)) / 3 + parseInt(t4(399)) / 4 * (parseInt(t4(347)) / 5) + parseInt(t4(235)) / 6 * (parseInt(t4(397)) / 7) + parseInt(t4(402)) / 8 + -parseInt(t4(410)) / 9 * (parseInt(t4(356)) / 10) + parseInt(t4(253)) / 11 * (-parseInt(t4(315)) / 12)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Ci);
    class Bi {
      static [Li(218)](e4) {
        const t4 = Li;
        return null == this._instance && null != e4 ? this._instance = new Bi(e4) : null != e4 && null != this[t4(231)] && (null == e4 ? void 0 : e4[t4(207)]) != this._instance.loader[t4(207)] && (this[t4(231)][t4(328)](), this[t4(231)] = new Bi(e4)), this[t4(231)];
      }
      constructor(e4) {
        const t4 = Li;
        this.started = false, this[t4(288)] = false, this[t4(324)] = /* @__PURE__ */ new Map(), this[t4(210)] = /* @__PURE__ */ new Map(), this[t4(361)] = "", this.token = "", this.accountCode = "", this[t4(201)] = "", this.resource = "", this[t4(357)] = void 0, this.lastReportedCodavelUnbanTime = void 0, this[t4(392)] = void 0, this[t4(407)] = void 0, this[t4(251)] = void 0, this.lastReportedCodavelSwitchesDueToQuality = void 0, this[t4(274)] = void 0, this.lastReportedCodavelSwitchesDueToConnectivity = void 0, this[t4(214)] = e4;
      }
      [Li(388)](e4, i3, s3, n3, a3) {
        var o2, l2, d2, u2;
        return l2 = this, u2 = function* () {
          const l3 = Oi;
          if (this[l3(361)] = e4, this[l3(390)] = i3, this[l3(273)] = s3, this[l3(201)] = null != n3 ? n3 : "", this[l3(244)] = a3, !(t3.default[l3(218)]()[l3(359)]() && this[l3(390)][l3(409)](l3(275)) || this[l3(411)])) {
            const e5 = c[l3(199)];
            t3.default.getInstance().pushPeriodicDataFromCallback(t3.default[l3(218)]()[l3(285)]()[l3(316)] ? Re.default[l3(206)][l3(335)] : Re.default.Consumer[l3(227)], e5, e5, 1e3 * this.loader[l3(284)](), null !== (o2 = t3.default.getInstance()[l3(377)](Re.default[l3(350)][l3(320)], Re.default[l3(338)][l3(213)])) && void 0 !== o2 ? o2 : r2.Method[l3(384)], () => {
              const e6 = l3;
              if (t3.default.getInstance()[e6(269)]()) return Bi.getInstance().report();
            }, () => {
            }), this[l3(411)] = true;
          }
        }, new ((d2 = void 0) || (d2 = Promise))(function(e5, t4) {
          const i4 = Oi;
          function s4(e6) {
            const i5 = Oi;
            try {
              r3(u2[i5(265)](e6));
            } catch (s5) {
              t4(s5);
            }
          }
          function n4(e6) {
            const i5 = Oi;
            try {
              r3(u2[i5(330)](e6));
            } catch (s5) {
              t4(s5);
            }
          }
          function r3(t5) {
            const i5 = Oi;
            var r4;
            t5.done ? e5(t5[i5(367)]) : (r4 = t5[i5(367)], r4 instanceof d2 ? r4 : new d2(function(e6) {
              e6(r4);
            }))[i5(415)](s4, n4);
          }
          r3((u2 = u2.apply(l2, []))[i4(265)]());
        });
      }
      [Li(328)]() {
        const e4 = Li;
        try {
          if (!this[e4(288)]) {
            const i3 = this[e4(214)][e4(329)][e4(398)](), s3 = Array.from(i3[e4(305)]()).every((t4) => !t4[e4(236)]), a3 = /* @__PURE__ */ new Map();
            let o2;
            o2 = s3 ? /* @__PURE__ */ new Map() : new Map(i3);
            let c2 = 0, l2 = 0;
            this[e4(214)].CDNLoader[e4(230)](), this[e4(214)][e4(242)][e4(322)]();
            let d2 = false;
            if (o2[e4(351)]((t4) => {
              const i4 = e4;
              t4[i4(257)]();
              const s4 = t4[i4(200)](), n3 = this[i4(324)][i4(205)](t4[i4(232)]);
              c2 += s4[i4(254)] || 0, l2 += s4[i4(219)] || 0;
              const r3 = { downloadedBytesVideo: s4[i4(365)], downloadedChunksVideo: s4[i4(301)], videoTime: s4.downloadMillisVideo, downloadedBytes: s4[i4(346)], downloadedChunks: s4[i4(341)], sumResponseBytes: s4[i4(408)], minResponseBytes: s4[i4(323)], maxResponseBytes: s4[i4(368)], samplesResponseBytes: s4[i4(292)], sumResponseTime: s4.sumResponseTime, minResponseTime: s4.minResponseTime, maxResponseTime: s4.maxResponseTime, samplesResponseTime: s4[i4(294)], sumNetworkLatency: s4[i4(327)], minNetworkLatency: s4[i4(311)], maxNetworkLatency: s4[i4(282)], samplesNetworkLatency: s4.samplesNetworkLatency, sumThroughput: s4.sumThroughput, minThroughput: s4[i4(243)], maxThroughput: s4[i4(195)], samplesThroughput: s4[i4(298)], totalFailures: s4[i4(264)], http_1XX: s4[i4(281)], http_2XX: s4[i4(349)], http_3XX: s4.http3xxResponses, http_4XX: s4.http4xxResponses, http_5XX: s4.http5xxResponses, unbannedTime: s4[i4(259)], bannedTime: s4[i4(221)], compressedBytes: s4[i4(348)], uncompressedBytes: s4[i4(378)], switches: s4[i4(267)], switchesDueToConnectivity: s4.switchesDueToConnectivity, switchesDueToErrors: s4[i4(296)], switchesDueToQuality: s4[i4(252)], millis: s4[i4(342)], bannedCount: s4[i4(238)], unbannedCount: s4[i4(331)], avgPingTime: s4.avgPingTime, minPingTime: s4[i4(401)] === Number.MAX_SAFE_INTEGER ? 0 : s4.lowestPingTime, maxPingTime: s4[i4(293)], cacheHit: s4[i4(286)](), cacheMiss: s4.getCdnCacheMisses(), minBandwidth: s4[i4(217)] === Number[i4(380)] ? 0 : s4[i4(217)], maxBandwidth: s4[i4(352)] };
              n3 && (r3[i4(365)] -= n3[i4(365)], r3[i4(301)] -= n3[i4(301)], r3[i4(307)] -= n3[i4(234)], r3[i4(346)] -= n3[i4(346)], r3[i4(341)] -= n3.downloadedChunks, r3[i4(375)] -= n3[i4(264)], null != r3.http_1XX && null != n3[i4(281)] && (r3[i4(362)] -= n3[i4(281)]), null != r3[i4(261)] && null != n3[i4(349)] && (r3.http_2XX -= n3.http2xxResponses), null != r3.http_3XX && null != n3[i4(336)] && (r3[i4(326)] -= n3.http3xxResponses), null != r3[i4(245)] && null != n3[i4(291)] && (r3[i4(245)] -= n3[i4(291)]), null != r3[i4(191)] && null != n3[i4(308)] && (r3[i4(191)] -= n3[i4(308)]), null != r3.compressedBytes && null != n3[i4(348)] && (r3[i4(348)] -= n3[i4(348)]), null != r3[i4(378)] && null != n3.uncompressedBytes && (r3[i4(378)] -= n3[i4(378)]), null != r3[i4(267)] && null != n3.switches && (r3[i4(267)] -= n3[i4(267)]), null != r3[i4(272)] && null != n3[i4(272)] && (r3.switchesDueToConnectivity -= n3[i4(272)]), null != r3[i4(296)] && null != n3[i4(296)] && (r3.switchesDueToErrors -= n3[i4(296)]), null != r3[i4(252)] && null != n3[i4(252)] && (r3.switchesDueToQuality -= n3[i4(252)]), r3[i4(310)] -= n3[i4(342)], r3.bannedCount -= n3.bannedCount, r3[i4(340)] -= n3.unBannedCount, r3[i4(223)] -= n3[i4(223)], r3[i4(270)] = 0 == r3[i4(270)] ? r3[i4(270)] : r3[i4(270)] - n3[i4(401)], r3.maxPingTime = 0 == r3[i4(318)] ? r3[i4(318)] : r3[i4(318)] - n3[i4(293)], r3[i4(211)] -= n3[i4(286)](), r3[i4(353)] -= n3[i4(278)](), r3[i4(387)] = 0 == r3.minBandwidth ? r3[i4(387)] : r3.minBandwidth - n3.lowestSegmentBandwidth, r3[i4(212)] = 0 == r3[i4(212)] ? r3[i4(212)] : r3[i4(212)] - n3.highestSegmentBandwidth);
              const o3 = t4.isCodavel() ? i4(287) : t4[i4(229)];
              if (t4.isCodavel()) if (d2) {
                const e5 = new wi(o3, t4[i4(386)], false, t4[i4(283)], this[i4(337)](r3.downloadedBytes, (e6) => 0 != e6), this.takeIf(r3[i4(341)], (e6) => 0 != e6), this[i4(337)](r3[i4(375)], (e6) => 0 != e6), this[i4(337)](r3[i4(310)], (e6) => 0 != e6), this[i4(337)](r3[i4(212)], (e6) => 0 != e6), this[i4(337)](r3.minBandwidth, (e6) => 0 != e6), this[i4(337)](r3[i4(223)], (e6) => 0 != e6), this.takeIf(r3[i4(270)], (e6) => 0 != e6), this[i4(337)](r3.maxPingTime, (e6) => 0 != e6), this[i4(244)], this[i4(337)](r3[i4(211)], (e6) => 0 != e6), this.takeIf(r3[i4(353)], (e6) => 0 != e6), this[i4(337)](r3[i4(365)], (e6) => 0 != e6), this[i4(337)](r3[i4(301)], (e6) => 0 != e6), this[i4(337)](r3[i4(307)], (e6) => 0 != e6), r3[i4(408)], this.takeMin(r3.minResponseBytes), this[i4(412)](r3[i4(368)]), r3.samplesResponseBytes, r3[i4(297)], this.takeMin(r3[i4(381)]), this[i4(412)](r3[i4(314)]), r3[i4(294)], r3[i4(327)], this[i4(237)](r3.minNetworkLatency), this[i4(412)](r3.maxNetworkLatency), r3[i4(364)], r3[i4(405)], this.takeMin(r3[i4(243)]), this[i4(412)](r3.maxThroughput), r3[i4(298)], this[i4(337)](r3[i4(362)], (e6) => 0 != e6), this[i4(337)](r3.http_2XX, (e6) => 0 != e6), this[i4(337)](r3[i4(326)], (e6) => 0 != e6), this.takeIf(r3[i4(245)], (e6) => 0 != e6), this.takeIf(r3[i4(191)], (e6) => 0 != e6), void 0, void 0, this.takeIf(r3[i4(378)], (e6) => 0 != e6), this.takeIf(r3[i4(348)], (e6) => 0 != e6), void 0, void 0, void 0, void 0, void 0, void 0, void 0, t4.banned, this[i4(337)](r3[i4(238)], (e6) => 0 != e6), this[i4(337)](r3.unbannedCount, (e6) => 0 != e6), this[i4(337)](r3[i4(267)], (e6) => 0 != e6), this[i4(337)](r3[i4(272)], (e6) => 0 != e6), this[i4(337)](r3[i4(296)], (e6) => 0 != e6), this.takeIf(r3.switchesDueToQuality, (e6) => 0 != e6), r3[i4(221)], r3.unbannedTime);
                a3[i4(266)](t4[i4(232)], e5), this[i4(324)].set(t4[i4(232)], s4);
              } else {
                let e5 = 0;
                null != this[i4(214)].CDNLoader[i4(376)] && (e5 = null != this.lastReportedCodavelBanCount ? this[i4(214)][i4(329)][i4(376)] - this.lastReportedCodavelBanCount : this[i4(214)][i4(329)][i4(376)]);
                let n4 = 0;
                null != this[i4(214)][i4(329)][i4(262)] && (n4 = null != this[i4(407)] ? this[i4(214)][i4(329)][i4(262)] - this[i4(407)] : this[i4(214)].CDNLoader.codavelUnbanCount);
                let c3 = 0;
                null != this[i4(214)][i4(329)][i4(258)] && (c3 = null != this.lastReportedCodavelBanTime ? this[i4(214)][i4(329)][i4(258)] - this[i4(357)] : this[i4(214)][i4(329)][i4(258)]);
                let l3 = 0;
                null != this[i4(214)].CDNLoader[i4(247)] && (l3 = null != this[i4(268)] ? this[i4(214)][i4(329)][i4(247)] - this[i4(268)] : this[i4(214)][i4(329)].codavelUnbanTime);
                let u3 = 0;
                null != this[i4(214)][i4(329)].codavelSwitches && (u3 = null != this.lastReportedCodavelSwitches ? this[i4(214)][i4(329)].codavelSwitches - this[i4(251)] : this[i4(214)][i4(329)][i4(224)]);
                let h3 = 0;
                null != this[i4(214)][i4(329)][i4(306)] && (h3 = null != this[i4(228)] ? this.loader.CDNLoader.codavelSwitchesDueToQuality - this.lastReportedCodavelSwitchesDueToQuality : this.loader[i4(329)][i4(306)]);
                let p3 = 0;
                null != this[i4(214)].CDNLoader.codavelSwitchesDueToConnectivity && (p3 = null != this.lastReportedCodavelSwitchesDueToConnectivity ? this.loader.CDNLoader[i4(209)] - this[i4(393)] : this[i4(214)][i4(329)][i4(209)]);
                let g2 = 0;
                null != this[i4(214)].CDNLoader.codavelSwitchesDueToErrors && (g2 = null != this[i4(274)] ? this[i4(214)][i4(329)][i4(233)] - this.lastReportedCodavelSwitchesDueToErrors : this.loader.CDNLoader[i4(233)]);
                const f2 = new wi(o3, t4[i4(386)], false, t4[i4(283)], this[i4(337)](r3[i4(346)], (e6) => 0 != e6), this.takeIf(r3[i4(341)], (e6) => 0 != e6), this[i4(337)](r3.totalFailures, (e6) => 0 != e6), this[i4(337)](r3[i4(310)], (e6) => 0 != e6), this[i4(337)](r3[i4(212)], (e6) => 0 != e6), this[i4(337)](r3[i4(387)], (e6) => 0 != e6), this[i4(337)](r3[i4(223)], (e6) => 0 != e6), this[i4(337)](r3[i4(270)], (e6) => 0 != e6), this[i4(337)](r3.maxPingTime, (e6) => 0 != e6), this.resource, this[i4(337)](r3[i4(211)], (e6) => 0 != e6), this[i4(337)](r3[i4(353)], (e6) => 0 != e6), this.takeIf(r3[i4(365)], (e6) => 0 != e6), this[i4(337)](r3[i4(301)], (e6) => 0 != e6), this[i4(337)](r3[i4(307)], (e6) => 0 != e6), r3[i4(408)], this[i4(237)](r3[i4(323)]), this[i4(412)](r3[i4(368)]), r3[i4(292)], r3.sumResponseTime, this[i4(237)](r3[i4(381)]), this[i4(412)](r3.maxResponseTime), r3.samplesResponseTime, r3.sumNetworkLatency, this[i4(237)](r3[i4(311)]), this[i4(412)](r3.maxNetworkLatency), r3[i4(364)], r3[i4(405)], this[i4(237)](r3.minThroughput), this[i4(412)](r3[i4(195)]), r3[i4(298)], this[i4(337)](r3.http_1XX, (e6) => 0 != e6), this[i4(337)](r3[i4(261)], (e6) => 0 != e6), this[i4(337)](r3[i4(326)], (e6) => 0 != e6), this[i4(337)](r3[i4(245)], (e6) => 0 != e6), this.takeIf(r3[i4(191)], (e6) => 0 != e6), l3, c3, this.takeIf(r3[i4(378)], (e6) => 0 != e6), this.takeIf(r3[i4(348)], (e6) => 0 != e6), this[i4(337)](u3, (e6) => 0 != e6), this[i4(337)](p3, (e6) => 0 != e6), this.takeIf(g2, (e6) => 0 != e6), this[i4(337)](h3, (e6) => 0 != e6), this.loader[i4(329)].codavelAllBanned, this[i4(337)](e5, (e6) => 0 != e6), this.takeIf(n4, (e6) => 0 != e6), t4[i4(403)], this[i4(337)](r3[i4(238)], (e6) => 0 != e6), this[i4(337)](r3[i4(340)], (e6) => 0 != e6), this[i4(337)](r3[i4(267)], (e6) => 0 != e6), this[i4(337)](r3[i4(272)], (e6) => 0 != e6), this.takeIf(r3[i4(296)], (e6) => 0 != e6), this.takeIf(r3[i4(252)], (e6) => 0 != e6), r3[i4(221)], r3.unbannedTime);
                a3[i4(266)](t4[i4(232)], f2), this[i4(324)].set(t4.name, s4), d2 = true;
              }
              else {
                const e5 = new wi(o3, t4[i4(386)], false, t4[i4(283)], this[i4(337)](r3[i4(346)], (e6) => 0 != e6), this.takeIf(r3[i4(341)], (e6) => 0 != e6), this[i4(337)](r3[i4(375)], (e6) => 0 != e6), this[i4(337)](r3[i4(310)], (e6) => 0 != e6), this[i4(337)](r3[i4(212)], (e6) => 0 != e6), this[i4(337)](r3[i4(387)], (e6) => 0 != e6), this[i4(337)](r3[i4(223)], (e6) => 0 != e6), this[i4(337)](r3[i4(270)], (e6) => 0 != e6), this.takeIf(r3[i4(318)], (e6) => 0 != e6), this[i4(244)], this[i4(337)](r3[i4(211)], (e6) => 0 != e6), this[i4(337)](r3.cacheMiss, (e6) => 0 != e6), this[i4(337)](r3[i4(365)], (e6) => 0 != e6), this[i4(337)](r3[i4(301)], (e6) => 0 != e6), this.takeIf(r3.videoTime, (e6) => 0 != e6), r3[i4(408)], this.takeMin(r3.minResponseBytes), this[i4(412)](r3[i4(368)]), r3[i4(292)], r3.sumResponseTime, this[i4(237)](r3[i4(381)]), this.takeMax(r3[i4(314)]), r3[i4(294)], r3[i4(327)], this.takeMin(r3.minNetworkLatency), this[i4(412)](r3.maxNetworkLatency), r3[i4(364)], r3[i4(405)], this.takeMin(r3[i4(243)]), this[i4(412)](r3[i4(195)]), r3[i4(298)], this[i4(337)](r3[i4(362)], (e6) => 0 != e6), this[i4(337)](r3[i4(261)], (e6) => 0 != e6), this[i4(337)](r3[i4(326)], (e6) => 0 != e6), this.takeIf(r3.http_4XX, (e6) => 0 != e6), this[i4(337)](r3[i4(191)], (e6) => 0 != e6), r3[i4(259)], r3[i4(221)], this[i4(337)](r3[i4(378)], (e6) => 0 != e6), this[i4(337)](r3[i4(348)], (e6) => 0 != e6), this.takeIf(r3[i4(267)], (e6) => 0 != e6), this[i4(337)](r3[i4(272)], (e6) => 0 != e6), this.takeIf(r3[i4(296)], (e6) => 0 != e6), this[i4(337)](r3[i4(252)], (e6) => 0 != e6), t4[i4(403)], this[i4(337)](r3.bannedCount, (e6) => 0 != e6), this[i4(337)](r3.unbannedCount, (e6) => 0 != e6));
                a3[i4(266)](t4.name, e5), this[i4(324)][i4(266)](t4[i4(232)], s4);
              }
            }), this[e4(214)].P2PLoader[e4(271)]()) {
              const t4 = this[e4(214)][e4(242)][e4(208)](), i4 = this[e4(210)][e4(205)]("P2P");
              c2 += t4[e4(254)] || 0, l2 += t4[e4(219)] || 0;
              const s4 = { downloadedBytes: t4[e4(346)], downloadedChunks: t4.downloadedSegments, errors: t4.failedRequests[e4(343)], millis: t4[e4(342)], maxBandwidth: t4[e4(212)], minBandwidth: t4.minBandwidth === Number[e4(380)] ? 0 : t4[e4(387)], avgPingTime: t4[e4(223)], minPingTime: t4.minPingTime === Number[e4(380)] ? 0 : t4[e4(270)], maxPingTime: t4[e4(318)], downloadMillisVideo: t4[e4(234)], downloadBytesVideo: t4.downloadBytesVideo, downloadChunksVideo: t4[e4(321)], uploadedBytes: t4[e4(280)], uploadedChunks: t4.uploadedChunks, uploadedTime: t4[e4(370)], lateUploadedChunks: t4[e4(276)], lateUploadedBytes: t4[e4(299)], lateDownloadedBytes: t4[e4(302)], missedDownloadedChunks: t4[e4(204)][e4(344)], timeoutErrors: t4[e4(204)][e4(300)], otherErrors: t4[e4(204)][e4(203)], activePeers: t4[e4(333)], totalPeers: t4.totalPeers, sumResponseBytes: t4[e4(408)], minResponseBytes: t4.minResponseBytes, maxResponseBytes: t4[e4(368)], samplesResponseBytes: t4.samplesResponseBytes, sumResponseTime: t4.sumResponseTime, minResponseTime: t4[e4(381)], maxResponseTime: t4[e4(314)], samplesResponseTime: t4[e4(294)], sumNetworkLatency: t4[e4(327)], minNetworkLatency: t4[e4(311)], maxNetworkLatency: t4.maxNetworkLatency, samplesNetworkLatency: t4[e4(364)], sumThroughput: t4[e4(405)], minThroughput: t4[e4(243)], maxThroughput: t4[e4(195)], samplesThroughput: t4[e4(298)], peersAvailable: t4[e4(325)], minPeersAvailable: t4[e4(395)], maxPeersAvailable: t4[e4(373)], peersUsed: t4.peersUsed, peersParallelUsed: t4.peersParallelUsed, minPeersParallelUsed: t4[e4(400)], maxPeersParallelUsed: t4[e4(277)], peerDiscoveryTime: t4[e4(383)], peerConnectionTime: t4[e4(317)] };
              i4 && (s4[e4(346)] -= i4.downloadedBytes, s4[e4(341)] -= i4[e4(332)], s4[e4(374)] -= i4[e4(204)].total, s4[e4(310)] -= i4[e4(342)], s4.maxBandwidth = 0 == s4[e4(212)] ? s4[e4(212)] : s4[e4(212)] - i4[e4(212)], s4.minBandwidth = 0 == s4[e4(387)] ? s4.minBandwidth : s4[e4(387)] - i4[e4(387)], s4[e4(223)] -= i4[e4(223)], s4[e4(270)] = 0 == s4[e4(270)] ? s4[e4(270)] : s4[e4(270)] - i4[e4(270)], s4.maxPingTime = 0 == s4[e4(318)] ? s4[e4(318)] : s4.maxPingTime - i4.maxPingTime, s4[e4(270)] -= i4[e4(270)], s4[e4(318)] -= i4[e4(318)], s4[e4(234)] -= i4.downloadMillisVideo, s4.downloadBytesVideo -= i4[e4(196)], s4[e4(321)] -= i4[e4(321)], s4.uploadedBytes -= i4[e4(280)], s4[e4(215)] -= i4.uploadedChunks, s4[e4(370)] -= i4.uploadedTime, s4[e4(319)] -= i4[e4(276)], s4[e4(417)] -= i4[e4(299)], s4[e4(225)] -= i4[e4(302)], s4[e4(240)] -= i4[e4(204)][e4(344)], s4[e4(379)] -= i4[e4(204)][e4(300)], s4[e4(290)] -= i4[e4(204)][e4(203)], s4[e4(333)] -= i4[e4(333)], s4.totalPeers -= i4.totalPeers, null != s4[e4(325)] && null != i4[e4(325)] && (s4[e4(325)] -= i4[e4(325)]), null != s4[e4(192)] && null != i4[e4(192)] && (s4[e4(192)] -= i4.peersUsed), null != s4[e4(304)] && null != i4.peersParallelUsed && (s4[e4(304)] -= i4.peersParallelUsed), null != s4[e4(383)] && null != i4.peerDiscoveryTime && (s4[e4(383)] -= i4[e4(383)]), null != s4[e4(317)] && null != i4[e4(317)] && (s4[e4(317)] -= i4.peerConnectionTime));
              const n3 = new Pi(e4(246), "P2P", true, this[e4(337)](s4[e4(346)], (e5) => 0 != e5), this[e4(337)](s4[e4(341)], (e5) => 0 != e5), this[e4(337)](s4[e4(374)], (e5) => 0 != e5), this.takeIf(s4[e4(310)], (e5) => 0 != e5), this.takeIf(s4[e4(212)], (e5) => 0 != e5), this[e4(337)](s4[e4(387)], (e5) => 0 != e5), this[e4(337)](s4[e4(223)], (e5) => 0 != e5), this.takeIf(s4[e4(270)], (e5) => 0 != e5), this.takeIf(s4[e4(318)], (e5) => 0 != e5), this[e4(244)], this[e4(337)](s4.downloadBytesVideo, (e5) => 0 != e5), this[e4(337)](s4[e4(321)], (e5) => 0 != e5), this[e4(337)](s4[e4(234)], (e5) => 0 != e5), this[e4(337)](s4[e4(280)], (e5) => 0 != e5), this[e4(337)](s4[e4(215)], (e5) => 0 != e5), this[e4(337)](s4[e4(370)], (e5) => 0 != e5), this[e4(337)](s4[e4(319)], (e5) => 0 != e5), this[e4(337)](s4[e4(417)], (e5) => 0 != e5), this[e4(337)](s4.lateDownloadedBytes, (e5) => 0 != e5), this[e4(337)](s4.missedDownloadedChunks, (e5) => 0 != e5), this[e4(337)](s4.timeoutErrors, (e5) => 0 != e5), this.takeIf(s4[e4(290)], (e5) => 0 != e5), this[e4(337)](s4[e4(333)], (e5) => 0 != e5), this[e4(337)](s4[e4(249)], (e5) => 0 != e5), s4.sumResponseBytes, s4.minResponseBytes, s4[e4(368)], s4[e4(292)], s4[e4(297)], s4.minResponseTime, s4[e4(314)], s4[e4(294)], s4.sumNetworkLatency, s4.minNetworkLatency, s4[e4(282)], s4.samplesNetworkLatency, s4[e4(405)], s4[e4(243)], s4.maxThroughput, s4[e4(298)], this[e4(337)](s4[e4(325)], (e5) => 0 != e5), this.takeMax(s4[e4(373)]), this[e4(237)](s4[e4(395)]), this[e4(337)](s4[e4(192)], (e5) => 0 != e5), this[e4(337)](s4.peersParallelUsed, (e5) => 0 != e5), this.takeMax(s4[e4(277)]), this[e4(237)](s4.minPeersParallelUsed), this[e4(337)](s4[e4(383)], (e5) => 0 != e5), this[e4(337)](s4[e4(317)], (e5) => 0 != e5));
              a3[e4(266)](e4(246), n3), this.lastP2pStats[e4(266)](e4(246), t4);
            }
            const u2 = {};
            a3[e4(351)]((e5, t4) => {
              u2[t4] = e5;
            });
            const h2 = l2 > 0 ? 8 * c2 * 1e3 / l2 : 0;
            let p2;
            if (t3.default[e4(218)]()[e4(404)](Re.default[e4(350)][e4(372)], Re.default[e4(360)][e4(193)], c2), t3.default[e4(218)]().registerCommonVariable(Re.default.Products[e4(372)], Re.default[e4(360)].BALANCER_BITRATE, h2), this[e4(214)][e4(329)].processedApiCall && (p2 = new Ri(this[e4(214)][e4(329)][e4(382)], this[e4(214)][e4(329)].apiCallResponses, void 0 !== this[e4(214)][e4(329)][e4(355)] ? Math[e4(248)](this.loader[e4(329)].minApiCallResponseTime) : void 0, void 0 !== this[e4(214)][e4(329)][e4(366)] ? Math.trunc(this[e4(214)].CDNLoader.avgApiCallResponseTime) : void 0, void 0 !== this.loader[e4(329)].maxApiCallResponseTime ? Math[e4(248)](this.loader.CDNLoader[e4(369)]) : void 0, this[e4(214)][e4(329)][e4(385)](), this[e4(214)].CDNLoader.getIsLive(), this.token, this[e4(214)][e4(329)][e4(358)](), e4(260), this[e4(214)][e4(329)][e4(416)], this.loader[e4(329)][e4(198)], this[e4(214)][e4(329)][e4(279)], this[e4(214)][e4(329)][e4(241)], this.loader[e4(329)][e4(414)](), this[e4(214)][e4(329)][e4(202)])), o2[e4(351)]((t4) => {
              t4[e4(394)]();
            }), this.loader[e4(242)].isEnabled() && this[e4(214)].P2PLoader.resetOnPing(), this.loader[e4(329)][e4(394)](), n2.default[e4(363)](r2.BalancerTag, e4(389) + JSON[e4(220)](u2)), a3[e4(222)] > 0) return this.reportRequest(this[e4(390)], this.accountCode, this[e4(201)], this[e4(244)], JSON[e4(220)](u2), p2);
          }
        } catch (i3) {
        }
      }
      [Li(255)](e4) {
        const t4 = Li;
        return Object[t4(303)](e4)[t4(239)]((t5) => 0 != e4[t5]);
      }
      [Li(337)](e4, t4) {
        return void 0 !== e4 && t4(e4) ? e4 : void 0;
      }
      takeMin(e4) {
        return void 0 !== e4 ? e4 : Number[Li(380)];
      }
      takeMax(e4) {
        return void 0 !== e4 ? e4 : Number[Li(391)];
      }
      [Li(309)](e4, i3, s3, n3, r3, a3) {
        const o2 = Li;
        if ("" == r3 || "{}" == r3) return;
        let c2 = {};
        return c2 = null != a3 ? { timemark: (/* @__PURE__ */ new Date())[o2(197)](), code: t3.default.getInstance()[o2(359)]() ? t3.default.getInstance()[o2(413)]() : e4, sessionRoot: t3.default[o2(218)]()[o2(312)](), v: t3.default[o2(354)]()[o2(339)](o2(263))[0], pluginVersion: t3.default[o2(354)](), pingTime: t3.default[o2(218)]()[o2(226)]().getPingTime(), token: e4, accountCode: i3, profileName: s3, data: r3, api_errors: a3[o2(382)], api_responses: a3[o2(345)], api_min_response_time: a3[o2(194)], api_avg_response_time: a3[o2(334)], api_max_response_time: a3[o2(334)], bucket: a3[o2(406)], is_live: a3[o2(295)], video_id: a3[o2(371)], force_decision: a3.forceDecision, request_platform: a3.requestPlatform, p2p_available: a3.p2pAvailable, bolina_available: a3[o2(198)], active_switching_priority: a3[o2(279)], priority_cdn: a3[o2(241)], chunk_duration: a3[o2(313)], announced_cdns: a3[o2(202)] } : { timemark: (/* @__PURE__ */ new Date())[o2(197)](), code: t3.default[o2(218)]().isUsingLegacy() ? t3.default[o2(218)]()[o2(413)]() : e4, sessionRoot: t3.default[o2(218)]()[o2(312)](), v: t3.default[o2(354)]()[o2(339)](o2(263))[0], pingTime: t3.default[o2(218)]().getFastDataService()[o2(396)](), token: e4, accountCode: i3, profileName: s3, data: r3 }, c2;
      }
    }
    const ki = { randomUUID: "undefined" != typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto) };
    let xi;
    const Mi = new Uint8Array(16);
    function Ui() {
      if (!xi && (xi = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto), !xi)) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
      return xi(Mi);
    }
    const Vi = [];
    for (let i3 = 0; i3 < 256; ++i3) Vi.push((i3 + 256).toString(16).slice(1));
    const qi = function(e4, t4, i3) {
      if (ki.randomUUID && !t4 && !e4) return ki.randomUUID();
      const s3 = (e4 = e4 || {}).random || (e4.rng || Ui)();
      return s3[6] = 15 & s3[6] | 64, s3[8] = 63 & s3[8] | 128, (function(e5, t5 = 0) {
        return Vi[e5[t5 + 0]] + Vi[e5[t5 + 1]] + Vi[e5[t5 + 2]] + Vi[e5[t5 + 3]] + "-" + Vi[e5[t5 + 4]] + Vi[e5[t5 + 5]] + "-" + Vi[e5[t5 + 6]] + Vi[e5[t5 + 7]] + "-" + Vi[e5[t5 + 8]] + Vi[e5[t5 + 9]] + "-" + Vi[e5[t5 + 10]] + Vi[e5[t5 + 11]] + Vi[e5[t5 + 12]] + Vi[e5[t5 + 13]] + Vi[e5[t5 + 14]] + Vi[e5[t5 + 15]];
      })(s3);
    }, Fi = Hi;
    function Xi() {
      const e4 = ["Content-Length", "apply", "isLive", "getCommonVariable", "onProcessSegmentFail", "verbose", "triedP2P", "_segments", "targetDuration", "Products", "authData", "303692DEtfPZ", "SEGMENT FAILED WITH STATUS ", "isAudio", "delete", "updateTime", "P2P", "enableCDN will be deprecated use setActive instead.", "readTimeoutMilliseconds", "jwtAuthType", "processSegment", "93788wuHFPH", "errorEM", "8fCZJIY", "setActive", "setManifestResource", "678411UAjnBq", "duration", "Segment request failed, no more retries ", "updateUrl", "isDev", "cdnName", "trunc", "response", " for ", "disable", "random", "currentRenditionPos", "status", "removeActiveSegment", "_accountCode", "push", "5CtvZtX", "downloadAvgBw", "failed", "AnalyticsVariables", "pathname", "bucketName", "1877547oGYxwK", "493744gwUrPu", "loadEM", "getMaxBandwidth", "updateData", "downloadMillis", "retries", "signManifestUsingApi", "setMaxBandwidth", "39JXCUQb", "VIEW_CODE", "balanceManifests", "error", "crypto.getRandomValues() not available. Falling back to Math.random-based UUID", "host", "loadCDNBalancerData", "clean", "bandwidth", "resource", "jwtToken", "onProgress", "options", "warn", "toString", "6403130owkMDn", "isMedia", "statsReportBusinessObject", "getSegment", "totalDownloadedBytes", "enable", "reportTime", "timeBetweenBurstsMilliseconds", "download", "downloadedBytes", "allowSpecialDelimitersInUrl", "rendition", "loadEndEM", "Success", "DeviceVariables", "newDownloadedSegment", "Fail", "replace", "downloadedSegments", "uuid", "stringify", "updateCDNStatsOnSuccess", "storage", "isEnabled", "getResponseHeader", "timeBetweenHeads", "requestReadTimeout", "getInstance", "segmentsMap", "_resource", "realBodySize", "onSuccess", "debug", "DEVICE_ANALYTICS", "getReportInterval", "hasOwnProperty", "then", "camelToSnake", "onProcessSegmentSuccess", "progressEM", "isManifest", "data", "P2PLoader", "done", "loadStartEM", "getStats", "bandwidthPosition", "useP2P", "set", " -> ", "totalBandwidth", "loadBalancerData", "dynamicRules", "profileName", "length", "_options", "byteLength", "1265538pVopHW", "d1.npaw.com", "setMaxBandwith", "size", "_balancerBusinessObject", "route", "off", "storeSegment", "timeout", "updateProgressStats", "CDNLoader", "now", "Detected rendition -> ", "url", "getFastDataSessionToken", "limit", "getVideoRenditions", "total", "request", "getIsEnabled", "readyStateChangeEM", "apiHost", "forceDecisionCall", "abort"];
      return (Xi = function() {
        return e4;
      })();
    }
    function Hi(e4, t4) {
      return e4 -= 445, Xi()[e4];
    }
    !(function(e4) {
      const t4 = Hi, i3 = e4();
      for (; ; ) try {
        if (260601 == -parseInt(t4(581)) / 1 + parseInt(t4(466)) / 2 + -parseInt(t4(474)) / 3 * (parseInt(t4(591)) / 4) + parseInt(t4(459)) / 5 * (-parseInt(t4(546)) / 6) + parseInt(t4(465)) / 7 + parseInt(t4(593)) / 8 * (-parseInt(t4(596)) / 9) + parseInt(t4(489)) / 10) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(Xi);
    class Gi {
      constructor(e4, t4, i3) {
        const s3 = Hi;
        this[s3(577)] = /* @__PURE__ */ new Map(), this[s3(517)] = /* @__PURE__ */ new Map(), this[s3(512)] = true, this[s3(457)] = e4, this._options = t4, this[s3(518)] = new hi(), this[s3(511)] = new qe(this), this[s3(567)] = i3, this[s3(544)][s3(514)] && this[s3(544)].timeBetweenHeads >= 1e3 && (I[s3(496)] = this[s3(544)][s3(514)]), this[s3(531)] = new ye(this[s3(457)], t4, this[s3(511)]), this[s3(556)] = new xe(t4, this[s3(518)], this.P2PLoader, this.apiHost), this.statsReportBusinessObject = Bi[s3(516)](this), Pe[s3(516)](this), ge[s3(516)](this[s3(531)]), this[s3(508)] = (() => {
          const e5 = Hi;
          try {
            return qi();
          } catch (t5) {
            return n2.default[e5(487)](r2.BalancerTag, e5(478), t5), (() => {
              const e6 = Hi;
              return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx"[e6(506)](/[xy]/g, (t6) => {
                const i4 = e6, s4 = 16 * Math[i4(453)]() | 0;
                return ("x" === t6 ? s4 : 3 & s4 | 8)[i4(488)](16);
              });
            })();
          }
        })();
        const a3 = new yi(this, null == t4 ? void 0 : t4[s3(589)], null == t4 ? void 0 : t4[s3(484)]);
        this._balancerBusinessObject = a3, (t4[s3(568)] || t4.signManifestUsingApi) && this[s3(480)](true);
      }
      [Fi(523)]() {
        const e4 = Fi;
        return !this[e4(544)].reportTime || this[e4(544)].reportTime < 1 ? 5 : this._options[e4(495)];
      }
      camelToSnake(e4) {
        const t4 = Fi, i3 = {};
        for (const s3 in e4) e4[t4(524)](s3) && (i3[s3[t4(506)](/([A-Z])/g, "_$1").toLowerCase()] = e4[s3]);
        return i3;
      }
      loadCDNBalancerData(e4) {
        const i3 = Fi;
        var s3, n3, r3, a3, o2, c2, l2, d2, u2, h2;
        const p2 = this._options[i3(541)] ? JSON[i3(509)](this[i3(526)](this[i3(544)].dynamicRules)) : "", g2 = t3.default.getInstance()[i3(573)](Re.default[i3(579)][i3(522)], Re.default[i3(503)].APP_ANALYTICS_DEVICE_STRING) || "";
        null != e4 && e4 && this[i3(550)][i3(540)](this[i3(457)], "/", null !== (s3 = this[i3(544)][i3(572)]) && void 0 !== s3 && s3, null !== (n3 = this._options[i3(585)]) && void 0 !== n3 ? n3 : 0, null !== (r3 = this._options[i3(521)]) && void 0 !== r3 && r3, null !== (a3 = this._options.isDev) && void 0 !== a3 && a3, null !== (o2 = this._options.signManifestUsingApi) && void 0 !== o2 && o2, this._options[i3(542)], this[i3(544)][i3(464)], this[i3(544)].host, p2, g2, this[i3(544)][i3(580)]), this[i3(544)].resource && "" != this[i3(544)][i3(483)] && this[i3(550)][i3(540)](this._accountCode, this[i3(544)][i3(483)], null !== (c2 = this._options[i3(572)]) && void 0 !== c2 && c2, null !== (l2 = this[i3(544)][i3(585)]) && void 0 !== l2 ? l2 : 0, null !== (d2 = this[i3(544)][i3(521)]) && void 0 !== d2 && d2, null !== (u2 = this[i3(544)][i3(447)]) && void 0 !== u2 && u2, null !== (h2 = this[i3(544)][i3(472)]) && void 0 !== h2 && h2, this._options.profileName, this[i3(544)].bucketName, this[i3(544)][i3(479)], p2, g2, this[i3(544)][i3(580)]);
      }
      [Fi(590)](e4, i3, s3, a3, o2 = _[Fi(471)], c2 = false, d2) {
        const u2 = Fi, h2 = L[u2(490)](e4.pathname), p2 = !h2 && L.isManifest(e4[u2(463)], this[u2(544)][u2(499)]), g2 = this[u2(531)][u2(512)]() && h2;
        n2.default[u2(575)](r2.BalancerTag, "P2P PATH FOR ID " + e4[u2(463)]);
        const f2 = new di(e4.pathname, e4.href, this[u2(518)], a3, o2, g2, c2);
        if (f2[u2(497)] = i3, f2.headers = a3, this[u2(577)][u2(537)](f2.id, f2), !p2) {
          const t4 = this._resource.getRendition(e4.pathname);
          null != t4 && (n2.default[u2(575)](r2.BalancerTag, u2(558) + t4[u2(482)] + " " + (null == t4 ? void 0 : t4[u2(535)]) + " isAudio " + t4[u2(583)] + u2(451) + e4), f2[u2(597)] = t4[u2(578)], f2[u2(500)] = t4, !t4[u2(583)] && (this[u2(556)].currentRenditionBandwidth = t4.bandwidth, this[u2(556)][u2(454)] = t4[u2(535)] + 1, this[u2(556)].renditionCount = this[u2(518)][u2(562)]()[u2(549)]));
        }
        this[u2(518)] && this[u2(518)][u2(481)]();
        const m2 = t3.default[u2(516)]()[u2(573)](Re.default[u2(579)].VIDEO_ANALYTICS, Re.default[u2(462)][u2(475)]);
        let v2 = t3.default[u2(516)]()[u2(560)]() + (m2 ? "_" + m2 : "");
        !v2 && (v2 = this[u2(508)]), this[u2(491)][u2(469)](u2(547), v2, this._accountCode, this._options[u2(542)], e4.toString()), f2[u2(529)] = p2, f2[u2(490)] = h2, i3 && (f2.on(l[u2(502)], (e5) => {
          return t4 = this, n3 = function* () {
            this[u2(527)](f2), s3[0](f2);
          }, new ((i4 = void 0) || (i4 = Promise))(function(e6, s4) {
            function r3(e7) {
              try {
                o3(n3.next(e7));
              } catch (t5) {
                s4(t5);
              }
            }
            function a4(e7) {
              try {
                o3(n3.throw(e7));
              } catch (t5) {
                s4(t5);
              }
            }
            function o3(t5) {
              const s5 = Hi;
              var n4;
              t5[s5(532)] ? e6(t5.value) : (n4 = t5.value, n4 instanceof i4 ? n4 : new i4(function(e7) {
                e7(n4);
              }))[s5(525)](r3, a4);
            }
            o3((n3 = n3[Hi(571)](t4, [])).next());
          });
          var t4, i4, n3;
        }), f2.on(l.Fail, (e5) => {
          const t4 = u2;
          this[t4(574)](f2, true), 0 == f2.retries && s3[t4(543)] > 1 && s3[1](), n2.default[t4(477)](r2.BalancerTag, t4(445) + f2[t4(551)]);
        }));
        const y2 = this[u2(556)][u2(446)](f2);
        return f2[u2(529)] && this[u2(544)][u2(476)] && (f2[u2(559)] = null != y2 ? y2 : f2[u2(559)]), "P2P" !== y2 ? this.CDNLoader.getActiveRequests().set(f2.id, f2) : (f2[u2(448)] = u2(586), f2.cdnProvider = u2(586), this[u2(531)][u2(564)](f2, void 0)), f2.startTime = Date[u2(557)](), f2;
      }
      [Fi(574)](e4, t4) {
        const i3 = Fi, s3 = e4[i3(448)];
        e4[i3(461)] = true, this[i3(556)].updateCDNStatsOnFailure(s3, e4), e4[i3(576)] && 1 == e4.useP2P && (e4[i3(536)] = false, this[i3(556)][i3(446)](e4));
      }
      [Fi(527)](e4) {
        const t4 = Fi;
        Pe[t4(516)]()[t4(504)](e4), ge.getInstance()[t4(504)](e4), e4[t4(552)](l[t4(502)]), e4[t4(552)](l[t4(505)]);
        const i3 = this.CDNLoader[t4(468)](e4[t4(448)]);
        i3 > 0 && new Ei()[t4(561)](i3, e4), this[t4(556)][t4(510)](e4), this[t4(556)][t4(456)](e4), this.P2PLoader[t4(512)]() && e4[t4(490)] && !this[t4(531)].getSegment(e4) && this.P2PLoader.storeSegment(e4), this[t4(577)][t4(584)](e4.id);
      }
      enableCDN(e4, t4) {
        const i3 = Fi;
        return n2.default.warn(r2.BalancerTag, i3(587)), this[i3(594)](e4, t4);
      }
      setActive(e4, t4) {
        const i3 = Fi;
        return "P2P" === e4 ? (t4 ? this[i3(531)][i3(494)]() : this[i3(531)][i3(452)](), true) : this[i3(556)].changeStatusCDN(e4, t4);
      }
      [Fi(548)](e4, t4) {
        const i3 = Fi;
        return "P2P" !== e4 && (this[i3(556)][i3(473)](e4, t4) || false);
      }
      onAbort(e4, t4) {
        const i3 = Fi;
        t4 && !t4[i3(461)] && t4[i3(554)] && (n2.default.debug(r2.BalancerTag, "Request was canceled due a timeout -> " + t4[i3(559)]), this[i3(574)](t4, false));
      }
      [Fi(467)](e4, t4, i3) {
      }
      [Fi(533)](e4, t4, i3) {
        const s3 = Fi;
        null != t4 && i3.total > 0 && this[s3(531)][s3(512)]() && t4[s3(490)] && !this[s3(531)][s3(492)](t4) && e4[s3(450)] && e4[s3(450)].byteLength && e4.response[s3(545)] > 0 && (t4[s3(530)] = e4.response, t4[s3(519)] = i3[s3(563)], this[s3(531)].storeSegment(t4));
      }
      [Fi(528)](e4, t4, i3) {
        const s3 = Fi;
        null != t4 && (this[s3(531)].isEnabled() && t4[s3(490)] && !this[s3(531)][s3(492)](t4) && e4.response && e4.response[s3(545)] && e4[s3(450)][s3(545)] > 0 && (n2.default[s3(521)](r2.BalancerTag, "the status is -> " + e4[s3(455)]), t4[s3(530)] = e4.response, i3[s3(563)] > 0 && (t4[s3(519)] = i3[s3(563)]), this[s3(531)][s3(553)](t4)), t4[s3(485)](e4, i3), this[s3(556)][s3(555)]());
      }
      [Fi(566)](e4, t4, i3) {
        const s3 = Fi;
        switch (e4.readyState) {
          case 2:
            t4 && !t4[s3(515)] && -1 !== _[s3(588)] && (t4[s3(515)] = setTimeout(() => this[s3(554)](e4, t4), _.readTimeoutMilliseconds));
            break;
          case 4:
            if (null != t4) {
              if (clearTimeout(t4[s3(515)]), delete t4[s3(515)], t4.statusCode = e4[s3(455)], e4[s3(455)] >= 200 && e4[s3(455)] < 400) {
                const n3 = t4[s3(520)](e4[s3(450)], e4[s3(513)](s3(570)) || "0", i3[s3(486)][s3(499)]);
                return t4[s3(529)] && i3[s3(595)](t4[s3(559)]), n3 ? this[s3(527)](t4) : this[s3(574)](t4, false), true;
              }
              return n2.default[s3(521)](r2.BalancerTag, s3(582) + e4[s3(455)] + s3(538) + t4.id), this.onProcessSegmentFail(t4, false), false;
            }
        }
        return true;
      }
      [Fi(554)](e4, t4) {
        const i3 = Fi;
        t4[i3(554)] = true, e4[i3(569)]();
      }
      [Fi(501)](e4, t4, i3) {
      }
      [Fi(592)](e4, t4, i3) {
      }
      [Fi(534)]() {
        const e4 = Fi, t4 = this[e4(556)][e4(534)](), i3 = this[e4(531)][e4(534)]();
        let s3 = false, n3 = 0;
        return i3 && this.P2PLoader && this[e4(556)][e4(534)]()[e4(493)] > 0 && (s3 = true, n3 = 8 * i3.downloadedBytes / (i3[e4(470)] / 1e3)), this.P2PLoader.isEnabled() && (t4.cdns[e4(458)]({ downloadedBytes: i3[e4(498)] || 0, downloadedChunks: i3[e4(507)] || 0, bandwidth: Math.trunc(n3 || 0), instantBandwidth: Math[e4(449)](0), lastInstantBandwidth: Math[e4(449)](0), peakBandwidth: Math[e4(449)](0), failures: 0, totalFailures: 0, retries: 0, downloadTime: i3.downloadMillis, provider: e4(586), profileName: e4(586), isActive: this[e4(531)][e4(512)](), ptb: 0, usedOnce: s3, hugeChunks: 0, firstHugeChunkSize: 0, lastChunksLapse: 0, maxBandwidth: 0, banned: false, lastBandwidth: 0, scoringBandwidth: 0 }), t4[e4(539)] = t4.totalBandwidth + (i3[e4(460)] || 0), t4.totalDownloadedBytes = t4[e4(493)] + (i3[e4(498)] || 0)), t4;
      }
      [Fi(494)]() {
        this.isEnabled = true;
      }
      [Fi(452)]() {
        this.isEnabled = false;
      }
      [Fi(565)]() {
        return this[Fi(512)];
      }
    }
    function ji() {
      const e4 = ["Fetching segment via P2P for -> ", "arraybuffer", "stopMonitor", "downloadedBytes", "throw", "setRequestHeader", "headers", "toString", "STREBOOS", "params", "loadstart", "resetP2PConnection", "MB(CDN/SB/P2P) ", " real size-> ", "call", "forceHttp", "simpleRequest", "getUploadedBytes", "getPeersAhead", "devHost", "defaultChunkDownloadTimeout", "disable", "p2pId", "getLoader", "isBitmovin", "P2P2 Download done -> ", "realBodySize", "_accountCode", "prototype", " peer version: ", "getRecommendedManifest", "next", "length", "P2P Error on event load event", "getUploadedUniqPeers", "Sending join to tracker due to new manifest", "size", "readyState", "P2P", "getActiveRequests", "loadEndEM", " peer id: ", "requestHeader", "Error processing segment for header: ", "dispatchEvent", "__awaiter", "?rnpaw=", "segmentsMap", "overrideMimeType", "ms id:", "loadend", "Error calling original setRequestHeader: ", "apiHost", "status", "235244JMLXez", "shift", "getVersion", "P2P Error on event load start", "map", "DONE", "isMedia", "getResponseHeader", "getId", "defineProperty", "origRes", "2251781NUilie", " peer version ", "media", "1392iYkUzP", "updateP2PId", "getPeers", "requestTimeoutMilliseconds", "&rnpaw=", "isDev", "cdnName", "debug", "getIp", "Range", "STREBOPX", "1675LKgxZQ", "isAudio", "isTheoplayer", "timeToFirstByte", "Destroying CDN Balancer", "responseHeader", "data", "P2P READY FOR ", "balanceAudio", "updateUrl", "GET", "balancer", "resource", "toFixed", "components", "216TlKESp", "useTheoplayer", "error", "readystatechange", "loadCDNBalancerData", "P2P Error on event ready state change", "getUploadRequestsFailed", "timeout", "CDNLoader", "response", "P2P DISPATCH LOAD START", "send", "isSubtitles", "pathname", "load", "getUploadRequests", "isAsync", "open", "isBalancerEnabledByFastData", "method", "manifest", "isManifest", "host", "ur: ", "getPeersNothing", "options", "33DQkrcx", "searchParams", "setOptions", "byteLength", "timeouts", "set", " ip: ", "214443KFEXLA", "addEventListener", "body", "responseType", "verbose", " TIME: ", "P2P Error on event load end", " downloaded through P2P. Size: ", "getSegment", "credentials", "cdns", "openAndSend", "allResponseHeader", "notice", "segment", "undefined", "FORCE", "P2PLoader", "then", "url", "startsWith", "provider", "now", "statusText", "7536zxouNt", "blob", "ms timeout: ", "Could not parse URL ", "P2P DISPATCH READY STATE", "split", "onreadystatechange", "string", " original -> ", "loader", "loadStartEM", " TIMEOUTS ", "isEnabled", "1864742SPTIcH", "5zJHwSR", "getPeersBehind", "kb ", "Error in simpleRequest: ", "peer", "peers: ", "includes", "request failed", "HTTP for -> ", "addInterceptor", "decisionCallWaitTime", "10kPHKyb", "getNewUrl", "join", "value", " byte length-> ", "processSegment", "getBitmovinSendHttpRequest", " peer id -> ", "getAllResponseHeaders", "abort", "lastDecisionTimestamp", "trim", "Error occurred for URL: ", "getStats", "isCdnBalancerSupported", "downloadedChunks", "destroy", "signManifestUsingApi", "elapsedTime", "retryBecauseNewHeaders", "readyStateChangeEM", "interceptors", "39806pUfJFY", "55018hLImwT", "Fetching segment via CDN for -> ", "responseURL", "getInstance"];
      return (ji = function() {
        return e4;
      })();
    }
    const Wi = Yi;
    function Yi(e4, t4) {
      return e4 -= 129, ji()[e4];
    }
    !(function(e4) {
      const t4 = Yi, i3 = e4();
      for (; ; ) try {
        if (425884 == -parseInt(t4(209)) / 1 * (-parseInt(t4(243)) / 2) + -parseInt(t4(164)) / 3 * (-parseInt(t4(301)) / 4) + parseInt(t4(326)) / 5 * (parseInt(t4(195)) / 6) + -parseInt(t4(312)) / 7 + parseInt(t4(138)) / 8 * (-parseInt(t4(171)) / 9) + parseInt(t4(220)) / 10 * (-parseInt(t4(208)) / 11) + parseInt(t4(315)) / 12 * (parseInt(t4(242)) / 13)) break;
        i3.push(i3.shift());
      } catch (s3) {
        i3.push(i3.shift());
      }
    })(ji);
    class zi extends j {
      constructor(e4, i3) {
        const s3 = Wi;
        var a3;
        super(), this[s3(207)] = true, this[s3(267)] = 0, this[s3(271)] = false, this[s3(328)] = false, this[s3(230)] = 0, this[s3(299)] = "gnsnpaw.com", this._accountCode = e4, this.options = new X(), this.loader = new Gi(this[s3(274)], this.options, this[s3(299)]), this[s3(241)] = new V(this);
        const o2 = t3.default[s3(246)]().getFastDataService()[s3(156)]();
        let c2;
        if (c2 = void 0 !== o2 ? o2 : !(!i3 || typeof (null === (a3 = i3.components) || void 0 === a3 ? void 0 : a3[s3(134)]) === s3(186)) && i3[s3(137)].balancer, !c2) return this[s3(207)] = false, this.loader.disable(), void this.loader.P2PLoader.disable();
        const l2 = this;
        this[s3(331)] = XMLHttpRequest[s3(275)][s3(308)], XMLHttpRequest.prototype[s3(308)] = function(e5) {
          const t4 = s3;
          return l2[t4(331)][t4(261)](this, e5);
        }, this.allResponseHeader = XMLHttpRequest[s3(275)][s3(228)], XMLHttpRequest[s3(275)][s3(228)] = function() {
          const e5 = s3;
          return l2[e5(183)][e5(261)](this);
        }, this[s3(229)] = XMLHttpRequest[s3(275)].abort, XMLHttpRequest[s3(275)][s3(229)] = function() {
          const e5 = s3, t4 = this[e5(185)];
          l2[e5(270)]().onAbort(this, t4), l2[e5(229)][e5(261)](this);
        }, this.overrideMimeType = XMLHttpRequest[s3(275)][s3(295)], XMLHttpRequest[s3(275)][s3(295)] = function(e5) {
          const t4 = s3;
          l2[t4(295)][t4(261)](this, e5);
        }, this[s3(289)] = XMLHttpRequest[s3(275)][s3(252)], XMLHttpRequest[s3(275)].setRequestHeader = function(e5, t4, ...i4) {
          const a4 = s3, o3 = this.segment;
          if (o3) try {
            o3[a4(253)][e5] = t4, o3.retryBecauseNewHeaders = 0 == o3.retryBecauseNewHeaders ? 1 : o3[a4(239)];
          } catch (c3) {
            n2.default[a4(140)](r2.BalancerTag, a4(290) + c3);
          }
          try {
            l2[a4(289)].call(this, e5, t4, ...i4);
          } catch (c3) {
            throw n2.default[a4(140)](r2.BalancerTag, a4(298) + c3), c3;
          }
        }, this[s3(149)] = XMLHttpRequest[s3(275)][s3(149)], XMLHttpRequest[s3(275)].send = function(e5, ...t4) {
          var i4, s4, a4, o3, c3, d2, u2, h2, p2, g2, f2, m2, v2, y2, T2;
          return v2 = this, T2 = function* () {
            const v3 = Yi;
            _[v3(318)] > 0 && (!this.timeout || this[v3(145)] > _[v3(318)]) && this[v3(154)] && (this.timeout = _[v3(318)]);
            const y3 = this[v3(185)];
            if ((!l2[v3(207)] || !y3 || y3.isManifest) && (!y3 || !(null !== (i4 = l2.options.balanceManifests) && void 0 !== i4 && i4 || null !== (s4 = l2[v3(163)].signManifestUsingApi) && void 0 !== s4 && s4))) try {
              return void l2.send[v3(261)](this, e5, ...t4);
            } catch (E2) {
              throw n2.default.error(r2.BalancerTag, "Error in original send: " + E2), E2;
            }
            if (1 == y3[v3(239)]) return y3[v3(239)] = 2, y3.updateP2PId(), void l2.openAndSend(this, y3);
            try {
              const e6 = l2[v3(270)]()[v3(233)]()[v3(181)];
              let t5 = 0, i5 = 0, s5 = 0, h3 = 0, p3 = 0, g3 = 0, f3 = (null === (a4 = l2[v3(270)]()) || void 0 === a4 ? void 0 : a4[v3(188)][v3(264)]()) || 0;
              const m3 = (null === (o3 = l2[v3(270)]()) || void 0 === o3 ? void 0 : o3.P2PLoader.getUploadedChunks()) || 0;
              f3 = f3 / 1024 / 1024;
              for (let n3 = 0; n3 < e6[v3(279)]; n3++) e6[n3][v3(192)] === v3(285) ? (i5 += e6[n3].downloadedBytes, h3 += e6[n3].downloadedChunks) : e6[n3].provider === v3(255) || e6[n3][v3(192)] === v3(325) ? (p3 += e6[n3][v3(250)], g3 += e6[n3].downloadedChunks) : (t5 += e6[n3][v3(250)], s5 += e6[n3][v3(235)]);
              const y4 = null === (c3 = l2[v3(270)]()) || void 0 === c3 ? void 0 : c3[v3(188)][v3(153)](), T4 = null === (d2 = l2[v3(270)]()) || void 0 === d2 ? void 0 : d2[v3(188)][v3(144)](), S3 = null === (u2 = l2[v3(270)]()) || void 0 === u2 ? void 0 : u2[v3(188)][v3(281)]();
              let E2 = 0, A2 = 0, w2 = 0;
              try {
                E2 = i5 / (i5 + t5 + p3) * 100, A2 = p3 / (i5 + t5 + p3) * 100, w2 = f3 / ((i5 + t5 + p3) / 1024 / 1024) * 100;
              } catch (b2) {
              }
              const _2 = l2[v3(270)]()[v3(188)][v3(317)]().size || 0, I2 = " (" + l2.getLoader()[v3(188)][v3(210)]() + "/" + l2[v3(270)]()[v3(188)][v3(162)]() + "/" + l2[v3(270)]().P2PLoader[v3(265)]() + ") ";
              n2.default[v3(175)](r2.BalancerTag, "P2P/SMB Traffic " + E2[v3(136)](2) + "% " + A2[v3(136)](2) + "%\n" + v3(259) + (t5 / 1024 / 1024)[v3(136)](2) + "/" + (p3 / 1024 / 1024)[v3(136)](2) + "/" + (i5 / 1024 / 1024)[v3(136)](2) + "\nsegments-> (" + s5 + "/" + g3 + "/" + h3 + ")\n" + v3(214) + _2 + I2 + "\nuploaded: (MB/#/%) " + f3[v3(136)](2) + "/" + m3 + "/" + w2[v3(136)](2) + "\n" + v3(161) + y4 + "|" + T4 + " UniqPeers: " + S3);
            } catch (E2) {
            }
            const T3 = Date.now();
            y3[v3(316)]();
            let S2 = l2[v3(204)][v3(188)][v3(179)](y3);
            if ("P2P" !== y3[v3(321)] || y3[v3(262)]) n2.default[v3(175)](r2.BalancerTag, (y3[v3(262)] ? v3(187) : "") + v3(217) + y3[v3(311)]), l2.getLoader()[v3(146)][v3(286)]().set(y3.id, y3), n2.default[v3(184)](r2.BalancerTag, v3(244) + y3.origRes), l2[v3(149)][v3(261)](this, e5, ...t4);
            else {
              let e6 = false;
              n2.default.notice(r2.BalancerTag, v3(247) + y3[v3(311)]), y3[v3(262)] = true, y3.useP2P = false;
              let t5 = null == S2 ? void 0 : S2[v3(129)], i5 = S2 && (null == S2 ? void 0 : S2[v3(129)][v3(167)]) > 0 && (null == t5 ? void 0 : t5[v3(167)]) === (null == S2 ? void 0 : S2[v3(273)]) && (null == S2 ? void 0 : S2.realBodySize) && (null == S2 ? void 0 : S2.realBodySize) > 0, s5 = 0;
              for (; !i5; ) yield new Promise((e7) => setTimeout(e7, 20)), S2 = l2[v3(204)][v3(188)][v3(179)](y3), t5 = null == S2 ? void 0 : S2[v3(129)], s5 = (null == t5 ? void 0 : t5[v3(167)]) || 0, i5 = S2 && (null == S2 ? void 0 : S2.realBodySize) > 0 && (null == S2 ? void 0 : S2[v3(129)][v3(167)]) > 0 && (null == t5 ? void 0 : t5[v3(167)]) === (null == S2 ? void 0 : S2.realBodySize) && null != (null == S2 ? void 0 : S2[v3(273)]), Date[v3(193)]() - T3 > A[v3(145)] ? (i5 = true, t5 = void 0, e6 = true, n2.default.verbose(r2.BalancerTag, "P2P TIMEOUTERROR BY ME: " + l2[v3(204)][v3(188)].getId() + v3(176) + (Date[v3(193)]() - T3) + " peer id: " + y3[v3(213)].id + v3(276) + y3.peer[v3(303)]() + v3(170) + y3[v3(213)].getIp() + " " + s5 / ((null == S2 ? void 0 : S2[v3(273)]) || 1) * 100 + "%")) : Date[v3(193)]() - T3 > 2e3 && (null == S2 || null == S2[v3(129)] || s5 < 20) && (i5 = true, t5 = void 0, e6 = true, n2.default.verbose(r2.BalancerTag, "P2P TIMEOUTERROR BY NO DATA ME:" + l2[v3(204)][v3(188)][v3(309)]() + " " + (Date[v3(193)]() - T3 > 2e3) + v3(288) + y3[v3(213)].id + " peer version: " + y3[v3(213)][v3(303)]() + v3(170) + y3.peer[v3(323)]() + " last length -> " + s5));
              if (t5 && (t5 = t5.slice(0, t5[v3(167)])), e6 && (y3.peer && (y3[v3(213)][v3(168)] = y3[v3(213)][v3(168)] + 1), n2.default.verbose(r2.BalancerTag, "P2P TIMEOUTERROR " + y3[v3(311)] + " " + y3.id + " " + (null === (h2 = null == S2 ? void 0 : S2[v3(129)]) || void 0 === h2 ? void 0 : h2[v3(167)]) + " " + (null == S2 ? void 0 : S2[v3(273)]) + " PEER ID -> " + (null === (p2 = y3.peer) || void 0 === p2 ? void 0 : p2.id) + v3(206) + y3[v3(213)][v3(168)])), n2.default[v3(175)](r2.BalancerTag, v3(130) + y3.origRes + " " + (null == t5 ? void 0 : t5[v3(167)]) + " " + (null == S2 ? void 0 : S2[v3(273)]) + v3(227) + y3[v3(213)].id + " segmnet p2p id -> " + y3[v3(269)]), S2 = l2[v3(204)][v3(188)][v3(179)](y3), t5 && (null === (g2 = null == S2 ? void 0 : S2[v3(129)]) || void 0 === g2 ? void 0 : g2.byteLength) == (null == S2 ? void 0 : S2[v3(273)]) && null != (null == S2 ? void 0 : S2[v3(273)]) && (null == S2 ? void 0 : S2[v3(273)]) > 0) {
                n2.default[v3(184)](r2.BalancerTag, y3[v3(311)] + v3(178) + ((null === (f2 = null == S2 ? void 0 : S2[v3(129)]) || void 0 === f2 ? void 0 : f2.byteLength) / 1048576).toFixed(2) + "MB"), t5 instanceof Uint8Array && (t5 = t5.buffer);
                const e7 = new CustomEvent("readystatechange"), i6 = new CustomEvent(v3(297)), s6 = new CustomEvent(v3(152)), a5 = new CustomEvent("loadstart");
                Object[v3(310)](this, v3(147), { writable: true }), Object[v3(310)](this, "status", { writable: true }), Object[v3(310)](this, v3(194), { writable: true }), Object[v3(310)](this, v3(284), { writable: true }), Object[v3(310)](this, "byteLength", { writable: true }), Object[v3(310)](this, "responseURL", { writable: true }), Object.defineProperty(this, v3(174), { writable: true }), this[v3(167)] = t5.byteLength, this[v3(147)] = t5, this[v3(300)] = 200, this[v3(194)] = "OK", this[v3(284)] = XMLHttpRequest[v3(306)], this[v3(245)] = y3.origRes, this[v3(174)] = v3(248), n2.default.verbose(r2.BalancerTag, v3(148));
                try {
                  this.dispatchEvent(a5);
                } catch (w2) {
                  n2.default.verbose(r2.BalancerTag, v3(304));
                }
                yield new Promise((e8) => setTimeout(e8, 6)), n2.default[v3(175)](r2.BalancerTag, v3(199));
                try {
                  this[v3(291)](e7);
                } catch (w2) {
                  n2.default[v3(175)](r2.BalancerTag, v3(143));
                }
                n2.default.verbose(r2.BalancerTag, "P2P DISPATCH LOAD ");
                try {
                  this[v3(291)](s6);
                } catch (w2) {
                  n2.default.verbose(r2.BalancerTag, v3(280));
                }
                n2.default[v3(175)](r2.BalancerTag, "P2P DISPATCH LOAD END");
                try {
                  this[v3(291)](i6);
                } catch (w2) {
                  n2.default[v3(175)](r2.BalancerTag, v3(177));
                }
                n2.default[v3(175)](r2.BalancerTag, v3(272) + (Date[v3(193)]() - T3) + v3(296) + y3.p2pId + " size -> " + t5[v3(167)] / 1024 + v3(211) + y3[v3(311)] + v3(313) + y3[v3(213)].getVersion() + v3(170) + y3[v3(213)][v3(323)]());
              } else n2.default.verbose(r2.BalancerTag, "P2P Failure Update url on problems with p2p " + (Date[v3(193)]() - T3) + v3(197) + A[v3(145)] + v3(224) + (null === (m2 = null == S2 ? void 0 : S2[v3(129)]) || void 0 === m2 ? void 0 : m2.byteLength) + v3(260) + (null == S2 ? void 0 : S2[v3(273)]) + v3(203) + y3[v3(311)]), y3[v3(262)] = true, l2[v3(270)]()[v3(146)][v3(286)]().set(y3.id, y3), l2[v3(270)]()[v3(146)][v3(132)](y3), l2.openAndSend(this, y3);
            }
          }, new ((y2 = void 0) || (y2 = Promise))(function(e6, t5) {
            const i5 = Yi;
            function s5(e7) {
              const i6 = Yi;
              try {
                r3(T2[i6(278)](e7));
              } catch (s6) {
                t5(s6);
              }
            }
            function n3(e7) {
              const i6 = Yi;
              try {
                r3(T2[i6(251)](e7));
              } catch (s6) {
                t5(s6);
              }
            }
            function r3(t6) {
              const i6 = Yi;
              var r4;
              t6.done ? e6(t6[i6(223)]) : (r4 = t6[i6(223)], r4 instanceof y2 ? r4 : new y2(function(e7) {
                e7(r4);
              }))[i6(189)](s5, n3);
            }
            r3((T2 = T2.apply(v2, []))[i5(278)]());
          });
        }, this[s3(155)] = XMLHttpRequest.prototype[s3(155)], XMLHttpRequest.prototype[s3(155)] = function(e5, t4, i4 = true, ...a4) {
          const o3 = s3;
          var c3;
          if (this[o3(154)] = i4, !l2[o3(207)]) return l2[o3(155)][o3(261)](this, e5, t4, i4, ...a4);
          let d2 = t4;
          typeof t4 !== o3(202) && (d2 = t4[o3(254)]());
          let u2 = d2;
          const h2 = u2[o3(200)]("?");
          u2 = L.sliceByFirstSpecial(u2, l2[o3(163)].allowSpecialDelimitersInUrl);
          let p2 = false;
          try {
            const s4 = new URL(u2), n3 = L[o3(159)](s4.pathname), r3 = L[o3(307)](s4[o3(151)]), g2 = L[o3(327)](s4[o3(151)]), f2 = L[o3(150)](s4.pathname);
            if (null == this[o3(185)] && Object.defineProperty(this, o3(185), { writable: true }), p2 = d2[o3(215)](o3(319)) || d2[o3(215)](o3(293)), p2) {
              const e6 = new URL(d2), i5 = e6[o3(165)];
              i5.delete("rnpaw"), e6.search = i5[o3(254)](), t4 = e6[o3(254)]();
            } else if ("GET" === e5 && (n3 || r3 || g2 && l2[o3(163)][o3(131)] || f2 && l2[o3(163)].balanceSubtitles)) {
              let t5;
              h2[o3(279)] > 1 && (t5 = h2[1]);
              let s5 = this[o3(185)];
              null == s5 && (s5 = l2.simpleRequest(h2[0], t5, {})), null == this.segment && (this.segment = s5), this[o3(172)]("load", function(e6) {
                const t6 = o3;
                l2[t6(270)]()[t6(205)](this, s5, e6);
              }), this[o3(172)](o3(257), function(e6) {
                l2[o3(270)]().loadStartEM(this, s5, e6);
              });
              const n4 = this[o3(201)], r4 = (e6) => {
                const t6 = o3;
                null == n4 || n4.call(this, e6), l2[t6(270)]()[t6(240)](this, s5, l2);
              };
              l2[o3(271)] || l2[o3(328)] ? this[o3(201)] = r4 : this[o3(172)](o3(141), r4), this[o3(172)]("progress", function(e6) {
                l2[o3(270)]().progressEM(this, s5, e6);
              }), this.addEventListener("loadend", function(e6) {
                const t6 = o3;
                l2.getLoader()[t6(287)](this, s5, e6);
              }), this.addEventListener(o3(140), function(e6) {
              });
              const d3 = s5[o3(221)](null !== (c3 = l2[o3(163)][o3(237)]) && void 0 !== c3 && c3);
              return l2.open[o3(261)](this, e5, d3, i4, ...a4);
            }
          } catch (g2) {
            n2.default[o3(322)](r2.BalancerTag, o3(198) + u2);
          }
          return !p2 && n2.default[o3(322)](r2.BalancerTag, "XHR-not-intercepted -> " + t4), l2[o3(155)].call(this, e5, t4, i4, ...a4);
        };
      }
      destroy() {
        const e4 = Wi;
        n2.default[e4(322)](r2.BalancerTag, e4(330)), Pe[e4(246)]()[e4(249)](), this[e4(204)][e4(188)][e4(236)](), this[e4(207)] && (XMLHttpRequest[e4(275)][e4(308)] = this[e4(331)], XMLHttpRequest[e4(275)][e4(228)] = this[e4(183)], XMLHttpRequest.prototype[e4(229)] = this[e4(229)], XMLHttpRequest.prototype[e4(295)] = this[e4(295)], XMLHttpRequest[e4(275)].setRequestHeader = this[e4(289)], XMLHttpRequest.prototype[e4(149)] = this[e4(149)], XMLHttpRequest[e4(275)][e4(155)] = this[e4(155)]), this[e4(241)].removeInterceptors();
      }
      getAccountCode() {
        return this[Wi(274)];
      }
      [Wi(166)](e4) {
        const t4 = Wi;
        var i3;
        for (const s3 in e4) this.options[s3] = e4[s3];
        this[t4(299)] = (null !== (i3 = this[t4(163)][t4(160)]) && void 0 !== i3 ? i3 : this[t4(163)][t4(320)]) ? u[t4(266)] : u.host, this[t4(204)] = new Gi(this[t4(274)], this[t4(163)], this.apiHost);
      }
      [Wi(182)](e4, t4) {
        const i3 = Wi;
        var s3, a3;
        try {
          const n3 = t4[i3(221)](null !== (s3 = this[i3(163)][i3(237)]) && void 0 !== s3 && s3);
          (0 === e4.readyState || 4 === e4[i3(284)]) && e4.open(i3(133), n3), (null == t4 ? void 0 : t4[i3(253)]) && Object.entries(t4[i3(253)]).forEach(([t5, s4]) => {
            e4[i3(252)](t5, s4);
          }), e4.send();
        } catch (o2) {
          throw n2.default[i3(140)](r2.BalancerTag, "Error in openAndSend: " + o2), n2.default[i3(140)](r2.BalancerTag, i3(232) + t4[i3(221)](null !== (a3 = this.options.signManifestUsingApi) && void 0 !== a3 && a3)), o2;
        }
      }
      request(e4, t4, i3, s3, n3, r3, a3) {
        const o2 = Wi;
        this[o2(204)][o2(225)](e4, true, i3, s3, n3, r3, a3);
      }
      setManifestResource(e4) {
        const t4 = Wi, i3 = Date[t4(193)]() - this[t4(230)];
        e4 && (this[t4(163)][t4(135)] !== e4 || i3 > u[t4(219)]) && (this.options[t4(135)] = e4, this[t4(204)] && this.loader[t4(188)] && this[t4(204)].P2PLoader[t4(207)]() && (n2.default[t4(322)](r2.BalancerTag, t4(282)), this[t4(204)][t4(188)].sendJoin()), !this[t4(204)] && (this.loader = new Gi(this[t4(274)], this[t4(163)], this[t4(299)])), this[t4(204)][t4(146)].setResourceInfo(e4), this.loader[t4(142)](), this[t4(230)] = Date[t4(193)]());
      }
      [Wi(270)]() {
        return this[Wi(204)];
      }
      [Wi(218)](e4, t4) {
        this[Wi(241)].loadInterceptor(e4, t4);
      }
      getRecommendedManifest() {
        const e4 = Wi;
        return this[e4(204)][e4(146)][e4(277)]();
      }
      [Wi(139)]() {
        this[Wi(328)] = true;
      }
      [Wi(226)]() {
        return this.isBitmovin = true, function(e4, t4) {
          const i3 = Yi;
          return typeof e4 === i3(186) || !e4[i3(191)](i3(314)) && !e4.startsWith(i3(158)) ? null : { getResponse: () => new Promise((e5, i4) => {
            const s3 = Yi;
            var n3;
            let r3 = Date[s3(193)]();
            const a3 = { request: t4, url: t4[s3(190)], headers: [], status: 0, statusText: "", body: void 0 }, o2 = new XMLHttpRequest();
            o2.responseType = null !== (n3 = t4[s3(174)]) && void 0 !== n3 ? n3 : "arraybuffer", o2[s3(201)] = function(n4) {
              const c2 = s3;
              var l2, d2;
              if (2 === o2[c2(284)]) a3[c2(329)] = (Date.now() - r3) / 1e3;
              else if (4 === o2[c2(284)]) if (a3[c2(300)] = o2[c2(300)], a3[c2(194)] = o2[c2(194)], a3[c2(238)] = (Date[c2(193)]() - r3) / 1e3, o2[c2(300)] >= 200 && o2[c2(300)] < 400) {
                "arraybuffer" !== o2[c2(174)] && "blob" !== o2[c2(174)] ? (a3[c2(173)] = L.ifByteArrayToString(o2[c2(147)]), a3.length = a3.body[c2(279)]) : (a3[c2(173)] = o2.response, "arraybuffer" === o2[c2(174)] ? a3[c2(279)] = a3[c2(173)].byteLength : o2[c2(174)] === c2(196) && (a3[c2(279)] = a3.body[c2(283)]));
                const t5 = o2[c2(228)]()[c2(231)]()[c2(200)](/[\r\n]+/)[c2(305)]((e6) => {
                  const t6 = c2, i5 = e6[t6(200)](": ");
                  return { name: i5[t6(302)](), value: i5[t6(222)](": ") };
                });
                a3[c2(253)] = t5, e5(a3);
              } else i4({ error: c2(216), response: { request: { method: t4[c2(157)], url: t4[c2(190)], headers: t4[c2(253)], responseType: null !== (l2 = t4[c2(174)]) && void 0 !== l2 ? l2 : "", credentials: null !== (d2 = t4[c2(180)]) && void 0 !== d2 ? d2 : "" }, url: t4[c2(190)], headers: {}, status: o2[c2(300)], statusText: o2[c2(194)] } });
            }, o2.open(t4[s3(157)], t4[s3(190)]);
            for (const c2 in t4[s3(253)]) o2.setRequestHeader(c2, t4.headers[c2]);
            o2[s3(149)](null == t4 ? void 0 : t4[s3(173)]);
          }), cancel() {
          }, setProgressListener() {
          } };
        };
      }
      resetP2PConnection() {
        const e4 = Wi;
        this.loader.P2PLoader[e4(258)](), this[e4(163)].resource = void 0;
      }
      [Wi(263)](e4, t4, i3) {
        const s3 = Wi;
        var a3;
        try {
          const n3 = new URL(e4), r3 = this.loader[s3(225)](n3, false, [], i3);
          r3[s3(256)] = t4;
          const o2 = (null == i3 ? void 0 : i3[s3(324)]) || "", c2 = r3[s3(221)](null !== (a3 = this.options[s3(237)]) && void 0 !== a3 && a3);
          return this[s3(204)][s3(294)][s3(169)](c2 + o2, n3.toString()), r3;
        } catch (o2) {
          throw n2.default[s3(140)](r2.BalancerTag, s3(212) + o2), o2;
        }
      }
      enable() {
        this.isEnabled = true, this.loader.enable(), this.loader.P2PLoader.enable();
      }
      [Wi(268)]() {
        const e4 = Wi;
        this[e4(207)] = false, this[e4(204)][e4(268)](), this[e4(204)].P2PLoader[e4(268)]();
      }
      getIsEnabled() {
        return this[Wi(207)];
      }
      [Wi(234)]() {
        return true;
      }
      reload(e4) {
        const t4 = Wi;
        null != e4 && (this.options = new X(e4)), this[t4(204)][t4(188)][t4(236)](), this[t4(204)] = new Gi(this[t4(274)], this[t4(163)], this[t4(299)]), this.isEnabled = true;
      }
    }
    var Ki = i2(6014), Ji = i2.n(Ki);
    class Qi {
      constructor() {
      }
      static getInstance(e4 = false) {
        return this._instance && !e4 || (this._instance = new Qi()), this._instance;
      }
      showUnsupportedWarning() {
        Qi.warningShown || (n2.default.notice("DiagnosticTool", " DiagnosticTools is not supported in this build version."), Qi.warningShown = true);
      }
      destroy() {
        this.showUnsupportedWarning();
      }
      start(e4) {
        this.showUnsupportedWarning();
      }
      setSettings(e4) {
        this.showUnsupportedWarning();
      }
      clearReportTimeout() {
        this.showUnsupportedWarning();
      }
      setOptions(e4) {
        this.showUnsupportedWarning();
      }
      setBalancerEnabled(e4) {
        this.showUnsupportedWarning();
      }
      setVideoAnalyticsEnabled(e4) {
        this.showUnsupportedWarning();
      }
      setAdsAnalyticsEnabled(e4) {
        this.showUnsupportedWarning();
      }
      getReportTimeout() {
        return this.showUnsupportedWarning(), Qi.defaultReportTimeout;
      }
      setReportTimeout(e4) {
        this.showUnsupportedWarning();
      }
      cleanCdnList() {
        this.showUnsupportedWarning();
      }
      addCdn(e4, t4) {
        this.showUnsupportedWarning();
      }
      updateCdnInfo(e4, t4, i3, s3) {
        this.showUnsupportedWarning();
      }
      wasSelectorCommunicationSuccessful(e4, t4) {
        this.showUnsupportedWarning();
      }
      setInterceptedRequests(e4) {
        this.showUnsupportedWarning();
      }
      setActiveSwitchingEnabled(e4) {
        this.showUnsupportedWarning();
      }
      wasActiveSwitchingDecisionPerformed(e4) {
        this.showUnsupportedWarning();
      }
      setSwitchedCdns(e4) {
        this.showUnsupportedWarning();
      }
      usedSelectorAPIResponse(e4) {
        this.showUnsupportedWarning();
      }
      setTriedSendingBalancerStats(e4) {
        this.showUnsupportedWarning();
      }
      addNQSRequest(e4) {
        this.showUnsupportedWarning();
      }
      addNQSEvent(e4, t4) {
        this.showUnsupportedWarning();
      }
      registeredPlayer(e4) {
        this.showUnsupportedWarning();
      }
      setTriedSendingNQSStats(e4) {
        this.showUnsupportedWarning();
      }
      addNQSAdRequest(e4) {
        this.showUnsupportedWarning();
      }
      addNQSAdEvent(e4, t4) {
        this.showUnsupportedWarning();
      }
      registeredAdsPlayer(e4) {
        this.showUnsupportedWarning();
      }
      setTriedSendingNQSAdStats(e4) {
        this.showUnsupportedWarning();
      }
      report() {
        this.showUnsupportedWarning();
      }
    }
    Qi.defaultReportTimeout = 3e5, Qi.warningShown = false;
    var Zi, $i, es = i2(2507), ts = i2.n(es), is = i2(3782), ss = i2.n(is), ns = i2(7061), rs = i2.n(ns), as = i2(2071), os = i2.n(as), cs = i2(4671), ls = i2.n(cs), ds = i2(3473);
    class us {
      constructor(e4 = 50) {
        this.requests = [], this.maxSize = e4;
      }
      enqueue(e4) {
        return this.requests.length >= this.maxSize ? (n2.default.warn(r2.SessionsTag, "Too many requests waiting for token (".concat(this.requests.length, "/").concat(this.maxSize, "), dropping request")), false) : (this.requests.push(e4), true);
      }
      dequeue() {
        return this.requests.shift();
      }
      peek() {
        return this.requests[0];
      }
      unshift(e4) {
        this.requests.unshift(e4);
      }
      isEmpty() {
        return 0 === this.requests.length;
      }
      size() {
        return this.requests.length;
      }
      clear() {
        this.requests = [];
      }
      setMaxSize(e4) {
        "number" == typeof e4 && e4 > 0 && (this.maxSize = e4);
      }
      getMaxSize() {
        return this.maxSize;
      }
      getRequests() {
        return this.requests;
      }
    }
    ($i = Zi || (Zi = {})).STOPPED = "stopped", $i.STARTED = "started";
    class hs {
      constructor(e4 = Zi.STOPPED) {
        this.state = e4;
      }
      canSend(e4) {
        const t4 = e4.getService(), i3 = e4.getForce();
        switch (t4) {
          case ss().Service.SESSION_START:
            return this.checkStartRequest(e4, i3);
          case ss().Service.SESSION_STOP:
          default:
            return this.checkNonStartRequest(e4, i3);
        }
      }
      checkStartRequest(e4, t4) {
        return this.state === Zi.STOPPED ? { sendable: true } : t4 ? (n2.default.debug(r2.SessionsTag, "START request sending even though session is already started (forced)"), { sendable: true }) : (n2.default.debug(r2.SessionsTag, "START request session is already started. Discarding request."), { sendable: false, reason: "session already started" });
      }
      checkNonStartRequest(e4, t4) {
        return this.state === Zi.STARTED ? { sendable: true } : t4 ? (n2.default.debug(r2.SessionsTag, "Non-START request sending even though session is not started (forced)"), { sendable: true }) : (n2.default.debug(r2.SessionsTag, "Non-START request cannot be sent since session is not started yet. Discarding request."), { sendable: false, reason: "session not started" });
      }
      getState() {
        return this.state;
      }
      setState(e4) {
        this.state = e4;
      }
      isStarted() {
        return this.state === Zi.STARTED;
      }
      isStopped() {
        return this.state === Zi.STOPPED;
      }
    }
    class ps {
      constructor(e4 = 3, t4 = 100) {
        this.retryCounter = 0, this.maxRetries = e4, this.retryDelay = t4;
      }
      shouldRetry(e4) {
        return this.retryCounter < this.maxRetries ? (n2.default.debug(r2.SessionsTag, "".concat(e4, " failed ").concat(this.retryCounter + 1, "/").concat(this.maxRetries, ". Retrying...")), this.retryCounter++, { shouldRetry: true, delay: this.retryDelay }) : (n2.default.warn(r2.SessionsTag, "".concat(e4, " failed. Discarding request...")), { shouldRetry: false, delay: 0 });
      }
      reset() {
        this.retryCounter = 0;
      }
      getRetryCount() {
        return this.retryCounter;
      }
      getMaxRetries() {
        return this.maxRetries;
      }
      setMaxRetries(e4) {
        "number" == typeof e4 && e4 >= 0 && (this.maxRetries = e4);
      }
    }
    class gs {
      constructor() {
        this.flushResolve = null, this.flushReject = null, this.flushTimeout = null, this.failedRequests = [], this.isActive = false;
      }
      startFlush(e4) {
        return new Promise((t4, i3) => {
          if (this.flushResolve) return void i3(this.createError("FLUSH_IN_PROGRESS"));
          this.flushResolve = t4, this.flushReject = i3, this.failedRequests = [], this.isActive = true;
          const s3 = "number" == typeof e4 && e4 > 0 ? e4 : 2500;
          this.flushTimeout = setTimeout(() => {
            this.clear(), i3(this.createError("FLUSH_TIMEOUT", { timeoutMs: s3 }));
          }, s3);
        });
      }
      recordFailedRequest(e4) {
        this.isActive && this.failedRequests.push(e4);
      }
      complete() {
        var e4, t4;
        this.isActive && (this.failedRequests.length > 0 ? null === (e4 = this.flushReject) || void 0 === e4 || e4.call(this, this.createError("FLUSH_REQUESTS_FAILED", { failedRequests: this.failedRequests })) : null === (t4 = this.flushResolve) || void 0 === t4 || t4.call(this), this.clear());
      }
      fail(e4, t4) {
        var i3;
        this.isActive && (null === (i3 = this.flushReject) || void 0 === i3 || i3.call(this, this.createError(e4, t4)), this.clear());
      }
      isFlushing() {
        return this.isActive;
      }
      clear() {
        this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.flushResolve = null, this.flushReject = null, this.failedRequests = [], this.isActive = false;
      }
      createError(e4, t4) {
        return { code: e4, details: t4 };
      }
    }
    class fs {
      constructor(e4, t4, i3, s3 = false, n3, a3) {
        this.method = r2.Method.GET, this.service = e4, this.params = t4 || {}, this.body = i3, this.force = s3, this.onSuccessCallback = n3, this.onFailCallback = a3;
      }
      getService() {
        return this.service;
      }
      getMethod() {
        return this.method;
      }
      setMethod(e4) {
        this.method = e4;
      }
      getParams() {
        return this.params;
      }
      getForce() {
        return this.force;
      }
      getOnSuccess() {
        return this.onSuccessCallback;
      }
      getOnFail() {
        return this.onFailCallback;
      }
      getParam(e4) {
        return this.params[e4];
      }
      setParam(e4, t4) {
        return this.params[e4] = t4, this;
      }
      setParams(e4) {
        this.params = e4;
      }
      getBody() {
        return this.body;
      }
      setBody(e4) {
        this.body = e4;
      }
      isPost() {
        return this.method === r2.Method.POST;
      }
    }
    class ms {
      constructor(e4, t4, i3) {
        this.core = e4, this.coreStorage = t4, this.expirationManager = i3;
      }
      hasExpired() {
        return this.expirationManager.isStarted() && this.expirationManager.isExpired();
      }
      recover(e4) {
        const t4 = e4 || new fs(ss().Service.SESSION_START, {}), i3 = Object.assign({}, t4.getParams());
        return delete i3.sessionId, delete i3.sessionRoot, delete i3.beatTime, t4.setParams(i3), this.closeSession(), this.triggerExpireEvent(), t4;
      }
      closeSession() {
        this.expirationManager.reset(), this.coreStorage.removeStoredData(), this.coreStorage.removeSession(), this.coreStorage.removeLastActive(), this.core.refreshSessionToken();
      }
      triggerExpireEvent() {
        setTimeout(() => {
          this.core.throwEvent(r2.CoreEvents.SESSION_EXPIRE);
        }, r2.ExpireDefault.STOP_VIEWS_AFTER_SESSION_EXPIRE_MS);
      }
      getExpirationManager() {
        return this.expirationManager;
      }
    }
    class vs {
      constructor(e4, t4, i3, s3, n3, r3) {
        this.processing = false, this.processTimeout = null, this.startRequest = null, this.onWillSendListeners = [], this.onRequestSentListeners = [], this.core = e4, this.queue = t4, this.sendabilityPolicy = i3, this.retryPolicy = s3, this.flushController = n3, this.expirationRecovery = r3;
      }
      setListeners(e4, t4) {
        this.onWillSendListeners = e4, this.onRequestSentListeners = t4;
      }
      processRequests() {
        if (this.clearProcessingTimeout(), this.queue.isEmpty()) return void this.flushController.complete();
        if (this.processing) return;
        if ("" === this.core.getFastDataSessionToken()) return void this.delayProcessing(1e3);
        if (this.expirationRecovery.hasExpired()) {
          this.processing = true;
          const e5 = this.expirationRecovery.recover(this.startRequest);
          return this.queue.unshift(e5), this.sendabilityPolicy.setState(Zi.STOPPED), this.startRequest = null, this.processing = false, void this.delayProcessing(1e3);
        }
        this.processing = true;
        const e4 = this.queue.peek();
        e4 ? this.sendabilityPolicy.canSend(e4).sendable ? this.prepareAndSendRequest(e4) : this.handleUnsendableRequest(e4) : this.processing = false;
      }
      prepareAndSendRequest(e4) {
        this.prepareRequestParams(e4);
        for (const t4 of this.onWillSendListeners) t4(e4);
        n2.default.notice(r2.SessionsTag, this.getRequestDescription(e4)), this.core.pushData(this.core.getOptions().offline ? Re.default.Consumer.BLACK_HOLE : Re.default.Consumer.NQS, e4.getService(), e4.getMethod(), e4.getParams(), () => this.onRequestSuccess(e4), () => this.onRequestFailure(e4));
      }
      onRequestSuccess(e4) {
        var t4;
        this.expirationRecovery.getExpirationManager().onRequestSent();
        const i3 = e4.getService();
        i3 === ss().Service.SESSION_START ? (this.sendabilityPolicy.setState(Zi.STARTED), this.startRequest = e4) : i3 === ss().Service.SESSION_STOP && (this.sendabilityPolicy.setState(Zi.STOPPED), this.expirationRecovery.closeSession(), this.startRequest = null);
        for (const s3 of this.onRequestSentListeners) s3(e4);
        this.retryPolicy.reset(), null === (t4 = e4.getOnSuccess()) || void 0 === t4 || t4(), this.queue.dequeue(), this.processing = false, this.processRequests();
      }
      onRequestFailure(e4) {
        var t4;
        const i3 = this.retryPolicy.shouldRetry(this.getRequestDescription(e4));
        i3.shouldRetry ? (this.processing = false, this.delayProcessing(i3.delay)) : (this.flushController.isFlushing() && this.flushController.recordFailedRequest(e4), this.retryPolicy.reset(), null === (t4 = e4.getOnFail()) || void 0 === t4 || t4(), this.queue.dequeue(), this.processing = false, this.processRequests());
      }
      handleUnsendableRequest(e4) {
        let t4;
        switch (e4.getService()) {
          case ss().Service.SESSION_START:
            t4 = this.sendabilityPolicy.isStarted() ? e4.getOnSuccess() : e4.getOnFail();
            break;
          case ss().Service.SESSION_STOP:
            t4 = this.sendabilityPolicy.isStopped() ? e4.getOnSuccess() : e4.getOnFail();
            break;
          default:
            t4 = e4.getOnFail();
        }
        null == t4 || t4(), this.queue.dequeue(), this.processing = false, this.processRequests();
      }
      prepareRequestParams(e4) {
        const t4 = e4.getService();
        e4.setParam("sessionId", e4.getParam("sessionId") || this.core.getFastDataSessionToken()), t4 === ss().Service.SESSION_START && e4.setParam("beatTime", e4.getParam("beatTime") || this.core.getFastDataService().getBeatTime());
      }
      getRequestDescription(e4) {
        let t4 = "";
        const i3 = e4.getService();
        switch (i3) {
          case ss().Service.SESSION_START:
          case ss().Service.SESSION_STOP:
          case ss().Service.NAV:
          case ss().Service.SESSION_ERROR:
            t4 = e4.getParams().route || "";
            break;
          case ss().Service.EVENT:
          case ss().Service.EVENT_END:
            t4 = e4.getParams().name || "";
        }
        return "[".concat(this.core.getFastDataSessionToken(), "] ").concat(i3, " ").concat(t4);
      }
      delayProcessing(e4) {
        this.clearProcessingTimeout(), this.processTimeout = setTimeout(() => {
          this.processTimeout = null, this.processRequests();
        }, e4);
      }
      clearProcessingTimeout() {
        this.processTimeout && (clearTimeout(this.processTimeout), this.processTimeout = null);
      }
      destroy() {
        this.clearProcessingTimeout(), this.processing = false, this.startRequest = null;
      }
    }
    class ys {
      constructor(e4) {
        this._core = t3.default.getInstance(), this._coreStorage = this._core.getCoreStorage(), this._expirationManager = new ds.default(this._coreStorage.getSessionExpire() || r2.ExpireDefault.DEFAULT_SESSION_TIMEOUT_MS, r2.ExpireDefault.DEFAULT_MAX_DURATION_SESSION_MS, this._coreStorage);
        const i3 = e4 && "number" == typeof e4.maxWaitingRequests && e4.maxWaitingRequests > 0 ? e4.maxWaitingRequests : 50;
        this._queue = new us(i3);
        const s3 = this._expirationManager.isStarted() ? Zi.STARTED : Zi.STOPPED;
        this._sendabilityPolicy = new hs(s3), this._retryPolicy = new ps(0, 0), this._flushController = new gs(), this._expirationRecovery = new ms(this._core, this._coreStorage, this._expirationManager), this._requestProcessor = new vs(this._core, this._queue, this._sendabilityPolicy, this._retryPolicy, this._flushController, this._expirationRecovery), this.onRequestQueued = [], this.onWillSendRequest = [], this.onRequestSent = [], this._requestProcessor.setListeners(this.onWillSendRequest, this.onRequestSent);
      }
      destroy() {
        this._expirationRecovery.getExpirationManager().reset(), this._sendabilityPolicy.setState(Zi.STOPPED), this._requestProcessor.destroy(), this._queue.clear(), this._flushController = new gs(), this.onRequestQueued = [], this.onWillSendRequest = [], this.onRequestSent = [];
      }
      setMaxWaitingRequests(e4) {
        this._queue.setMaxSize(e4);
      }
      queueRequest(e4) {
        const t4 = this._queue.enqueue(e4);
        if (t4) {
          for (const t5 of this.onRequestQueued) t5(e4);
          this._requestProcessor.processRequests();
        }
        return t4;
      }
      flush(e4) {
        const t4 = this._flushController.startFlush(e4);
        try {
          this._requestProcessor.processRequests();
        } catch (i3) {
          this._flushController.fail("FLUSH_PROCESSING_ERROR", { originalError: i3 });
        }
        return t4;
      }
      hasExpired() {
        return this._expirationRecovery.hasExpired();
      }
      isActive() {
        return this._queueableEvent();
      }
      _queueableEvent() {
        const { indexStart: e4, indexStop: t4 } = this._getLastStartStopIndices();
        return this._sendabilityPolicy.isStopped() ? -1 !== e4 && e4 > t4 : !!this._sendabilityPolicy.isStarted() && (-1 === e4 || -1 !== e4 && e4 > t4);
      }
      _getLastStartStopIndices() {
        let e4 = -1, t4 = -1;
        const i3 = this._queue.getRequests();
        for (let s3 = i3.length - 1; s3 >= 0; s3--) {
          const n3 = i3[s3].getService();
          if ("session/start" === n3 && -1 === e4 ? e4 = s3 : "session/stop" === n3 && -1 === t4 && (t4 = s3), -1 !== e4 && -1 !== t4) break;
        }
        return { indexStart: e4, indexStop: t4 };
      }
      shouldSendStats() {
        return this._sendabilityPolicy.isStarted();
      }
    }
    var Ts = i2(9637);
    class Ss {
      constructor() {
        this.listeners = /* @__PURE__ */ new Map(), this.listeners.set("queued", []), this.listeners.set("willSend", []), this.listeners.set("sent", []);
      }
      addListener(e4, t4) {
        if (t4 && "function" == typeof t4) {
          const i3 = this.listeners.get(e4);
          i3 && i3.push(t4);
        }
      }
      fireListeners(e4, t4) {
        const i3 = this.listeners.get(e4);
        i3 && i3.forEach((e5) => {
          if (e5 && "function" == typeof e5) try {
            e5(t4);
          } catch (i4) {
          }
        });
      }
      getListeners(e4) {
        return this.listeners.get(e4) || [];
      }
      clear() {
        this.listeners.forEach((e4) => e4.splice(0, e4.length));
      }
    }
    class Es {
      constructor(e4) {
        this.coreStorage = e4, this.properties = this.loadFromStorage();
      }
      loadFromStorage() {
        try {
          const e4 = this.coreStorage.getAppAnalyticsRegisteredProperties();
          return e4 ? JSON.parse(e4) : null;
        } catch ($i2) {
          return null;
        }
      }
      register(e4 = {}, t4 = {}) {
        this.properties = { dimensions: e4, values: t4 };
        try {
          this.coreStorage.setAppAnalyticsRegisteredProperties(JSON.stringify(this.properties));
        } catch (i3) {
        }
      }
      registerOnce(e4, t4) {
        this.properties || this.register(e4, t4);
      }
      unregister() {
        this.properties = null;
        try {
          this.coreStorage.removeAppAnalyticsRegisteredProperties();
        } catch ($i2) {
        }
      }
      get() {
        return this.properties;
      }
      refresh() {
        this.properties = this.loadFromStorage();
      }
    }
    class bs {
      constructor() {
        this.previousMetrics = null;
      }
      getChangedMetrics(e4) {
        const t4 = ts().filterChangedMetrics(e4, this.previousMetrics);
        try {
          this.previousMetrics = JSON.parse(JSON.stringify(e4));
        } catch (i3) {
          n2.default.warn(r2.SessionsTag, "Failed to deep copy session metrics for previous state. Storing shallow copy.", i3), this.previousMetrics = Object.assign({}, e4);
        }
        return t4;
      }
      reset() {
        this.previousMetrics = null;
      }
      getPreviousMetrics() {
        return this.previousMetrics;
      }
    }
    var As = i2(4954), ws = i2.n(As);
    class _s {
      constructor(e4, t4) {
        this.suspensionTime = 0, this.suspended = false, this.timer = new (ws())(e4, t4);
      }
      start() {
        this.suspended || this.timer.start();
      }
      stop() {
        this.timer.stop();
      }
      get isRunning() {
        return this.timer.isRunning;
      }
      suspend() {
        this.suspended = true, this.suspensionTime = (/* @__PURE__ */ new Date()).getTime();
        const e4 = this.timer.chrono.startTime ? this.suspensionTime - this.timer.chrono.startTime : 0;
        return this.stop(), e4;
      }
      resume(e4) {
        this.suspended = false;
        const t4 = (/* @__PURE__ */ new Date()).getTime() - this.suspensionTime;
        return { shouldBeat: t4 < e4, diffTime: t4 };
      }
      isSuspended() {
        return this.suspended;
      }
      getTimer() {
        return this.timer;
      }
    }
    class Is {
      constructor(e4, t4, i3, s3, n3) {
        this.core = e4, this.options = t4, this.requestBuilder = i3, this.queueRequest = s3, this.isMethodPostEnabled = n3;
      }
      isPluginLogsEnabled() {
        return n2.default.debug(r2.SessionsTag, "isPluginLogsEnabled: " + this.options["debug.pluginLogs.enabled"]), ts().parseBoolean(this.options["debug.pluginLogs.enabled"]);
      }
      isPlayerLogsEnabled() {
        return n2.default.debug(r2.SessionsTag, "isPlayerLogsEnabled: " + this.options["debug.playerLogs.enabled"]), ts().parseBoolean(this.options["debug.playerLogs.enabled"]);
      }
      sendPluginLogs(e4, t4, i3) {
        if (!this.core.isUsingLegacy() && this.isPluginLogsEnabled()) {
          try {
            if (i3 && i3.logType && i3.logAction) {
              const e5 = this.core.getFastDataSessionToken();
              n2.default.notice(r2.SessionsTag, e5.length ? "[" + e5 + "] " : i3.logType + ": Action " + i3.logAction);
            }
          } catch (s3) {
          }
          if (i3.timemark = (/* @__PURE__ */ new Date()).getTime(), null !== (i3 = this.requestBuilder.buildParams(i3, t4)) && this.options.enabled) {
            const e5 = new fs(t4, i3);
            this.isMethodPostEnabled() && e5.setMethod(r2.Method.POST), this.queueRequest(e5);
          }
        }
      }
      logFireSessionStartEvent(e4) {
        const t4 = { logs: { data: e4 }, logAction: "startSession", logType: "pluginMethod" };
        this.sendPluginLogs("WILL_SEND_LOG_INFINITY_START", "app-analytics-plugin-logs", t4);
      }
      logFireSessionStopEvent(e4) {
        const t4 = { logs: { data: e4 }, logAction: "stopSession", logType: "pluginMethod" };
        this.sendPluginLogs("WILL_SEND_LOG_INFINITY_START", "app-analytics-plugin-logs", t4);
      }
      logFireSessionErrorEvent(e4, t4, i3 = "", s3 = "", n3 = 0, r3 = {}, a3 = {}) {
        const o2 = { logs: { data: { code: e4, msg: t4, errorType: i3, metadata: s3, duration: n3, dimensions: r3, values: a3 } }, logAction: "errorSession", logType: "pluginMethod" };
        this.sendPluginLogs("WILL_SEND_LOG_INFINITY_START", "app-analytics-plugin-logs", o2);
      }
      logFireEventListener(e4) {
        const t4 = { logs: { data: e4 }, logAction: "eventSession", logType: "pluginMethod" };
        this.sendPluginLogs("WILL_SEND_LOG_INFINITY_EVENT", "app-analytics-plugin-logs", t4);
      }
      logFireEventEndListener(e4) {
        const t4 = { logs: { data: e4 }, logAction: "eventEndSession", logType: "pluginMethod" };
        this.sendPluginLogs("WILL_SEND_LOG_INFINITY_EVENT_END", "app-analytics-plugin-logs", t4);
      }
      logFireNavListener(e4) {
        const t4 = { logs: { data: e4 }, logAction: "nav", logType: "pluginMethod" };
        this.sendPluginLogs("WILL_SEND_LOG_INFINITY_NAV", "app-analytics-plugin-logs", t4);
      }
    }
    class Ps {
      constructor(e4) {
        this.registeredPropertiesGetter = e4;
      }
      assembleForStart(e4 = {}, t4) {
        const i3 = this.buildBaseParams(e4, null, null, true, true, null == t4 ? void 0 : t4.hasEndDatetime);
        return this.parseInternalParams(i3);
      }
      assembleForStop(e4 = {}) {
        return this.parseInternalParams(e4);
      }
      assembleForEvent(e4 = "", t4 = {}, i3 = {}, s3 = {}, n3) {
        const r3 = this.buildBaseParams(t4, i3, e4, false, false, null == n3 ? void 0 : n3.hasEndDatetime);
        return Object.assign(r3.params, s3 || {}), this.parseInternalParams(r3);
      }
      assembleForEventEnd(e4 = "", t4 = {}) {
        const i3 = this.buildBaseParams(null, null, e4, false, false, false);
        return Object.assign(i3.params, t4 || {}), this.parseInternalParams(i3);
      }
      assembleForNav(e4 = {}, t4 = false) {
        const i3 = this.buildBaseParams(e4, null, null, true, t4, void 0);
        return this.parseInternalParams(i3);
      }
      assembleForError(e4, t4) {
        return e4.errorCode = t4.code, e4.errorMsg = t4.msg, e4.errorType = t4.errorType || "", e4.errorMetadata = t4.metadata || "", e4.duration = t4.duration || 0, e4;
      }
      buildBaseParams(e4, t4, i3, s3, a3, o2) {
        const c2 = {};
        i3 && (c2.name = i3), c2.dimensions = e4 || {}, c2.values = t4 || {};
        const l2 = this.registeredPropertiesGetter();
        if (l2) {
          for (const e5 in l2.dimensions) c2.dimensions[e5] = l2.dimensions[e5];
          for (const e5 in l2.values) c2.values[e5] = l2.values[e5];
        }
        const d2 = { params: c2 };
        s3 && (d2.params.dimensions.page && (d2.params.page = d2.params.dimensions.page, delete d2.params.dimensions.page), d2.params.dimensions.route && (d2.params.route = d2.params.dimensions.route, delete d2.params.dimensions.route), a3 || delete d2.params.dimensions, delete d2.params.values), o2 && (d2.params.hasEndDatetime = o2);
        try {
          d2.params && (d2.params.dimensions && "object" == typeof d2.params.dimensions && 0 === Object.keys(d2.params.dimensions).length && delete d2.params.dimensions, d2.params.values && "object" == typeof d2.params.values && 0 === Object.keys(d2.params.values).length && delete d2.params.values);
        } catch (u2) {
          n2.default.error(r2.SessionsTag, "Error removing empty dimensions and values from params json", u2);
        }
        return d2;
      }
      parseInternalParams(e4) {
        return e4 && (e4.params || e4) || {};
      }
    }
    var Rs = i2(1146);
    class Ds {
      constructor(e4, t4, i3, s3, n3) {
        this.core = e4, this.options = t4, this.requestBuilder = i3, this.requestHandler = s3, this.sessionContext = n3;
      }
      dispatch(e4, t4, i3, s3, a3) {
        if (!this.core.isUsingLegacy()) if (null !== (t4 = this.requestBuilder.buildParams(t4, e4, [this.sessionContext, new Rs.default(this.options)])) && this.options.enabled) {
          const n3 = new fs(e4, t4, void 0, i3, s3, a3);
          this.isMethodPostEnabled() && n3.setMethod(r2.Method.POST), this.requestHandler.queueRequest(n3);
        } else n2.default.warn(r2.SessionsTag, "Cannot send session request since either params are not available or options are disabled"), null == a3 || a3();
      }
      isMethodPostEnabled() {
        return this.options.method && "POST" === this.options.method.toUpperCase();
      }
    }
    class Ns {
      constructor(e4) {
        this.options = new (rs())(), this.core = t3.default.getInstance(), this.coreStorage = this.core.getCoreStorage(), this.requestHandler = new ys(this.options), this.accountCode = e4, this.requestBuilder = new (os())(), this.listenerBus = new Ss(), this.registeredPropertiesStore = new Es(this.coreStorage), this.metricsDiffer = new bs(), this.beatScheduler = new _s(this._sendBeat.bind(this), Ns.BEAT_INTERVAL), this.paramsAssembler = new Ps(() => this.registeredPropertiesStore.get()), this.requestDispatcher = new Ds(this.core, this.options, this.requestBuilder, this.requestHandler, this), this.pluginLogger = new Is(this.core, this.options, this.requestBuilder, this.requestHandler.queueRequest.bind(this.requestHandler), this.isMethodPostEnabled.bind(this)), this.requestHandler.onRequestQueued.push(this.onRequestQueued.bind(this)), this.requestHandler.onWillSendRequest.push(this.onWillSendRequest.bind(this)), this.requestHandler.onRequestSent.push(this.onRequestSent.bind(this)), this._lastNavigation = { page: "", route: "" };
      }
      destroy() {
        this.beatScheduler.stop(), this.requestHandler.destroy(), this.listenerBus.clear();
      }
      start(e4, t4 = {}, i3, s3, a3 = false) {
        if (this.core.isUsingLegacy()) return n2.default.warn(r2.SessionsTag, "Cannot start session since session is using legacy"), void (null == s3 || s3());
        e4 && this.setOptions(e4), this.registeredPropertiesStore.refresh(), this.pluginLogger.logFireSessionStartEvent(t4);
        const o2 = this.paramsAssembler.assembleForStart(t4);
        this.requestDispatcher.dispatch(ss().Service.SESSION_START, o2, a3, i3, s3);
      }
      stop(e4 = {}, t4, i3, s3 = false) {
        if (this.core.isUsingLegacy()) return n2.default.warn(r2.SessionsTag, "Cannot stop session since session is using legacy"), void (null == i3 || i3());
        this.pluginLogger.logFireSessionStopEvent(e4);
        const a3 = this.paramsAssembler.assembleForStop(e4);
        this.requestDispatcher.dispatch(ss().Service.SESSION_STOP, a3, s3, t4, i3), this.metricsDiffer.reset();
      }
      sendEvent(e4 = "", t4 = {}, i3 = {}, s3 = {}, a3 = false, o2, c2) {
        if (this.core.isUsingLegacy()) return n2.default.warn(r2.SessionsTag, "Cannot send session event since session is using legacy"), void (null == c2 || c2());
        this.pluginLogger.logFireEventListener(e4);
        const l2 = this.paramsAssembler.assembleForEvent(e4, t4, i3, s3, { hasEndDatetime: a3 });
        this.requestDispatcher.dispatch(ss().Service.EVENT, l2, false, o2, c2);
      }
      sendEventEnd(e4 = "", t4 = {}, i3, s3) {
        if (this.core.isUsingLegacy()) return n2.default.warn(r2.SessionsTag, "Cannot send session event since session is using legacy"), void (null == s3 || s3());
        this.pluginLogger.logFireEventEndListener(e4);
        const a3 = this.paramsAssembler.assembleForEventEnd(e4, t4);
        this.requestDispatcher.dispatch(ss().Service.EVENT_END, a3, false, i3, s3);
      }
      fireNav(e4 = {}, t4, i3) {
        if (this.core.isUsingLegacy()) return n2.default.warn(r2.SessionsTag, "Cannot send session navigation since session is using legacy"), void (null == i3 || i3());
        this.pluginLogger.logFireNavListener(e4);
        const s3 = this.paramsAssembler.assembleForNav(e4, false);
        this._checkDifferentNavigation(s3) ? (this.requestDispatcher.dispatch(ss().Service.NAV, s3, false, t4, i3), this._lastNavigation.page = s3.page, this._lastNavigation.route = s3.route) : (n2.default.warn(r2.SessionsTag, "Same navigation detected and ignored for Page and Route"), null == i3 || i3());
      }
      fireError(e4, t4, i3 = "", s3 = "", a3 = 0, o2 = {}, c2 = {}, l2, d2) {
        if (this.core.isUsingLegacy()) return n2.default.warn(r2.SessionsTag, "Cannot send session error since session is using legacy"), void (null == d2 || d2());
        this.pluginLogger.logFireSessionErrorEvent(e4, t4, i3, s3, a3, o2, c2);
        let u2 = this.paramsAssembler.assembleForEvent("", o2, c2, {}, { hasEndDatetime: false });
        u2 = this.paramsAssembler.assembleForError(u2, { code: e4, msg: t4, errorType: i3, metadata: s3, duration: a3 }), this.requestDispatcher.dispatch(ss().Service.SESSION_ERROR, u2, false, l2, d2);
      }
      _sendBeat(e4) {
        const t4 = { diffTime: e4 };
        this.requestDispatcher.dispatch(ss().Service.BEAT, t4, false);
      }
      _checkDifferentNavigation(e4) {
        e4 = e4 || {};
        const t4 = this._lastNavigation && e4.route === this._lastNavigation.route, i3 = this._lastNavigation && e4.page === this._lastNavigation.page;
        return !t4 || !i3;
      }
      suspend() {
        if (n2.default.notice(r2.SessionsTag, "Suspending session"), this.isActive()) {
          const e4 = this.beatScheduler.suspend();
          this._sendBeat(e4);
        } else this.beatScheduler.stop();
      }
      resume() {
        if (n2.default.notice(r2.SessionsTag, "Resuming session"), this.isActive()) {
          const e4 = this.core.getFastDataService().getSessionExpireTime(), { shouldBeat: t4, diffTime: i3 } = this.beatScheduler.resume(e4);
          t4 && this._sendBeat(i3), this.beatScheduler.start();
        }
      }
      setOptions(e4) {
        try {
          if (e4 && Object.keys(e4).length > 0) {
            const t4 = new (ls())(), i3 = {};
            for (const s3 in e4) t4.exists(s3) ? i3[t4.getNewName(s3)] = e4[s3] : i3[s3] = e4[s3];
            this.options && Object.keys(this.options).length > 0 ? Object.assign(this.options, i3) : this.options = i3, this.requestHandler && void 0 !== i3.maxWaitingRequests && this.requestHandler.setMaxWaitingRequests(i3.maxWaitingRequests);
          }
        } catch (t4) {
        }
      }
      getOptions() {
        return this.options;
      }
      isUsingLegacy() {
        return this.core.isUsingLegacy();
      }
      getAccountCode() {
        return this.accountCode;
      }
      isActive() {
        return this.requestHandler.isActive();
      }
      expiredSession() {
        return this.requestHandler.hasExpired();
      }
      flush(e4) {
        return this.requestHandler.flush(e4);
      }
      register(e4 = {}, t4 = {}) {
        this.registeredPropertiesStore.register(e4, t4);
      }
      registerOnce(e4, t4) {
        this.registeredPropertiesStore.registerOnce(e4, t4);
      }
      unregister() {
        this.registeredPropertiesStore.unregister();
      }
      onRequestQueued(e4) {
        this.listenerBus.fireListeners("queued", e4);
      }
      onWillSendRequest(e4) {
        e4.getService() === ss().Service.SESSION_STOP && this.beatScheduler.stop(), this.listenerBus.fireListeners("willSend", e4);
      }
      onRequestSent(e4) {
        e4.getService() === ss().Service.SESSION_STOP || this.beatScheduler.isRunning || this.beatScheduler.isSuspended() || this.beatScheduler.start(), this.listenerBus.fireListeners("sent", e4);
      }
      addListenerRequestQueued(e4) {
        e4 && this.listenerBus.addListener("queued", e4);
      }
      addListenerRequestWillSend(e4) {
        e4 && this.listenerBus.addListener("willSend", e4);
      }
      addListenerRequestSent(e4) {
        e4 && this.listenerBus.addListener("sent", e4);
      }
      getSessionMetrics() {
        const e4 = ts().getMetricsFrom(this.options["session.metrics"]) || {};
        return this.metricsDiffer.getChangedMetrics(e4);
      }
      isPlayerLogsEnabled() {
        return this.pluginLogger.isPlayerLogsEnabled();
      }
      isSimpleNewSession() {
        return !!this.options && ts().parseBoolean(this.options.simpleNewSession);
      }
      isPluginLogsEnabled() {
        return this.pluginLogger.isPluginLogsEnabled();
      }
      isMethodPostEnabled() {
        return this.options.method && this.options.method.toUpperCase() === Ts.POST;
      }
      getSessionRoot() {
        return this.core.getFastDataSessionToken();
      }
      getSessionHost() {
        return this.core.getFastDataSessionHost();
      }
      _sendPluginLogs(e4, t4, i3) {
        this.pluginLogger.sendPluginLogs(e4, t4, i3);
      }
      _logFireSessionStartEvent(e4) {
        this.pluginLogger.logFireSessionStartEvent(e4);
      }
      _logFireSessionErrorEvent(e4, t4, i3 = "", s3 = "", n3 = 0, r3 = {}, a3 = {}) {
        this.pluginLogger.logFireSessionErrorEvent(e4, t4, i3, s3, n3, r3, a3);
      }
      _logFireSessionStopEvent(e4) {
        this.pluginLogger.logFireSessionStopEvent(e4);
      }
      _logFireEventListener(e4) {
        this.pluginLogger.logFireEventListener(e4);
      }
      _logFireEventEndListener(e4) {
        this.pluginLogger.logFireEventEndListener(e4);
      }
      _logFireNavListener(e4) {
        this.pluginLogger.logFireNavListener(e4);
      }
    }
    Ns.BEAT_INTERVAL = 3e4;
    var Ls = i2(2602), Cs = i2(108);
    class Os {
      constructor(e4) {
        this.appAnalyticsStarted = false, this.appAnalyticsStopped = false, this.session = e4, this.session.addListenerRequestQueued(this.onRequestQueued.bind(this)), this.session.addListenerRequestWillSend(this.onRequestWillSend.bind(this)), this.session.addListenerRequestSent(this.onRequestSent.bind(this));
      }
      destroy() {
        this.session.destroy();
      }
      setOptions(e4) {
        this.session.setOptions(e4);
      }
      getOptions() {
        return this.session.getOptions();
      }
      newSession(e4, t4 = {}) {
        this.session.isUsingLegacy() || (this._logFireNewSessionListener(null != e4 ? e4 : {}, t4), this.session.isSimpleNewSession() || (this.appAnalyticsStarted || this.appAnalyticsStopped) && this.endSession(), e4 && this.setOptions(e4), this.begin(t4));
      }
      begin(e4 = {}) {
        this.session.isUsingLegacy() || (this._logBeginEvent(e4), this.appAnalyticsStopped && (this.appAnalyticsStopped = false), this.appAnalyticsStarted || (this.appAnalyticsStarted = true, this.session.expiredSession() || this.session.start(void 0, e4, void 0, void 0, true)));
      }
      endSession(e4 = {}) {
        this.session.isUsingLegacy() || this.appAnalyticsStarted && (this.appAnalyticsStopped = true, this.appAnalyticsStarted = false, this.session.stop(e4, void 0, void 0, true));
      }
      fireSessionStart(e4 = {}) {
        this.begin(e4);
      }
      fireSessionStop(e4 = {}) {
        this.endSession(e4);
      }
      fireEvent(e4 = "", t4 = {}, i3 = {}, s3 = {}, n3 = false) {
        this.session.sendEvent(e4, t4, i3, s3, n3);
      }
      fireEventEnd(e4 = "") {
        this.session.sendEventEnd(e4);
      }
      fireError(e4, t4, i3 = "", s3 = "", n3 = 0, r3 = {}, a3 = {}) {
        this.session.isUsingLegacy() || this.session.isActive() && this.session.fireError(e4, t4, i3, s3, n3, r3, a3);
      }
      trackAppError(e4, t4, i3, s3, n3, r3, a3, o2) {
        if (!this.ensureSessionStarted("track app error with code '".concat(e4, "'"))) return;
        const c2 = this.buildDimensionMap({ errorType: i3, errorSource: s3, page: r3, fatal: a3 });
        this.session.fireError(e4, t4, null != i3 ? i3 : "", null != n3 ? n3 : "", null != o2 ? o2 : 0, c2, {});
      }
      trackLogEvent(e4, t4, i3, s3, n3) {
        this.ensureSessionStarted("track log event with level '".concat(e4, "' and category '").concat(t4, "'")) && this.processSessionEvent("logEvent", { logLevel: e4, logCategory: t4, errorSource: i3, page: s3, metadata: n3 });
      }
      trackANREvent(e4, t4, i3) {
        this.ensureSessionStarted("track ANR event of type '".concat(e4, "'")) && this.processSessionEvent("anrEvent", { anrType: e4, page: t4 }, { duration: i3 });
      }
      trackLoginResult(e4, t4, i3, s3, n3, r3) {
        this.ensureSessionStarted("track login result with status '".concat(t4, "'")) && this.processSessionEvent("appLoginResult", { authType: e4, authStatus: t4, retryCounter: i3, page: s3 }, {}, { profileId: n3, username: r3 });
      }
      trackSignupResult(e4, t4, i3, s3, n3, r3) {
        this.ensureSessionStarted("track signup result with status '".concat(t4, "'")) && this.processSessionEvent("appSignupResult", { authType: e4, authStatus: t4, retryCounter: i3, page: s3 }, {}, { profileId: n3, username: r3 });
      }
      trackAppStatus(e4, t4, i3, s3, n3, r3, a3, o2) {
        this.ensureSessionStarted("track app status monitoring event") && this.processSessionEvent("appStatusMonitoring", { batteryLevel: e4, availableMemory: t4, networkType: i3, appForegroundBackground: s3, diskSpace: n3 }, { batteryPercentage: r3, memoryMB: a3, diskMB: o2 });
      }
      trackAPIResponse(e4, t4, i3, s3, n3, r3, a3) {
        this.ensureSessionStarted("track API response for endpoint '".concat(t4, "'")) && this.processSessionEvent("apiResponsePerformance", { apiProvider: e4, apiEndpoint: t4, method: i3, apiResponseCode: s3, httpStatus: n3.toString(), page: r3 }, { apiResponseTime: a3 });
      }
      trackEPGPerformance(e4, t4, i3, s3, n3) {
        this.ensureSessionStarted("track EPG performance for provider '".concat(e4, "'")) && this.processSessionEvent("epgPerformance", { epgProvider: e4, refreshStatus: t4, page: i3 }, { refreshDuration: s3, channelsLoaded: n3 });
      }
      trackRemoteControlEvent(e4, t4, i3, s3) {
        this.ensureSessionStarted("track remote control event for button '".concat(e4, "'")) && this.processSessionEvent("remoteControlEvent", { rcuButton: e4, actionTaken: t4, eventSuccess: i3, page: s3 });
      }
      fireCrashError(e4, t4, i3 = "", s3 = 0, n3 = {}, r3 = {}) {
        this.session.isUsingLegacy() || this.session.isActive() && this.session.fireError(e4, t4, "Crash", i3, s3, n3, r3);
      }
      fireNavigation(e4 = {}) {
        this.session.isUsingLegacy() || this.session.isActive() && (this.appAnalyticsStarted = true, this.session.fireNav(e4));
      }
      fireNav(e4 = {}) {
        this.fireNavigation(e4);
      }
      isActive() {
        return this.session.isActive();
      }
      isStarted() {
        return this.appAnalyticsStarted;
      }
      getSessionRoot() {
        return this.isActive() ? this.session.getSessionRoot() : null;
      }
      getSessionHost() {
        return this.isActive() ? this.session.getSessionHost() : null;
      }
      _logBeginEvent(e4) {
        const t4 = { logs: { data: e4 }, logAction: "beginSession", logType: "pluginMethod" };
        this.session._sendPluginLogs(ss().WillSendLog.WILL_SEND_LOG_INFINITY_BEGIN, ss().Service.APP_ANALYTICS_PLUGIN_LOGS, t4);
      }
      _logFireNewSessionListener(e4, t4) {
        const i3 = { logs: { data: e4, params: t4 }, logAction: "newSession", logType: "pluginMethod" };
        this.session._sendPluginLogs(ss().WillSendLog.WILL_SEND_LOG_INFINITY_NAV, ss().Service.APP_ANALYTICS_PLUGIN_LOGS, i3);
      }
      onRequestQueued(e4) {
        n2.default.debug(r2.AppAnalyticsTag, "Request queued", e4);
      }
      onRequestWillSend(e4) {
        n2.default.debug(r2.AppAnalyticsTag, "Request send", e4);
      }
      onRequestSent(e4) {
        n2.default.debug(r2.AppAnalyticsTag, "Request sent", e4);
      }
      ensureSessionStarted(e4) {
        return !!this.isStarted() || (n2.default.error(r2.AppAnalyticsTag, "Cannot ".concat(e4, " because AppAnalytics session is not started. Call fireSessionStart() first.")), false);
      }
      buildDimensionMap(e4 = {}) {
        const t4 = {};
        return Object.keys(e4).forEach((i3) => {
          const s3 = e4[i3];
          null != s3 && (t4[i3] = String(s3));
        }), t4;
      }
      buildMetricsMap(e4 = {}) {
        const t4 = {};
        return Object.keys(e4).forEach((i3) => {
          const s3 = e4[i3];
          if (null != s3) {
            const e5 = Number(s3);
            Number.isNaN(e5) || (t4[i3] = e5);
          }
        }), t4;
      }
      processSessionEvent(e4, t4 = {}, i3 = {}, s3 = {}, n3 = false) {
        const r3 = this.buildDimensionMap(t4), a3 = this.buildMetricsMap(i3), o2 = this.buildDimensionMap(s3);
        this.session.sendEvent(e4, r3, a3, o2, n3);
      }
      onSessionStart(e4) {
        this.session.addListenerRequestSent((t4) => {
          t4.getService() === Cs.A.Service.SESSION_START && e4();
        });
      }
      onSessionStop(e4) {
        this.session.addListenerRequestSent((t4) => {
          t4.getService() === Cs.A.Service.SESSION_STOP && e4();
        });
      }
    }
    var Bs, ks = i2(5804), xs = i2.n(ks);
    class Ms {
      constructor() {
        this.autoTrackNavigation = true, this.autoTrackAttribution = true, this.highlightContentAfter = 1e3, this.manageAnonymousUsers = false, this.pageRules = [];
      }
      static buildFromObject(e4) {
        let t4;
        return "object" == typeof e4 && null !== e4 ? (t4 = new Ms(), "boolean" == typeof e4.autoTrackNavigation && (t4.autoTrackNavigation = e4.autoTrackNavigation), "boolean" == typeof e4.autoTrackAttribution && (t4.autoTrackAttribution = e4.autoTrackAttribution), "number" == typeof e4.highlightContentAfter && (t4.highlightContentAfter = e4.highlightContentAfter), "boolean" == typeof e4.manageAnonymousUsers && (t4.manageAnonymousUsers = e4.manageAnonymousUsers), "object" == typeof e4.pageRules && Array.isArray(e4.pageRules) && (t4.pageRules = e4.pageRules)) : t4 = null, t4;
      }
      validate() {
        const e4 = new Ms();
        this.highlightContentAfter < 1e3 && (this.highlightContentAfter = e4.highlightContentAfter, n2.default.warn(r2.ProductAnalyticsTag, "Invalid higlightContentAfter value. Using default value instead."));
      }
    }
    window.npawtmConfig = window.npawtmConfig || {};
    class Us {
      constructor(e4) {
        this.fireEvent = e4, "undefined" == typeof window || "object" != typeof window.npawtmConfig ? this.config = null : this.config = window.npawtmConfig;
      }
      identify(e4) {
        let t4, i3;
        return i3 = null, t4 = [], this.config ? (i3 = this.getPage(e4), null === i3 ? n2.default.warn(r2.ProductAnalyticsTag, "no page found") : t4 = this.getEvents(i3)) : n2.default.warn(r2.ProductAnalyticsTag, "no config descriptor available"), "undefined" == typeof window ? n2.default.warn(r2.ProductAnalyticsTag, "Product Analytics Config: cannot bind events since DOM is not available") : t4.length > 0 && window.addEventListener("load", () => {
          this.bindElements(t4);
        }), i3;
      }
      getPage(e4) {
        let t4, i3, s3, n3, r3, a3 = null;
        if ("object" == typeof e4 && null !== e4 && this.config && this.config.urls && this.config.regexes && this.config.domains && this.config.domains.includes(e4.hostname.toLowerCase())) for (s3 = this.config.urls[e4.pathname], void 0 !== s3 && void 0 !== s3.page && (a3 = s3.page), t4 = e4.pathname + e4.search, r3 = 0; r3 < this.config.regexes.length && null === a3; r3++) i3 = this.config.regexes[r3], n3 = new RegExp(i3.regex), t4.match(n3) && (a3 = i3.page);
        return a3;
      }
      getEvents(e4) {
        let t4 = this.config && this.config.events ? this.config.events[e4] : null;
        return null == t4 && (t4 = []), t4;
      }
      bindElements(e4) {
        let t4, i3, s3, a3, o2;
        for (o2 = 0; o2 < e4.length; o2++) if (t4 = e4[o2], s3 = document.querySelector(t4.selector), null === s3) n2.default.warn(r2.ProductAnalyticsTag, "element " + t4.selector + " not found");
        else if (0 === t4.events.length) n2.default.warn(r2.ProductAnalyticsTag, "element " + t4.selector + " has no events to bind");
        else for (a3 = 0; a3 < t4.events.length; a3++) i3 = t4.events[a3], s3.npawEventInfo = t4, s3.npawEventType = i3, s3.addEventListener(i3, (e5) => {
          this.elementEvent(e5.currentTarget.npawEventInfo, e5.currentTarget.npawEventType);
        });
      }
      elementEvent(e4, t4) {
        const i3 = "[" + t4 + "] " + e4.name;
        this.fireEvent ? this.fireEvent(i3, t4, { uiElement: e4.name, eventName: i3, eventType: t4 }) : n2.default.warn(r2.ProductAnalyticsTag, "Cannot trigger event since no handler has been provided");
      }
    }
    !(function(e4) {
      e4.userProfile = "User Profile", e4.user = "User", e4.navigation = "Navigation", e4.attribution = "Attribution", e4.section = "Section", e4.epg = "EPG", e4.contentPlayback = "Content Playback", e4.search = "Search", e4.externalApplication = "External Application", e4.engagement = "Engagement", e4.interaction = "Interaction", e4.custom = "Custom Event";
    })(Bs || (Bs = {}));
    const Vs = Bs;
    var qs = i2(1577);
    class Fs {
      constructor(e4, t4, i3) {
        this.experimentCode = e4, this.variantCode = t4, this.variantPayload = i3;
      }
    }
    class Xs {
      static parse(e4) {
        let t4, i3;
        try {
          t4 = e4 || "" !== e4.trim() ? JSON.parse(e4) : null, Array.isArray(t4) ? (i3 = [], t4.forEach((e5) => {
            "object" == typeof e5 && null !== e5 || (e5 = {});
            const t5 = e5;
            let s3 = t5.experiment, n3 = t5.variant;
            "object" == typeof s3 && null !== s3 || (s3 = {}), "object" == typeof n3 && null !== n3 || (n3 = {});
            const r3 = "string" == typeof s3.code ? s3.code : "", a3 = "string" == typeof n3.code ? n3.code : "", o2 = n3.payload && "object" == typeof n3.payload ? n3.payload : null;
            "" === r3 && "" === a3 || null == i3 || i3.push(new Fs(r3, a3, o2));
          })) : i3 = null;
        } catch (s3) {
          n2.default.error(r2.ProductAnalyticsTag, "Error parsing experiments response:", s3), i3 = null;
        }
        return i3;
      }
      static fetch(e4, t4, i3, s3, n3, r3) {
        try {
          const a3 = new XMLHttpRequest();
          a3.open(e4, "".concat(t4).concat(qs.default.toQueryString(i3))), a3.onreadystatechange = () => {
            4 !== a3.readyState || (a3.status >= 200 && a3.status < 400 ? n3 && n3(a3.status, a3.responseText) : r3 && r3(a3.status));
          }, a3.onerror = () => {
            r3 && r3(-1);
          }, a3.ontimeout = () => {
            r3 && r3(-1);
          }, a3.send(s3);
        } catch (a3) {
          r3(-1);
        }
      }
      constructor(e4, t4, i3, s3) {
        this.accountCode = e4, this.userId = t4, this.profileId = i3, this.deviceId = s3, this.experimentVariants = [];
      }
      fetch() {
        const e4 = { accountCode: this.accountCode };
        this.userId && (e4.userId = this.userId), this.profileId && (e4.profileId = this.profileId), this.deviceId && (e4.deviceId = this.deviceId), Xs.fetch("GET", "https://experiments.npaw.com/assign", e4, null, (e5, t4) => {
          const i3 = Xs.parse(t4);
          i3 ? (this.experimentVariants = i3, n2.default.debug(r2.ProductAnalyticsTag, "Loaded ".concat(i3.length, " experiment variants"))) : (this.experimentVariants = [], n2.default.warn(r2.ProductAnalyticsTag, "Failed parsing experiment variants"));
        }, (e5) => {
          this.experimentVariants = [], n2.default.warn(r2.ProductAnalyticsTag, "Failed to fetch experiment variants: HTTP ".concat(e5));
        });
      }
      getVariant(e4) {
        return this.experimentVariants.find((t4) => t4.experimentCode === e4) || null;
      }
    }
    class Hs {
      constructor(e4, i3, s3, n3, r3) {
        if (this.session = e4, this.session.addListenerRequestQueued(this.onRequestQueued.bind(this)), this.session.addListenerRequestWillSend(this.onRequestWillSend.bind(this)), this.session.addListenerRequestSent(this.onRequestSent.bind(this)), this.initialized = false, this.settings = new Ms(), this.page = null, this.config = null, this.searchQuery = "", this.url = null, "undefined" != typeof window && void 0 !== window.location) try {
          this.url = new URL(window.location.href);
        } catch (a3) {
          this.url = null;
        }
        this.contentHighlighted = null, this.contentHighlightTimeout = null, this.pendingVideoEvents = {}, this.adapters = {}, this.getReferral = i3, this.setAnalyticsOptions = s3, this.addVideoRequestListener = n3, this.removeVideoRequestListener = r3, this.experiments = new Xs(t3.default.getInstance().getFastDataService().getAccountCode(), this.getUserId(), this.getProfileId(), this.getDeviceUUID()), this.videoListenerAccessor = this.videoListener.bind(this);
      }
      initialize(e4) {
        let t4;
        if (void 0 === e4) this.settings = new Ms(), n2.default.warn(r2.ProductAnalyticsTag, "Settings not supplied: using default ones.");
        else if (e4 instanceof Ms) this.settings = e4;
        else {
          const t5 = Ms.buildFromObject(e4);
          null === t5 ? (this.settings = new Ms(), n2.default.warn(r2.ProductAnalyticsTag, "Invalid settings supplied: using default ones.")) : this.settings = t5;
        }
        this.settings.validate(), this.config = new Us(this.fireEventInternal.bind(this)), this.identify(), this.initialized = true;
        const i3 = this.getUserId(), s3 = {};
        null === i3 ? Object.assign(s3, this.getAnonymousUserOptions()) : Object.assign(s3, this.getAuthenticatedUserOptions(i3, this.getProfileId())), this.setAnalyticsOptions(s3), this.session.isActive() && this.fetchExperimentVariants(), this.session.start(), this.settings.autoTrackNavigation && ("undefined" == typeof window ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot auto track cached navigation since DOM is not available.") : (window.removeEventListener("pageshow", this.trackNavigationCached), window.addEventListener("pageshow", this.trackNavigationCached.bind(this))), this.trackNavigationInternal()), this.settings.autoTrackAttribution && (t4 = null === this.url ? "" : this.url.search, this.trackAttributionInternal(new URLSearchParams(t4)));
      }
      identify() {
        let e4, t4, i3;
        for (null === this.config ? this.page = null : this.page = this.config.identify(this.url), i3 = 0; i3 < this.settings.pageRules.length && null === this.page && null !== this.url; i3++) if (e4 = this.settings.pageRules[i3], void 0 !== e4.rule && void 0 !== e4.page) {
          try {
            t4 = new RegExp(e4.rule);
          } catch (s3) {
            t4 = null, n2.default.warn(r2.ProductAnalyticsTag, "Error processing rule", e4.rule, e4.page);
          }
          null !== t4 && null !== this.url.pathname.match(t4) && (this.page = this.url.pathname.replace(t4, e4.page));
        }
        null === this.page && null !== this.url && (this.page = this.url.pathname);
      }
      destroy() {
        n2.default.warn(r2.ProductAnalyticsTag, "ProductAnalytics instance destroyed through destroy");
        for (const e4 of Object.keys(this.adapters)) this.removeAdapter(e4);
        this.contentFocusOut(), this.initialized = false, this.settings = new Ms(), this.page = null, this.config = null, this.searchQuery = "", this.url = null;
      }
      getAuthenticatedUserOptions(e4, t4) {
        return void 0 !== t4 && "" !== t4 || (t4 = null), { userId: e4, "user.type": "Registered", profileId: t4 };
      }
      getAnonymousUserOptions() {
        return { userId: this.settings.manageAnonymousUsers ? this.getDeviceUUID() : null, "user.type": "Unregistered", profileId: null };
      }
      getOptions() {
        return this.session.getOptions();
      }
      getUserId() {
        const e4 = this.getOptions();
        let t4;
        return t4 = Object.prototype.hasOwnProperty.call(e4, "userId") ? e4.userId : Object.prototype.hasOwnProperty.call(e4, "user.name") ? e4["user.name"] : null, void 0 === t4 ? t4 = null : "string" == typeof t4 && ("" !== t4.trim() && "unregistered user" !== t4.trim().toLowerCase() || (t4 = null)), t4;
      }
      getProfileId() {
        const e4 = this.getOptions();
        let t4;
        return t4 = Object.prototype.hasOwnProperty.call(e4, "profileId") ? e4.profileId : null, t4;
      }
      getDeviceUUID() {
        const e4 = this.getOptions();
        let t4;
        return t4 = e4["device.isAnonymous"] ? null : e4["device.id"] || new (xs())().getKey(), t4;
      }
      fetchExperimentVariants() {
        this.experiments = new Xs(t3.default.getInstance().getFastDataService().getAccountCode(), this.getUserId(), this.getProfileId(), this.getDeviceUUID()), this.experiments.fetch();
      }
      adapterTrackStart(e4) {
        this.initialized && this.trackPlayerInteraction("start", {}, {}, e4);
      }
      registerAdapter(e4, t4) {
        this.initialized && (e4 ? (this.removeAdapter(t4), this.adapters[this.getVideoKey(t4)] = e4, 1 === Object.keys(this.adapters).length && this.addVideoRequestListener(this.videoListenerAccessor)) : n2.default.warn(r2.ProductAnalyticsTag, "Cannot bind adapter start since adapter is unavailable."));
      }
      removeAdapter(e4) {
        e4 = this.getVideoKey(e4), delete this.adapters[e4], delete this.pendingVideoEvents[e4], 0 === Object.keys(this.adapters).length && this.removeVideoRequestListener(this.videoListenerAccessor);
      }
      getAdapter(e4) {
        return this.adapters[this.getVideoKey(e4)] || null;
      }
      getVideoKey(e4) {
        return e4 || Hs.VIDEOKEY_DEFAULT_IDENTIFIER;
      }
      videoListener(e4, t4, i3) {
        e4 === ss().Service.START && this.adapterTrackStart(t4);
      }
      newSession() {
        this.initialized ? (this.session.stop(), this.session.start()) : n2.default.warn(r2.ProductAnalyticsTag, "Cannot start a new session since Product Analytics is uninitialized.");
      }
      endSession() {
        this.initialized ? this.session.stop() : n2.default.warn(r2.ProductAnalyticsTag, "Cannot end session since Product Analytics is uninitialized.");
      }
      sessionActive() {
        return this.session.isActive();
      }
      loginSuccessful(e4, t4, i3, s3, a3) {
        if (this.checkState("log in successfully")) if ("string" != typeof e4 && "number" != typeof e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot log in successfully since userId is unavailable.");
        else if ("" === e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot log in successfully since userId is unset.");
        else {
          this.fireEventInternal("User Login Successful", Vs.user, { username: e4, paIsBounce: true, paIgnoreSession: true }, s3, a3), null != t4 && "" !== t4 && this._userProfileSelectedEvent(t4, i3, s3, a3);
          const n3 = this.getAuthenticatedUserOptions(e4, t4);
          this.setAnalyticsOptions(n3), this.newSession();
        }
      }
      loginUnsuccessful(e4, t4) {
        this.checkState("log in unsuccessful") && this.fireEventInternal("User Login Unsuccessful", Vs.user, { paIsBounce: true, paIgnoreSession: false }, e4, t4);
      }
      logout(e4, t4) {
        if (this.checkState("log out")) {
          this.fireEventInternal("User Logout", Vs.user, { paIsBounce: true, paIgnoreSession: false }, e4, t4);
          const i3 = this.getAnonymousUserOptions();
          this.setAnalyticsOptions(i3), this.newSession();
        }
      }
      userProfileCreated(e4, t4, i3, s3) {
        if (this.checkState("create user profile")) if ("string" != typeof e4 && "number" != typeof e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot create user profile since profileId is unavailable.");
        else if ("" === e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot create user profile since profileId is unset.");
        else {
          const n3 = this._getUserProfileDimensions(e4, t4, false);
          this.fireEventInternal("User Profile Created", Vs.userProfile, n3, i3, s3);
        }
      }
      userProfileSelected(e4, t4, i3, s3) {
        if (this.checkState("select user profile")) if ("string" != typeof e4 && "number" != typeof e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot select user profile since profileId is unavailable.");
        else if ("" === e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot select user profile since profileId is unset.");
        else {
          this._userProfileSelectedEvent(e4, t4, i3, s3);
          const n3 = this.getAuthenticatedUserOptions(this.getUserId(), e4);
          this.setAnalyticsOptions(n3), this.newSession();
        }
      }
      _userProfileSelectedEvent(e4, t4, i3, s3) {
        const n3 = this._getUserProfileDimensions(e4, t4, true);
        this.fireEventInternal("User Profile Selected", Vs.userProfile, n3, i3, s3);
      }
      userProfileDeleted(e4, t4, i3) {
        if (this.checkState("delete user profile")) if ("string" != typeof e4 && "number" != typeof e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot delete user profile since profileId is unavailable.");
        else if ("" === e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot delete user profile since profileId is unset.");
        else {
          const s3 = this._getUserProfileDimensions(e4, null, false);
          this.fireEventInternal("User Profile Deleted", Vs.userProfile, s3, t4, i3);
        }
      }
      _getUserProfileDimensions(e4, t4, i3) {
        const s3 = { profileId: e4, paIsBounce: true, paIgnoreSession: "boolean" == typeof i3 && i3 };
        return null != t4 && (s3.profileType = t4), s3;
      }
      trackNavByRoute(e4, t4, i3) {
        if (this.checkState("track navigation")) if ("string" != typeof e4 || "" === e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot track navigation since route has not been supplied.");
        else {
          let a3;
          try {
            a3 = new URL(e4);
          } catch (s3) {
            a3 = null;
          }
          null === a3 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track navigation since route is invalid.") : (this.url = a3, this.identify(), this.trackNavigationInternal(t4, i3));
        }
      }
      trackNavByName(e4, t4, i3) {
        this.checkState("track navigation") && ("string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track navigation since page is invalid.") : (this.page = e4, this.trackNavigationInternal(t4, i3)));
      }
      trackNavigationCached(e4) {
        e4.persisted && this.trackNavigationInternal();
      }
      trackNavigationInternal(e4, t4) {
        let i3, s3, n3;
        null === this.url ? (i3 = "", s3 = "", n3 = "") : (i3 = this.url.href, s3 = this.url.pathname, n3 = this.url.hostname), this.checkState("track navigation") && this.fireEventInternal("paNavigation", Vs.navigation, { paIsBounce: false, paIgnoreSession: false, paRoute: s3, paRouteDomain: n3, paFullRoute: i3, paReferrer: this.getReferral() || "" }, e4, t4, true);
      }
      trackAttribution(e4, t4, i3, s3, a3, o2, c2) {
        if (this.checkState("track attribution")) if (this.settings.autoTrackAttribution) n2.default.warn(r2.ProductAnalyticsTag, "Automatic attribution tracking is enabled: this request won't be processed.");
        else {
          const l2 = {};
          "string" == typeof e4 && (l2.utm_source = e4), "string" == typeof t4 && (l2.utm_medium = t4), "string" == typeof i3 && (l2.utm_campaign = i3), "string" == typeof s3 && (l2.utm_term = s3), "string" == typeof a3 && (l2.utm_content = a3), Object.keys(l2).length > 0 ? this.trackAttributionInternal(new URLSearchParams(l2), o2, c2) : n2.default.warn(r2.ProductAnalyticsTag, "Cannot track attribution since parameters are invalid.");
        }
      }
      trackAttributionInternal(e4, t4, i3) {
        const s3 = this._getUTMParams(e4), n3 = null === this.url ? "" : this.url.href;
        this.checkState("track attribution") && s3 && this.fireEventInternal("Attribution", Vs.attribution, Object.assign({ paIsBounce: true, paIgnoreSession: false, utmUrl: n3 }, s3), t4, i3);
      }
      _getUTMParams(e4) {
        let t4, i3, s3;
        const n3 = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"], r3 = {};
        return e4.forEach(function(e5, a3) {
          i3 = n3.indexOf(a3.toLowerCase()), -1 !== i3 && (s3 = n3[i3], t4 = s3.split("_"), t4.length > 1 && (s3 = t4[0] + t4[1].charAt(0).toUpperCase() + t4[1].slice(1)), r3[s3] = e5);
        }), Object.keys(r3).length > 0 ? r3 : null;
      }
      trackSectionVisible(e4, t4, i3, s3) {
        this.checkState("track section visible") && ("string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track section visible since section is invalid.") : Hs.checkCoordinate(t4) ? this.fireEventInternal("Section Visible", Vs.section, { paIsBounce: true, paIgnoreSession: false, sectionOrder: t4, section: e4 }, i3, s3) : n2.default.warn(r2.ProductAnalyticsTag, "Cannot track section visible since sectionOrder is invalid."));
      }
      trackSectionHidden(e4, t4, i3, s3) {
        this.checkState("track section hidden") && ("string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track section hidden since section is invalid.") : Hs.checkCoordinate(t4) ? this.fireEventInternal("Section Hidden", Vs.section, { paIsBounce: true, paIgnoreSession: false, sectionOrder: t4, section: e4 }, i3, s3) : n2.default.warn(r2.ProductAnalyticsTag, "Cannot track section hidden since sectionOrder is invalid."));
      }
      contentFocusIn(e4, t4, i3, s3, n3, r3, a3, o2) {
        this.contentFocusOut(), this.checkState("track content highlight") && this.checkSectionCoordinates(e4, t4, i3, s3, n3, "content highlight") && (this.contentHighlighted = { sectionOrder: t4, section: e4, column: i3, row: s3, contentLink: n3, contentLinkType: r3, dimensions: a3, metrics: o2 }, this.contentHighlightTimeout = setTimeout(this._trackContentHiglight.bind(this), this.settings.highlightContentAfter));
      }
      contentFocusOut() {
        null !== this.contentHighlightTimeout && clearTimeout(this.contentHighlightTimeout), this.contentHighlighted = null, this.contentHighlightTimeout = null;
      }
      _trackContentHiglight() {
        this.contentHighlighted ? this.fireEventInternal("Section Content Highlight", Vs.section, Hs.buildSectionPlacementDimensions(true, false, this.contentHighlighted.section, this.contentHighlighted.sectionOrder, this.contentHighlighted.column, this.contentHighlighted.row, this.contentHighlighted.contentLink, this.contentHighlighted.contentLinkType), this.contentHighlighted.dimensions, this.contentHighlighted.metrics) : n2.default.warn(r2.ProductAnalyticsTag, "Cannot highlight content since no content is selected");
      }
      trackContentClick(e4, t4, i3, s3, n3, r3, a3, o2) {
        this.checkState("track content click") && this.checkSectionCoordinates(e4, t4, i3, s3, n3, "content click") && this.fireEventInternal("Section Content Click", Vs.section, Hs.buildSectionPlacementDimensions(false, false, e4, t4, i3, s3, n3, r3), a3, o2);
      }
      trackPlayVOD(e4, t4, i3, s3, n3, r3, a3, o2, c2, l2) {
        const d2 = [];
        d2.push({ contentLink: e4, contentLinkType: "contentId" }), d2.push({ contentLink: t4, contentLinkType: "movieGroupTitle" }), d2.push({ contentLink: i3, contentLinkType: "movieGroupId" }), d2.push({ contentLink: s3, contentLinkType: "seriesSeasonTitle" }), d2.push({ contentLink: n3, contentLinkType: "seriesSeasonId" }), d2.push({ contentLink: r3, contentLinkType: "seriesTitle" }), d2.push({ contentLink: a3, contentLinkType: "seriesId" }), this.trackPlayItems(d2, o2, c2, l2);
      }
      trackPlayEPG(e4, t4, i3, s3, n3) {
        const r3 = [];
        r3.push({ contentLink: e4, contentLinkType: "channelId" }), r3.push({ contentLink: t4, contentLinkType: "epgId" }), this.trackPlayItems(r3, i3, s3, n3);
      }
      trackPlayItems(e4, t4, i3, s3) {
        e4.forEach((e5) => {
          Hs.checkContentLink(e5.contentLink) && Hs.checkContentLinkType(e5.contentLinkType) && this.trackPlay(e5.contentLink, e5.contentLinkType, t4, i3, s3);
        });
      }
      trackPlay(e4, t4, i3, s3, a3) {
        this.checkState("track play") && (Hs.checkContentLink(e4) ? this.handlePlayerEvent("Content Play", e4, t4, i3 || {}, s3 || {}, this.getVideoKey(a3)) : n2.default.warn(r2.ProductAnalyticsTag, "Cannot track play since contentLink is invalid."));
      }
      trackPlayerInteraction(e4, t4, i3, s3) {
        if (this.checkState("track player interaction")) if ("string" != typeof e4 || "" === e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot track player interaction since interaction name is invalid.");
        else {
          const n3 = "Content Play " + e4, r3 = null, a3 = null;
          this.handlePlayerEvent(n3, r3, a3, t4 || {}, i3 || {}, this.getVideoKey(s3));
        }
      }
      handlePlayerEvent(e4, t4, i3, s3, a3, o2) {
        var c2;
        const l2 = this.getAdapter(o2);
        null == l2 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track player event since video adapter is not available") : l2.flags.isStarted ? (null === (c2 = this.pendingVideoEvents[o2]) || void 0 === c2 || c2.forEach((e5) => {
          this.trackPlayerEvent(e5.eventName, e5.contentLink, e5.contentLinkType, e5.dimensions, e5.metrics, e5.videoKey);
        }), delete this.pendingVideoEvents[o2], this.trackPlayerEvent(e4, t4, i3, s3, a3, o2)) : (null == this.pendingVideoEvents[o2] && (this.pendingVideoEvents[o2] = []), this.pendingVideoEvents[o2].push({ eventName: e4, contentLink: t4, contentLinkType: i3, dimensions: s3, metrics: a3, videoKey: o2 }));
      }
      trackPlayerEvent(e4, t4, i3, s3, n3, r3) {
        const a3 = { paIsBounce: false, paIgnoreSession: false };
        null !== t4 && Object.assign(a3, Hs.buildContentLinkDimensions(t4, i3)), this.fireEventAdapter(e4, a3, s3, n3, r3);
      }
      trackSearchQuery(e4, t4, i3) {
        this.checkState("track search query") && ("string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track search query since no searchQuery has been supplied.") : (this.searchQuery = e4, this.fireEventInternal("Search Query", Vs.search, { paIsBounce: false, paIgnoreSession: false, query: this.searchQuery }, t4, i3)));
      }
      trackSearchResult(e4, t4, i3, s3) {
        if (this.checkState("track search result")) if ("number" != typeof e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot track search result since resultCount is invalid.");
        else {
          const n3 = "string" == typeof t4 && "" !== t4 ? t4 : this.searchQuery;
          this.fireEventInternal("Search Results", Vs.search, { paIsBounce: true, paIgnoreSession: false, query: n3, resultCount: e4 }, i3, s3);
        }
      }
      trackSearchClick(e4, t4, i3, s3, n3, r3, a3, o2, c2) {
        const l2 = "string" == typeof e4 && "" !== e4 ? e4 : "Search", d2 = Hs.checkCoordinate(t4) ? t4 : 0;
        if (this.checkState("track search click") && this.checkSectionCoordinates(l2, d2, i3, s3, n3, "search click")) {
          const e5 = "string" == typeof a3 && "" !== a3 ? a3 : this.searchQuery, t5 = Hs.buildSectionPlacementDimensions(false, false, l2, d2, i3, s3, n3, r3);
          t5.query = e5, this.fireEventInternal("Search Result Click", Vs.search, t5, o2, c2);
        }
      }
      trackEPGClick(e4, t4, i3, s3, a3, o2, c2, l2) {
        const d2 = "track EPG content click";
        if (this.checkState(d2)) if (Hs.checkContentLink(a3)) if (Hs.checkContentLinkType(o2)) {
          const n3 = { paIsBounce: false, paIgnoreSession: false, contentLink: a3, contentLinkType: o2 };
          ("string" == typeof e4 && "" !== e4 || "number" == typeof e4) && (n3.channelId = e4), Hs.checkEpgId(t4) && (n3.epgId = t4), "string" == typeof i3 && "" !== i3 && (n3.epgMode = i3), Hs.checkContentId(s3) && (n3.contentId = s3), this.fireEventInternal("EPG Click", Vs.epg, n3, c2, l2);
        } else n2.default.warn(r2.ProductAnalyticsTag, "Cannot ".concat(d2, " since content link type is invalid."));
        else n2.default.warn(r2.ProductAnalyticsTag, "Cannot ".concat(d2, " since content link is invalid."));
      }
      trackExternalAppLaunch(e4, t4, i3) {
        this.checkState("track external application launch") && ("string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track external application launch since appName is invalid.") : this.fireEventInternal("External Application Launch", Vs.externalApplication, { paIsBounce: false, paIgnoreSession: false, paExtAppName: e4 }, t4, i3));
      }
      trackExternalAppExit(e4, t4, i3) {
        this.checkState("track external application exit") && ("string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track external application exit since appName is invalid.") : this.fireEventInternal("External Application Exit", Vs.externalApplication, { paIsBounce: false, paIgnoreSession: false, paExtAppName: e4 }, t4, i3));
      }
      trackEngagementEvent(e4, t4, i3, s3, a3) {
        if (this.checkState("track engagement")) if ("string" != typeof e4 || "" === e4) n2.default.warn(r2.ProductAnalyticsTag, "Cannot track engagement event since eventName is invalid.");
        else {
          let o2 = false;
          const c2 = { paIsBounce: false, paIgnoreSession: false };
          Hs.checkContentId(t4) && (c2.contentId = t4, o2 = true), Hs.checkEpgId(i3) && (c2.epgId = i3, o2 = true), o2 || n2.default.warn(r2.ProductAnalyticsTag, "Tracking engagement event without contentId or epgId."), this.fireEventInternal("Engagement " + e4, Vs.engagement, c2, s3, a3);
        }
      }
      trackClick(e4, t4, i3, s3) {
        "boolean" != typeof s3 && (s3 = false), this.checkState("track click event") && ("string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Click cannot be tracked since controlName is invalid.") : this.fireEventInternal("Click", Vs.interaction, { paIsBounce: false, paIgnoreSession: false, controlName: e4 }, t4, i3, s3));
      }
      trackEvent(e4, t4, i3, s3) {
        "boolean" != typeof s3 && (s3 = false), this.checkState("track custom event") && ("string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Event cannot be tracked since eventName is invalid.") : this.fireEventInternal("Custom " + e4, Vs.custom, { paIsBounce: false, paIgnoreSession: false }, t4, i3, s3));
      }
      fireEventInternal(e4, t4, i3 = {}, s3 = {}, a3 = {}, o2 = false) {
        n2.default.notice(r2.ProductAnalyticsTag, e4);
        const c2 = this.buildDimensions(t4, i3, s3);
        this.session.sendEvent(e4, c2.custom, a3, c2.top, o2);
      }
      fireEventAdapter(e4, t4, i3, s3, a3) {
        n2.default.notice(r2.ProductAnalyticsTag, e4);
        const o2 = this.getAdapter(a3);
        if (o2) {
          const n3 = this.buildDimensions(Vs.contentPlayback, t4, i3);
          o2.fireEvent(e4, n3.custom, s3, n3.top);
        } else n2.default.warn(r2.ProductAnalyticsTag, "Cannot fire " + e4 + " event since adapter is unavailable.");
      }
      buildDimensions(e4, t4 = {}, i3 = {}) {
        let s3;
        s3 = { paPage: this.page }, "string" == typeof t4.contentLinkType && (t4.contentLinkType = t4.contentLinkType.toLowerCase()), s3 = Object.assign(s3, t4), s3 = Object.assign(s3, i3), s3 = Object.assign(s3, { eventType: e4, eventSource: "Product Analytics" });
        const n3 = ["contentid", "contentId", "contentID", "utmSource", "utmMedium", "utmCampaign", "utmTerm", "utmContent", "profileId", "profile_id", "username"], r3 = {};
        for (const a3 in s3) Object.prototype.hasOwnProperty.call(s3, a3) && -1 !== n3.indexOf(a3) && (r3[a3] = s3[a3]);
        return n3.forEach(function(e5) {
          delete s3[e5];
        }), { custom: s3, top: r3 };
      }
      static buildSectionPlacementDimensions(e4, t4, i3, s3, n3, r3, a3, o2) {
        const c2 = { paIsBounce: e4, paIgnoreSession: t4, sectionOrder: s3, section: i3, column: n3, row: r3 };
        return Object.assign(c2, Hs.buildContentLinkDimensions(a3, o2)), c2;
      }
      static buildContentLinkDimensions(e4, t4) {
        Hs.checkContentLinkType(t4) || (t4 = "contentId");
        const i3 = { contentLink: e4, contentLinkType: t4 };
        return "string" == typeof t4 && "contentid" === t4.toLowerCase() && (i3.contentId = e4), i3;
      }
      checkState(e4) {
        let t4;
        return this.initialized ? t4 = true : (t4 = false, n2.default.warn("Cannot " + e4 + " since Product Analytics is uninitialized.")), t4;
      }
      checkSectionCoordinates(e4, t4, i3, s3, a3, o2) {
        let c2 = false;
        return "string" != typeof e4 || "" === e4 ? n2.default.warn(r2.ProductAnalyticsTag, "Cannot track " + o2 + " since section is invalid.") : Hs.checkCoordinate(t4) ? Hs.checkCoordinate(i3) ? Hs.checkCoordinate(s3) ? Hs.checkContentLink(a3) ? c2 = true : n2.default.warn(r2.ProductAnalyticsTag, "Cannot track " + o2 + " since content link is invalid.") : n2.default.warn(r2.ProductAnalyticsTag, "Cannot track " + o2 + " since row is invalid.") : n2.default.warn(r2.ProductAnalyticsTag, "Cannot track " + o2 + " since column is invalid.") : n2.default.warn(r2.ProductAnalyticsTag, "Cannot track " + o2 + " since sectionOrder is invalid."), c2;
      }
      static checkCoordinate(e4) {
        return "number" == typeof e4 && e4 >= 0;
      }
      static checkContentLink(e4) {
        return "string" == typeof e4 && "" !== e4;
      }
      static checkContentLinkType(e4) {
        return "string" == typeof e4 && "" !== e4;
      }
      static checkContentId(e4) {
        return "string" == typeof e4 && "" !== e4 || "number" == typeof e4;
      }
      static checkEpgId(e4) {
        return "string" == typeof e4 && "" !== e4 || "number" == typeof e4;
      }
      onRequestQueued(e4) {
      }
      onRequestWillSend(e4) {
      }
      onRequestSent(e4) {
        switch (e4.getService()) {
          case ss().Service.SESSION_START:
          case ss().Service.SESSION_STOP:
            this.fetchExperimentVariants();
        }
      }
    }
    Hs.VIDEOKEY_DEFAULT_IDENTIFIER = "default", i2.g.LogLevel = n2.LogLevel, i2.g.NpawPluginOptions = Ls.A;
    class Gs {
      constructor(e4, i3) {
        this.core = t3.default.getInstance(e4, i3, true), this.cdnBalancer = new zi(e4, i3), this.session = new Ns(e4), this.appAnalytics = new Os(this.session), this.videoAnalytics = new (Ji()).Plugin(this.appAnalytics, this.session), this.productAnalytics = new Hs(this.session, this.videoAnalytics.getReferral.bind(this.videoAnalytics), this.setAnalyticsOptions.bind(this), this.videoAnalytics.addOnWillSendRequestListener.bind(this.videoAnalytics), this.videoAnalytics.removeOnWillSendRequestListener.bind(this.videoAnalytics)), this.diagnostic = Qi.getInstance(true);
      }
      destroy() {
        var e4;
        null === (e4 = this.cdnBalancer) || void 0 === e4 || e4.destroy(), this.videoAnalytics.videos.getVideoKeys().forEach((e5) => {
          var t4, i3;
          void 0 !== this.videoAnalytics && (null === (t4 = this.videoAnalytics.getAdapter(e5)) || void 0 === t4 || t4.fireStop(), null === (i3 = this.videoAnalytics.getAdsAdapter(e5)) || void 0 === i3 || i3.fireStop());
        }), this.videoAnalytics.destroy(), this.productAnalytics.destroy(), this.session.destroy(), this.core.destroy();
      }
      setLogLevel(e4) {
        n2.default.setLogLevel(e4);
      }
      isBalancerSupported() {
        var e4;
        return !(!this.cdnBalancer || !(null === (e4 = this.cdnBalancer) || void 0 === e4 ? void 0 : e4.isCdnBalancerSupported())) || (n2.default.warn(r2.AnalyticsTag, "Balancer is not available in this build."), false);
      }
      setBalancerOptions(e4) {
        var t4;
        this.isBalancerSupported() && (null === (t4 = this.cdnBalancer) || void 0 === t4 || t4.setOptions(e4));
      }
      setManifestResource(e4) {
        this.isBalancerSupported() && this.cdnBalancer.setManifestResource(e4);
      }
      addInterceptor(e4, t4) {
        this.isBalancerSupported() && this.cdnBalancer.addInterceptor(e4, t4);
      }
      getBitmovinSendHttpRequest() {
        return this.isBalancerSupported() ? this.cdnBalancer.getBitmovinSendHttpRequest() : void 0;
      }
      getRecommendedManifest() {
        return this.isBalancerSupported() ? this.cdnBalancer.getRecommendedManifest() : void 0;
      }
      isBalancerEnabled() {
        var e4;
        return !(!this.cdnBalancer || !(null === (e4 = this.cdnBalancer) || void 0 === e4 ? void 0 : e4.isCdnBalancerSupported())) && this.cdnBalancer.getIsEnabled();
      }
      setChronoDuration(e4, t4, i3) {
        this.videoAnalytics.setChronoDuration(e4, t4, i3);
      }
      startChrono(e4, t4) {
        this.videoAnalytics.startChrono(e4, t4);
      }
      stopChrono(e4, t4) {
        this.videoAnalytics.stopChrono(e4, t4);
      }
      registerAdapter(e4, t4, i3, s3, n3) {
        this.core.isUsingLegacy() || this.registerAdapterInModule(false, e4, t4, i3, s3, n3);
      }
      registerAdapterFromClass(e4, t4, i3, s3, a3) {
        void 0 !== t4 && "function" == typeof t4 ? this.registerAdapterFromClassInModule(false, e4, new t4(), i3, s3, a3) : n2.default.error(r2.AnalyticsTag, "Adapter is not valid");
      }
      registerAdapterFromString(e4, t4, i3, s3, a3) {
        void 0 !== t4 && "string" == typeof t4 ? (this.videoAnalytics.registerAdapter(e4, t4, i3, s3), this.registerAdapterProductAnalytics(s3), null == a3 || a3()) : n2.default.error(r2.AnalyticsTag, "The provided adapter is not from a valid type");
      }
      registerDefaultAdapter(e4, t4) {
        this.core.isUsingLegacy() || (this.videoAnalytics.registerAdapter(void 0, {}, t4, e4), this.registerAdapterProductAnalytics(e4));
      }
      removeAdapter(e4) {
        this.core.isUsingLegacy() || (e4 && this.videoAnalytics.videos.existsVideo(e4) && this.getAdapter(e4) && this.getAdapter(e4).fireStop && this.getAdapter(e4).fireStop(), this.productAnalytics.removeAdapter(e4), this.videoAnalytics.removeAdapter(e4));
      }
      getAdapter(e4) {
        return this.videoAnalytics.getAdapter(e4);
      }
      getAdsAdapter(e4) {
        return void 0 !== this.videoAnalytics ? this.videoAnalytics.getAdsAdapter(e4) : void 0;
      }
      registerAdsAdapter(e4, t4, i3, s3, n3) {
        this.core.isUsingLegacy() || this.registerAdapterInModule(true, e4, t4, i3, s3, n3);
      }
      registerAdsAdapterFromClass(e4, t4, i3, s3, a3) {
        void 0 !== t4 && "function" == typeof t4 ? this.registerAdapterFromClassInModule(true, e4, new t4(), i3, s3, a3) : n2.default.error(r2.AnalyticsTag, "Adapter is not valid");
      }
      registerAdsAdapterFromString(e4, t4, i3, s3, a3) {
        void 0 !== t4 && "string" == typeof t4 ? (this.videoAnalytics.registerAdsAdapter(e4, t4, i3, s3), null == a3 || a3()) : n2.default.error(r2.AnalyticsTag, "The provided adapter is not from a valid type");
      }
      updateAdsAdapter(e4, t4) {
        t4 = null != t4 ? t4 : "default", void 0 !== e4 && "" != e4 ? this.videoAnalytics.updateAdsAdapter(e4, t4) : n2.default.debug(r2.AnalyticsTag, "Invalid ads adapter name");
      }
      registerDefaultAdsAdapter(e4, t4) {
        this.core.isUsingLegacy() || this.videoAnalytics.registerAdsAdapter(void 0, "{}", t4, e4);
      }
      removeAdsAdapter(e4) {
        this.core.isUsingLegacy() || this.videoAnalytics.removeAdsAdapter(e4);
      }
      setAnalyticsOptions(e4) {
        this.core.isUsingLegacy() || (this.videoAnalytics.setOptions(e4), this.session.setOptions(this.videoAnalytics.options), this.core.setOptions(this.videoAnalytics.options));
      }
      setVideoOptions(e4, t4) {
        e4 ? this.videoAnalytics.setVideoOptions(e4, null != t4 ? t4 : "default") : n2.default.debug(r2.AnalyticsTag, "Provided options object is not valid");
      }
      updateMetrics(e4, t4) {
        e4 ? this.videoAnalytics.updateCustomMetrics(e4, null != t4 ? t4 : "default") : n2.default.debug(r2.AnalyticsTag, "Provided metrics object is not valid");
      }
      fireOfflineEvents() {
        this.core.isUsingLegacy() || (this.videoAnalytics.videos.getVideoKeys().length > 0 ? n2.default.notice(r2.AnalyticsTag, "Unable to send offline events because there's at least one adapter registered") : this.core.sendOfflineEvents());
      }
      registerAdapterFromClassInModule(e4, t4, i3, s3, n3, r3) {
        e4 ? this.videoAnalytics.registerAdsAdapter(t4, i3, s3, n3) : (this.videoAnalytics.registerAdapter(t4, i3, s3, n3), this.registerAdapterProductAnalytics(n3)), null == r3 || r3();
      }
      registerAdapterInModule(e4, t4, i3, s3, r3, a3) {
        if (0 === i3.length && n2.default.error("Adapter URL can't be empty!"), "undefined" != typeof fetch) fetch(i3).then((e5) => e5.json()).then((i4) => {
          const n3 = JSON.stringify(i4);
          e4 ? this.videoAnalytics.registerAdsAdapter(t4, n3, s3, r3) : (this.videoAnalytics.registerAdapter(t4, n3, s3, r3), this.registerAdapterProductAnalytics(r3)), null == a3 || a3();
        });
        else {
          const n3 = new XMLHttpRequest();
          n3.addEventListener("readystatechange", () => {
            if (4 === n3.readyState && n3.status >= 200 && n3.status < 400) {
              const i4 = n3.response;
              e4 ? this.videoAnalytics.registerAdsAdapter(t4, i4, s3, r3) : (this.videoAnalytics.registerAdapter(t4, i4, s3, r3), this.registerAdapterProductAnalytics(r3)), null == a3 || a3();
            }
          }), n3.open("GET", i3), n3.send();
        }
      }
      registerAdapterProductAnalytics(e4) {
        const t4 = this.videoAnalytics.getAdapter(e4);
        this.productAnalytics.registerAdapter(t4, e4);
      }
    }
  })(), s2.default;
})());
const r = e(n), a = t({ __proto__: null, default: r }, [n]);
export { a as N, r as a };
