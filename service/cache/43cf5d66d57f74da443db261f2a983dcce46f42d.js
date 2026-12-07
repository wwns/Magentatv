import { u as e, N as t, Z as n, n as i, d6 as o, p as r, d7 as l, d8 as a, d9 as s, cD as c, da as d, cC as u, db as h, dc as f, dd as p, de as g, df as m, dg as v, dh as S, r as C, di as _, dj as x, dk as y, dl as b, v as w, q as T, j as L, P as z, dm as R, dn as I, dp as A, dq as k, dr as E, ds as P, ah as O, U as M, dt as D, du as N, dv as F, dw as j, F as H, D as B, dx as G, aC as W, aK as U, aO as V, b6 as q, dy as K, dz as Y, dA as X, aL as Z, s as Q, f as J, g as $, t as ee, E as te, dB as ne, aT as ie, dC as oe, dD as re, dE as le, dF as ae, i as se, k as ce, dG as de, dH as ue, c4 as he, dI as fe, br as pe, ai as ge, dJ as me, ay as ve, bR as Se, dK as Ce, dL as _e, dM as xe, dN as ye, dO as be, K as we, Q as Te, a as Le, b as ze, T as Re, dP as Ie, cP as Ae, V as ke, W as Ee, dQ as Pe, w as Oe, dR as Me, dS as De, dT as Ne, dU as Fe, dV as je, dW as He, c8 as Be, a1 as Ge, a2 as We, aS as Ue, aE as Ve, dX as qe, aD as Ke, dY as Ye, dZ as Xe, aN as Ze, d_ as Qe, d$ as Je, e0 as $e, e1 as et, ak as tt, _ as nt, $ as it, e2 as ot, e3 as rt, e4 as lt, e5 as at, e6 as st, e7 as ct, e8 as dt, e9 as ut, ea as ht, cB as ft, eb as pt, ec as gt, ed as mt, ee as vt, ef as St, eg as Ct, eh as _t, ei as xt, B as yt, c5 as bt, ej as wt, ek as Tt, el as Lt, em as zt, en as Rt, eo as It, ep as At, eq as kt, er as Et, es as Pt, cw as Ot, et as Mt, cp as Dt, cq as Nt, cx as Ft, eu as jt, ev as Ht, a4 as Bt, ew as Gt, bC as Wt, ex as Ut, x as Vt, ey as qt, ez as Kt, eA as Yt, bA as Xt, bB as Zt, a8 as Qt, eB as Jt, ab as $t, eC as en, eD as tn, eE as nn, eF as on, aQ as rn, eG as ln, d5 as an, d1 as sn, eH as cn, eI as dn, eJ as un, eK as hn, a_ as fn, a$ as pn } from "./index-Dm4QOFeS.js";
import { e as gn, r as mn } from "./listen-CDUEvPtp.js";
import { s as vn, r as Sn } from "./series_recording-afTwQ9MC.js";
import { a as Cn } from "./SingleChannelSubscribeOptions-DLEkjm7X.js";
import { c as _n } from "./channelFallbackImg-DgC7jbSF.js";
import { a as xn } from "./addChannel-BJT31S0y.js";
import { i as yn } from "./isPlaybackRestricted-DqhDjUMA.js";
import { g as bn, s as wn } from "./selected-BiSR1Wj1.js";
import { C as Tn } from "./ChannelSubscription-BdOZ_az-.js";
import "./call-DwBdOmBZ.js";
import "./getFormattedCurrency-DzZnCLr-.js";
const Ln = e.div.withConfig({ componentId: "sc-687e8368-0" })(["background-color:black;width:100%;.footer{position:", ";}"], (e2) => e2.error ? "absolute" : "static"), zn = e.div.withConfig({ componentId: "sc-687e8368-1" })(["height:", "px;z-index:", ";position:relative;width:0px;"], t, n.EIGHT), Rn = e.div.withConfig({ componentId: "sc-687e8368-3" })(["display:flex;padding:20px 15px 16px 32px;position:sticky;background-color:black;z-index:", ";top:", "px;width:100%;height:", "px;.filter-container{display:flex;justify-content:space-between;align-items:center;cursor:pointer;background:none;.filter-icon{margin-left:10px;height:24px;width:24px;}span{font-size:", ";margin-left:10px;}}"], n.FIVE, (e2) => e2.notificationsHeaderHeight + t, o, r.subHeading), In = e.div.withConfig({ componentId: "sc-687e8368-4" })(["min-height:calc(100vh - ", "px);padding:0 15px;&.with-footer{position:relative;padding-bottom:", ";}"], t, (e2) => e2.footerHeight), An = e.div.withConfig({ componentId: "sc-687e8368-5" })(["background:", ";min-height:calc(100vh - ", "px);"], i.black, t), kn = (e2, t2, n2) => {
  const i2 = Number(e2), o2 = S(i2), r2 = u(t2, { precision: { unit: v, value: o2 } }), l2 = h(t2), a2 = h(r2), d2 = u(r2, { precision: { unit: v, value: l2 - a2 } }), C2 = u(t2, { precision: { unit: v, value: o2 + 90 } }), _2 = f(C2).format(), x2 = p(_2, n2, s), y2 = u(d2, { precision: { unit: s, value: x2 } }), b2 = u(y2, { precision: { unit: v, value: 90 } }), w2 = g(b2);
  return { utcTimestamp: w2, offset: m(b2) || {}, leftScreenTimestamp: y2, formattedUTCDate: w2.format(c) };
};
function En(e2, t2) {
  if (!(e2 instanceof t2)) throw new TypeError("Cannot call a class as a function");
}
function Pn(e2) {
  return (Pn = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
    return typeof e3;
  } : function(e3) {
    return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
  })(e2);
}
function On(e2) {
  var t2 = (function(e3, t3) {
    if ("object" != Pn(e3) || !e3) return e3;
    var n2 = e3[Symbol.toPrimitive];
    if (void 0 !== n2) {
      var i2 = n2.call(e3, t3);
      if ("object" != Pn(i2)) return i2;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return String(e3);
  })(e2, "string");
  return "symbol" == Pn(t2) ? t2 : t2 + "";
}
function Mn(e2, t2) {
  for (var n2 = 0; n2 < t2.length; n2++) {
    var i2 = t2[n2];
    i2.enumerable = i2.enumerable || false, i2.configurable = true, "value" in i2 && (i2.writable = true), Object.defineProperty(e2, On(i2.key), i2);
  }
}
function Dn(e2, t2, n2) {
  return t2 && Mn(e2.prototype, t2), n2 && Mn(e2, n2), Object.defineProperty(e2, "prototype", { writable: false }), e2;
}
function Nn(e2, t2) {
  if (t2 && ("object" == Pn(t2) || "function" == typeof t2)) return t2;
  if (void 0 !== t2) throw new TypeError("Derived constructors may only return object or undefined");
  return (function(e3) {
    if (void 0 === e3) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return e3;
  })(e2);
}
function Fn(e2) {
  return (Fn = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e3) {
    return e3.__proto__ || Object.getPrototypeOf(e3);
  })(e2);
}
function jn(e2, t2) {
  return (jn = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e3, t3) {
    return e3.__proto__ = t3, e3;
  })(e2, t2);
}
function Hn(e2, t2) {
  if ("function" != typeof t2 && null !== t2) throw new TypeError("Super expression must either be null or a function");
  e2.prototype = Object.create(t2 && t2.prototype, { constructor: { value: e2, writable: true, configurable: true } }), Object.defineProperty(e2, "prototype", { writable: false }), t2 && jn(e2, t2);
}
function Bn(e2, t2, n2) {
  return (t2 = On(t2)) in e2 ? Object.defineProperty(e2, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e2[t2] = n2, e2;
}
function Gn(e2, t2) {
  var n2, i2, o2, r2 = void 0 !== (n2 = void 0 !== t2 ? t2 : "undefined" != typeof window ? window : "undefined" != typeof self ? self : global).document && n2.document.attachEvent;
  if (!r2) {
    var l2 = (o2 = n2.requestAnimationFrame || n2.mozRequestAnimationFrame || n2.webkitRequestAnimationFrame || function(e3) {
      return n2.setTimeout(e3, 20);
    }, function(e3) {
      return o2(e3);
    }), a2 = (i2 = n2.cancelAnimationFrame || n2.mozCancelAnimationFrame || n2.webkitCancelAnimationFrame || n2.clearTimeout, function(e3) {
      return i2(e3);
    }), s2 = function(e3) {
      var t3 = e3.__resizeTriggers__, n3 = t3.firstElementChild, i3 = t3.lastElementChild, o3 = n3.firstElementChild;
      i3.scrollLeft = i3.scrollWidth, i3.scrollTop = i3.scrollHeight, o3.style.width = n3.offsetWidth + 1 + "px", o3.style.height = n3.offsetHeight + 1 + "px", n3.scrollLeft = n3.scrollWidth, n3.scrollTop = n3.scrollHeight;
    }, c2 = function(e3) {
      if (!(e3.target.className && "function" == typeof e3.target.className.indexOf && e3.target.className.indexOf("contract-trigger") < 0 && e3.target.className.indexOf("expand-trigger") < 0)) {
        var t3 = this;
        s2(this), this.__resizeRAF__ && a2(this.__resizeRAF__), this.__resizeRAF__ = l2(function() {
          (function(e4) {
            return e4.offsetWidth != e4.__resizeLast__.width || e4.offsetHeight != e4.__resizeLast__.height;
          })(t3) && (t3.__resizeLast__.width = t3.offsetWidth, t3.__resizeLast__.height = t3.offsetHeight, t3.__resizeListeners__.forEach(function(n3) {
            n3.call(t3, e3);
          }));
        });
      }
    }, d2 = false, u2 = "", h2 = "animationstart", f2 = "Webkit Moz O ms".split(" "), p2 = "webkitAnimationStart animationstart oAnimationStart MSAnimationStart".split(" "), g2 = n2.document.createElement("fakeelement");
    if (void 0 !== g2.style.animationName && (d2 = true), false === d2) {
      for (var m2 = 0; m2 < f2.length; m2++) if (void 0 !== g2.style[f2[m2] + "AnimationName"]) {
        u2 = "-" + f2[m2].toLowerCase() + "-", h2 = p2[m2], d2 = true;
        break;
      }
    }
    var v2 = "resizeanim", S2 = "@" + u2 + "keyframes " + v2 + " { from { opacity: 0; } to { opacity: 0; } } ", C2 = u2 + "animation: 1ms " + v2 + "; ";
  }
  return { addResizeListener: function(t3, i3) {
    if (r2) t3.attachEvent("onresize", i3);
    else {
      if (!t3.__resizeTriggers__) {
        var o3 = t3.ownerDocument, l3 = n2.getComputedStyle(t3);
        l3 && "static" == l3.position && (t3.style.position = "relative"), (function(t4) {
          if (!t4.getElementById("detectElementResize")) {
            var n3 = (S2 || "") + ".resize-triggers { " + (C2 || "") + 'visibility: hidden; opacity: 0; } .resize-triggers, .resize-triggers > div, .contract-trigger:before { content: " "; display: block; position: absolute; top: 0; left: 0; height: 100%; width: 100%; overflow: hidden; z-index: -1; } .resize-triggers > div { background: #eee; overflow: auto; } .contract-trigger:before { width: 200%; height: 200%; }', i4 = t4.head || t4.getElementsByTagName("head")[0], o4 = t4.createElement("style");
            o4.id = "detectElementResize", o4.type = "text/css", null != e2 && o4.setAttribute("nonce", e2), o4.styleSheet ? o4.styleSheet.cssText = n3 : o4.appendChild(t4.createTextNode(n3)), i4.appendChild(o4);
          }
        })(o3), t3.__resizeLast__ = {}, t3.__resizeListeners__ = [], (t3.__resizeTriggers__ = o3.createElement("div")).className = "resize-triggers";
        var a3 = o3.createElement("div");
        a3.className = "expand-trigger", a3.appendChild(o3.createElement("div"));
        var d3 = o3.createElement("div");
        d3.className = "contract-trigger", t3.__resizeTriggers__.appendChild(a3), t3.__resizeTriggers__.appendChild(d3), t3.appendChild(t3.__resizeTriggers__), s2(t3), t3.addEventListener("scroll", c2, true), h2 && (t3.__resizeTriggers__.__animationListener__ = function(e3) {
          e3.animationName == v2 && s2(t3);
        }, t3.__resizeTriggers__.addEventListener(h2, t3.__resizeTriggers__.__animationListener__));
      }
      t3.__resizeListeners__.push(i3);
    }
  }, removeResizeListener: function(e3, t3) {
    if (r2) e3.detachEvent("onresize", t3);
    else if (e3.__resizeListeners__.splice(e3.__resizeListeners__.indexOf(t3), 1), !e3.__resizeListeners__.length) {
      e3.removeEventListener("scroll", c2, true), e3.__resizeTriggers__.__animationListener__ && (e3.__resizeTriggers__.removeEventListener(h2, e3.__resizeTriggers__.__animationListener__), e3.__resizeTriggers__.__animationListener__ = null);
      try {
        e3.__resizeTriggers__ = !e3.removeChild(e3.__resizeTriggers__);
      } catch (n3) {
      }
    }
  } };
}
function Wn(e2, t2) {
  var n2 = Object.keys(e2);
  if (Object.getOwnPropertySymbols) {
    var i2 = Object.getOwnPropertySymbols(e2);
    t2 && (i2 = i2.filter(function(t3) {
      return Object.getOwnPropertyDescriptor(e2, t3).enumerable;
    })), n2.push.apply(n2, i2);
  }
  return n2;
}
function Un(e2) {
  for (var t2 = 1; t2 < arguments.length; t2++) {
    var n2 = null != arguments[t2] ? arguments[t2] : {};
    t2 % 2 ? Wn(Object(n2), true).forEach(function(t3) {
      Bn(e2, t3, n2[t3]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e2, Object.getOwnPropertyDescriptors(n2)) : Wn(Object(n2)).forEach(function(t3) {
      Object.defineProperty(e2, t3, Object.getOwnPropertyDescriptor(n2, t3));
    });
  }
  return e2;
}
function Vn() {
  try {
    var e2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (Vn = function() {
    return !!e2;
  })();
}
var qn = (function() {
  function e2() {
    var t2, n2, i2, o2;
    En(this, e2);
    for (var r2 = arguments.length, l2 = new Array(r2), a2 = 0; a2 < r2; a2++) l2[a2] = arguments[a2];
    return n2 = this, i2 = e2, o2 = [].concat(l2), i2 = Fn(i2), Bn(t2 = Nn(n2, Vn() ? Reflect.construct(i2, o2 || [], Fn(n2).constructor) : i2.apply(n2, o2)), "state", { height: t2.props.defaultHeight || 0, width: t2.props.defaultWidth || 0 }), Bn(t2, "_parentNode", void 0), Bn(t2, "_autoSizer", void 0), Bn(t2, "_window", void 0), Bn(t2, "_detectElementResize", void 0), Bn(t2, "_onResize", function() {
      var e3 = t2.props, n3 = e3.disableHeight, i3 = e3.disableWidth, o3 = e3.onResize;
      if (t2._parentNode) {
        var r3 = t2._parentNode.offsetHeight || 0, l3 = t2._parentNode.offsetWidth || 0, a3 = (t2._window || window).getComputedStyle(t2._parentNode) || {}, s2 = parseInt(a3.paddingLeft, 10) || 0, c2 = parseInt(a3.paddingRight, 10) || 0, d2 = parseInt(a3.paddingTop, 10) || 0, u2 = parseInt(a3.paddingBottom, 10) || 0, h2 = r3 - d2 - u2, f2 = l3 - s2 - c2;
        (!n3 && t2.state.height !== h2 || !i3 && t2.state.width !== f2) && (t2.setState({ height: r3 - d2 - u2, width: l3 - s2 - c2 }), o3({ height: r3, width: l3 }));
      }
    }), Bn(t2, "_setRef", function(e3) {
      t2._autoSizer = e3;
    }), t2;
  }
  return Hn(e2, C.Component), Dn(e2, [{ key: "componentDidMount", value: function() {
    var e3 = this.props.nonce;
    this._autoSizer && this._autoSizer.parentNode && this._autoSizer.parentNode.ownerDocument && this._autoSizer.parentNode.ownerDocument.defaultView && this._autoSizer.parentNode instanceof this._autoSizer.parentNode.ownerDocument.defaultView.HTMLElement && (this._parentNode = this._autoSizer.parentNode, this._window = this._autoSizer.parentNode.ownerDocument.defaultView, this._detectElementResize = Gn(e3, this._window), this._detectElementResize.addResizeListener(this._parentNode, this._onResize), this._onResize());
  } }, { key: "componentWillUnmount", value: function() {
    this._detectElementResize && this._parentNode && this._detectElementResize.removeResizeListener(this._parentNode, this._onResize);
  } }, { key: "render", value: function() {
    var e3 = this.props, t2 = e3.children, n2 = e3.className, i2 = e3.disableHeight, o2 = e3.disableWidth, r2 = e3.style, l2 = this.state, a2 = l2.height, s2 = l2.width, c2 = { overflow: "visible" }, d2 = {};
    return i2 || (c2.height = 0, d2.height = a2), o2 || (c2.width = 0, d2.width = s2), C.createElement("div", { className: n2, ref: this._setRef, style: Un(Un({}, c2), r2) }, t2(d2));
  } }]);
})();
function Kn(e2) {
  var t2, n2, i2 = "";
  if ("string" == typeof e2 || "number" == typeof e2) i2 += e2;
  else if ("object" == typeof e2) if (Array.isArray(e2)) for (t2 = 0; t2 < e2.length; t2++) e2[t2] && (n2 = Kn(e2[t2])) && (i2 && (i2 += " "), i2 += n2);
  else for (t2 in e2) e2[t2] && (i2 && (i2 += " "), i2 += t2);
  return i2;
}
function Yn() {
  for (var e2, t2, n2 = 0, i2 = ""; n2 < arguments.length; ) (e2 = arguments[n2++]) && (t2 = Kn(e2)) && (i2 && (i2 += " "), i2 += t2);
  return i2;
}
function Xn() {
  var e2 = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0], t2 = {};
  return function(n2) {
    var i2 = n2.callback, o2 = n2.indices, r2 = Object.keys(o2), l2 = !e2 || r2.every(function(e3) {
      var t3 = o2[e3];
      return Array.isArray(t3) ? t3.length > 0 : t3 >= 0;
    }), a2 = r2.length !== Object.keys(t2).length || r2.some(function(e3) {
      var n3 = t2[e3], i3 = o2[e3];
      return Array.isArray(i3) ? n3.join(",") !== i3.join(",") : n3 !== i3;
    });
    t2 = o2, l2 && a2 && i2(o2);
  };
}
Bn(qn, "defaultProps", { onResize: function() {
}, disableHeight: false, disableWidth: false, style: {} });
const Zn = !("undefined" == typeof window || !window.document || !window.document.createElement);
var Qn;
function Jn(e2) {
  if ((!Qn && 0 !== Qn || e2) && Zn) {
    var t2 = document.createElement("div");
    t2.style.position = "absolute", t2.style.top = "-9999px", t2.style.width = "50px", t2.style.height = "50px", t2.style.overflow = "scroll", document.body.appendChild(t2), Qn = t2.offsetWidth - t2.clientWidth, document.body.removeChild(t2);
  }
  return Qn;
}
function $n(e2, t2) {
  var n2 = Object.keys(e2);
  if (Object.getOwnPropertySymbols) {
    var i2 = Object.getOwnPropertySymbols(e2);
    t2 && (i2 = i2.filter(function(t3) {
      return Object.getOwnPropertyDescriptor(e2, t3).enumerable;
    })), n2.push.apply(n2, i2);
  }
  return n2;
}
function ei(e2) {
  for (var t2 = 1; t2 < arguments.length; t2++) {
    var n2 = null != arguments[t2] ? arguments[t2] : {};
    t2 % 2 ? $n(Object(n2), true).forEach(function(t3) {
      Bn(e2, t3, n2[t3]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e2, Object.getOwnPropertyDescriptors(n2)) : $n(Object(n2)).forEach(function(t3) {
      Object.defineProperty(e2, t3, Object.getOwnPropertyDescriptor(n2, t3));
    });
  }
  return e2;
}
function ti() {
  try {
    var e2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (ti = function() {
    return !!e2;
  })();
}
var ni = "observed", ii = "requested", oi = (function() {
  function e2() {
    var t2, n2, i2, o2;
    En(this, e2);
    for (var r2 = arguments.length, l2 = new Array(r2), a2 = 0; a2 < r2; a2++) l2[a2] = arguments[a2];
    return n2 = this, i2 = e2, o2 = [].concat(l2), i2 = Fn(i2), Bn(t2 = Nn(n2, ti() ? Reflect.construct(i2, o2 || [], Fn(n2).constructor) : i2.apply(n2, o2)), "state", { isScrolling: false, scrollLeft: 0, scrollTop: 0 }), Bn(t2, "_calculateSizeAndPositionDataOnNextUpdate", false), Bn(t2, "_onSectionRenderedMemoizer", Xn()), Bn(t2, "_onScrollMemoizer", Xn(false)), Bn(t2, "_invokeOnSectionRenderedHelper", function() {
      var e3 = t2.props, n3 = e3.cellLayoutManager, i3 = e3.onSectionRendered;
      t2._onSectionRenderedMemoizer({ callback: i3, indices: { indices: n3.getLastRenderedIndices() } });
    }), Bn(t2, "_setScrollingContainerRef", function(e3) {
      t2._scrollingContainer = e3;
    }), Bn(t2, "_updateScrollPositionForScrollToCell", function() {
      var e3 = t2.props, n3 = e3.cellLayoutManager, i3 = e3.height, o3 = e3.scrollToAlignment, r3 = e3.scrollToCell, l3 = e3.width, a3 = t2.state, s2 = a3.scrollLeft, c2 = a3.scrollTop;
      if (r3 >= 0) {
        var d2 = n3.getScrollPositionForCell({ align: o3, cellIndex: r3, height: i3, scrollLeft: s2, scrollTop: c2, width: l3 });
        d2.scrollLeft === s2 && d2.scrollTop === c2 || t2._setScrollPosition(d2);
      }
    }), Bn(t2, "_onScroll", function(e3) {
      if (e3.target === t2._scrollingContainer) {
        t2._enablePointerEventsAfterDelay();
        var n3 = t2.props, i3 = n3.cellLayoutManager, o3 = n3.height, r3 = n3.isScrollingChange, l3 = n3.width, a3 = t2._scrollbarSize, s2 = i3.getTotalSize(), c2 = s2.height, d2 = s2.width, u2 = Math.max(0, Math.min(d2 - l3 + a3, e3.target.scrollLeft)), h2 = Math.max(0, Math.min(c2 - o3 + a3, e3.target.scrollTop));
        if (t2.state.scrollLeft !== u2 || t2.state.scrollTop !== h2) {
          var f2 = e3.cancelable ? ni : ii;
          t2.state.isScrolling || r3(true), t2.setState({ isScrolling: true, scrollLeft: u2, scrollPositionChangeReason: f2, scrollTop: h2 });
        }
        t2._invokeOnScrollMemoizer({ scrollLeft: u2, scrollTop: h2, totalWidth: d2, totalHeight: c2 });
      }
    }), t2._scrollbarSize = Jn(), void 0 === t2._scrollbarSize ? (t2._scrollbarSizeMeasured = false, t2._scrollbarSize = 0) : t2._scrollbarSizeMeasured = true, t2;
  }
  return Hn(e2, C.PureComponent), Dn(e2, [{ key: "recomputeCellSizesAndPositions", value: function() {
    this._calculateSizeAndPositionDataOnNextUpdate = true, this.forceUpdate();
  } }, { key: "componentDidMount", value: function() {
    var e3 = this.props, t2 = e3.cellLayoutManager, n2 = e3.scrollLeft, i2 = e3.scrollToCell, o2 = e3.scrollTop;
    this._scrollbarSizeMeasured || (this._scrollbarSize = Jn(), this._scrollbarSizeMeasured = true, this.setState({})), i2 >= 0 ? this._updateScrollPositionForScrollToCell() : (n2 >= 0 || o2 >= 0) && this._setScrollPosition({ scrollLeft: n2, scrollTop: o2 }), this._invokeOnSectionRenderedHelper();
    var r2 = t2.getTotalSize(), l2 = r2.height, a2 = r2.width;
    this._invokeOnScrollMemoizer({ scrollLeft: n2 || 0, scrollTop: o2 || 0, totalHeight: l2, totalWidth: a2 });
  } }, { key: "componentDidUpdate", value: function(e3, t2) {
    var n2 = this.props, i2 = n2.height, o2 = n2.scrollToAlignment, r2 = n2.scrollToCell, l2 = n2.width, a2 = this.state, s2 = a2.scrollLeft, c2 = a2.scrollPositionChangeReason, d2 = a2.scrollTop;
    c2 === ii && (s2 >= 0 && s2 !== t2.scrollLeft && s2 !== this._scrollingContainer.scrollLeft && (this._scrollingContainer.scrollLeft = s2), d2 >= 0 && d2 !== t2.scrollTop && d2 !== this._scrollingContainer.scrollTop && (this._scrollingContainer.scrollTop = d2)), i2 === e3.height && o2 === e3.scrollToAlignment && r2 === e3.scrollToCell && l2 === e3.width || this._updateScrollPositionForScrollToCell(), this._invokeOnSectionRenderedHelper();
  } }, { key: "componentWillUnmount", value: function() {
    this._disablePointerEventsTimeoutId && clearTimeout(this._disablePointerEventsTimeoutId);
  } }, { key: "render", value: function() {
    var e3 = this.props, t2 = e3.autoHeight, n2 = e3.cellCount, i2 = e3.cellLayoutManager, o2 = e3.className, r2 = e3.height, l2 = e3.horizontalOverscanSize, a2 = e3.id, s2 = e3.noContentRenderer, c2 = e3.style, d2 = e3.verticalOverscanSize, u2 = e3.width, h2 = this.state, f2 = h2.isScrolling, p2 = h2.scrollLeft, g2 = h2.scrollTop;
    (this._lastRenderedCellCount !== n2 || this._lastRenderedCellLayoutManager !== i2 || this._calculateSizeAndPositionDataOnNextUpdate) && (this._lastRenderedCellCount = n2, this._lastRenderedCellLayoutManager = i2, this._calculateSizeAndPositionDataOnNextUpdate = false, i2.calculateSizeAndPositionData());
    var m2 = i2.getTotalSize(), v2 = m2.height, S2 = m2.width, _2 = Math.max(0, p2 - l2), x2 = Math.max(0, g2 - d2), y2 = Math.min(S2, p2 + u2 + l2), b2 = Math.min(v2, g2 + r2 + d2), w2 = r2 > 0 && u2 > 0 ? i2.cellRenderers({ height: b2 - x2, isScrolling: f2, width: y2 - _2, x: _2, y: x2 }) : [], T2 = { boxSizing: "border-box", direction: "ltr", height: t2 ? "auto" : r2, position: "relative", WebkitOverflowScrolling: "touch", width: u2, willChange: "transform" }, L2 = v2 > r2 ? this._scrollbarSize : 0, z2 = S2 > u2 ? this._scrollbarSize : 0;
    return T2.overflowX = S2 + L2 <= u2 ? "hidden" : "auto", T2.overflowY = v2 + z2 <= r2 ? "hidden" : "auto", C.createElement("div", { ref: this._setScrollingContainerRef, "aria-label": this.props["aria-label"], className: Yn("ReactVirtualized__Collection", o2), id: a2, onScroll: this._onScroll, role: "grid", style: ei(ei({}, T2), c2), tabIndex: 0 }, n2 > 0 && C.createElement("div", { className: "ReactVirtualized__Collection__innerScrollContainer", style: { height: v2, maxHeight: v2, maxWidth: S2, overflow: "hidden", pointerEvents: f2 ? "none" : "", width: S2 } }, w2), 0 === n2 && s2());
  } }, { key: "_enablePointerEventsAfterDelay", value: function() {
    var e3 = this;
    this._disablePointerEventsTimeoutId && clearTimeout(this._disablePointerEventsTimeoutId), this._disablePointerEventsTimeoutId = setTimeout(function() {
      (0, e3.props.isScrollingChange)(false), e3._disablePointerEventsTimeoutId = null, e3.setState({ isScrolling: false });
    }, 150);
  } }, { key: "_invokeOnScrollMemoizer", value: function(e3) {
    var t2 = this, n2 = e3.scrollLeft, i2 = e3.scrollTop, o2 = e3.totalHeight, r2 = e3.totalWidth;
    this._onScrollMemoizer({ callback: function(e4) {
      var n3 = e4.scrollLeft, i3 = e4.scrollTop, l2 = t2.props, a2 = l2.height;
      (0, l2.onScroll)({ clientHeight: a2, clientWidth: l2.width, scrollHeight: o2, scrollLeft: n3, scrollTop: i3, scrollWidth: r2 });
    }, indices: { scrollLeft: n2, scrollTop: i2 } });
  } }, { key: "_setScrollPosition", value: function(e3) {
    var t2 = e3.scrollLeft, n2 = e3.scrollTop, i2 = { scrollPositionChangeReason: ii };
    t2 >= 0 && (i2.scrollLeft = t2), n2 >= 0 && (i2.scrollTop = n2), (t2 >= 0 && t2 !== this.state.scrollLeft || n2 >= 0 && n2 !== this.state.scrollTop) && this.setState(i2);
  } }], [{ key: "getDerivedStateFromProps", value: function(e3, t2) {
    return 0 !== e3.cellCount || 0 === t2.scrollLeft && 0 === t2.scrollTop ? e3.scrollLeft !== t2.scrollLeft || e3.scrollTop !== t2.scrollTop ? { scrollLeft: null != e3.scrollLeft ? e3.scrollLeft : t2.scrollLeft, scrollTop: null != e3.scrollTop ? e3.scrollTop : t2.scrollTop, scrollPositionChangeReason: ii } : null : { scrollLeft: 0, scrollTop: 0, scrollPositionChangeReason: ii };
  } }]);
})();
Bn(oi, "defaultProps", { "aria-label": "grid", horizontalOverscanSize: 0, noContentRenderer: function() {
  return null;
}, onScroll: function() {
  return null;
}, onSectionRendered: function() {
  return null;
}, scrollToAlignment: "auto", scrollToCell: -1, style: {}, verticalOverscanSize: 0 }), oi.propTypes = {}, _(oi);
var ri = (function() {
  return Dn(function e2(t2) {
    var n2 = t2.height, i2 = t2.width, o2 = t2.x, r2 = t2.y;
    En(this, e2), this.height = n2, this.width = i2, this.x = o2, this.y = r2, this._indexMap = {}, this._indices = [];
  }, [{ key: "addCellIndex", value: function(e2) {
    var t2 = e2.index;
    this._indexMap[t2] || (this._indexMap[t2] = true, this._indices.push(t2));
  } }, { key: "getCellIndices", value: function() {
    return this._indices;
  } }, { key: "toString", value: function() {
    return "".concat(this.x, ",").concat(this.y, " ").concat(this.width, "x").concat(this.height);
  } }]);
})(), li = (function() {
  return Dn(function e2() {
    var t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100;
    En(this, e2), this._sectionSize = t2, this._cellMetadata = [], this._sections = {};
  }, [{ key: "getCellIndices", value: function(e2) {
    var t2 = e2.height, n2 = e2.width, i2 = e2.x, o2 = e2.y, r2 = {};
    return this.getSections({ height: t2, width: n2, x: i2, y: o2 }).forEach(function(e3) {
      return e3.getCellIndices().forEach(function(e4) {
        r2[e4] = e4;
      });
    }), Object.keys(r2).map(function(e3) {
      return r2[e3];
    });
  } }, { key: "getCellMetadata", value: function(e2) {
    var t2 = e2.index;
    return this._cellMetadata[t2];
  } }, { key: "getSections", value: function(e2) {
    for (var t2 = e2.height, n2 = e2.width, i2 = e2.x, o2 = e2.y, r2 = Math.floor(i2 / this._sectionSize), l2 = Math.floor((i2 + n2 - 1) / this._sectionSize), a2 = Math.floor(o2 / this._sectionSize), s2 = Math.floor((o2 + t2 - 1) / this._sectionSize), c2 = [], d2 = r2; d2 <= l2; d2++) for (var u2 = a2; u2 <= s2; u2++) {
      var h2 = "".concat(d2, ".").concat(u2);
      this._sections[h2] || (this._sections[h2] = new ri({ height: this._sectionSize, width: this._sectionSize, x: d2 * this._sectionSize, y: u2 * this._sectionSize })), c2.push(this._sections[h2]);
    }
    return c2;
  } }, { key: "getTotalSectionCount", value: function() {
    return Object.keys(this._sections).length;
  } }, { key: "toString", value: function() {
    var e2 = this;
    return Object.keys(this._sections).map(function(t2) {
      return e2._sections[t2].toString();
    });
  } }, { key: "registerCell", value: function(e2) {
    var t2 = e2.cellMetadatum, n2 = e2.index;
    this._cellMetadata[n2] = t2, this.getSections(t2).forEach(function(e3) {
      return e3.addCellIndex({ index: n2 });
    });
  } }]);
})();
function ai(e2) {
  var t2 = e2.align, n2 = void 0 === t2 ? "auto" : t2, i2 = e2.cellOffset, o2 = e2.cellSize, r2 = e2.containerSize, l2 = e2.currentOffset, a2 = i2, s2 = a2 - r2 + o2;
  switch (n2) {
    case "start":
      return a2;
    case "end":
      return s2;
    case "center":
      return a2 - (r2 - o2) / 2;
    default:
      return Math.max(s2, Math.min(a2, l2));
  }
}
function si() {
  try {
    var e2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (si = function() {
    return !!e2;
  })();
}
var ci = (function() {
  function e2(t2, n2) {
    var i2, o2, r2, l2;
    return En(this, e2), o2 = this, l2 = [t2, n2], r2 = Fn(r2 = e2), (i2 = Nn(o2, si() ? Reflect.construct(r2, l2 || [], Fn(o2).constructor) : r2.apply(o2, l2)))._cellMetadata = [], i2._lastRenderedCellIndices = [], i2._cellCache = [], i2._isScrollingChange = i2._isScrollingChange.bind(i2), i2._setCollectionViewRef = i2._setCollectionViewRef.bind(i2), i2;
  }
  return Hn(e2, C.PureComponent), Dn(e2, [{ key: "forceUpdate", value: function() {
    void 0 !== this._collectionView && this._collectionView.forceUpdate();
  } }, { key: "recomputeCellSizesAndPositions", value: function() {
    this._cellCache = [], this._collectionView.recomputeCellSizesAndPositions();
  } }, { key: "render", value: function() {
    var e3 = x({}, ((function(e4) {
      if (null == e4) throw new TypeError("Cannot destructure " + e4);
    })(this.props), this.props));
    return C.createElement(oi, x({ cellLayoutManager: this, isScrollingChange: this._isScrollingChange, ref: this._setCollectionViewRef }, e3));
  } }, { key: "calculateSizeAndPositionData", value: function() {
    var e3 = this.props, t2 = (function(e4) {
      for (var t3 = e4.cellCount, n2 = e4.cellSizeAndPositionGetter, i2 = e4.sectionSize, o2 = [], r2 = new li(i2), l2 = 0, a2 = 0, s2 = 0; s2 < t3; s2++) {
        var c2 = n2({ index: s2 });
        if (null == c2.height || isNaN(c2.height) || null == c2.width || isNaN(c2.width) || null == c2.x || isNaN(c2.x) || null == c2.y || isNaN(c2.y)) throw Error("Invalid metadata returned for cell ".concat(s2, ":\n        x:").concat(c2.x, ", y:").concat(c2.y, ", width:").concat(c2.width, ", height:").concat(c2.height));
        l2 = Math.max(l2, c2.y + c2.height), a2 = Math.max(a2, c2.x + c2.width), o2[s2] = c2, r2.registerCell({ cellMetadatum: c2, index: s2 });
      }
      return { cellMetadata: o2, height: l2, sectionManager: r2, width: a2 };
    })({ cellCount: e3.cellCount, cellSizeAndPositionGetter: e3.cellSizeAndPositionGetter, sectionSize: e3.sectionSize });
    this._cellMetadata = t2.cellMetadata, this._sectionManager = t2.sectionManager, this._height = t2.height, this._width = t2.width;
  } }, { key: "getLastRenderedIndices", value: function() {
    return this._lastRenderedCellIndices;
  } }, { key: "getScrollPositionForCell", value: function(e3) {
    var t2 = e3.align, n2 = e3.cellIndex, i2 = e3.height, o2 = e3.scrollLeft, r2 = e3.scrollTop, l2 = e3.width, a2 = this.props.cellCount;
    if (n2 >= 0 && n2 < a2) {
      var s2 = this._cellMetadata[n2];
      o2 = ai({ align: t2, cellOffset: s2.x, cellSize: s2.width, containerSize: l2, currentOffset: o2 }), r2 = ai({ align: t2, cellOffset: s2.y, cellSize: s2.height, containerSize: i2, currentOffset: r2 });
    }
    return { scrollLeft: o2, scrollTop: r2 };
  } }, { key: "getTotalSize", value: function() {
    return { height: this._height, width: this._width };
  } }, { key: "cellRenderers", value: function(e3) {
    var t2 = this, n2 = e3.height, i2 = e3.isScrolling, o2 = e3.width, r2 = e3.x, l2 = e3.y, a2 = this.props, s2 = a2.cellGroupRenderer, c2 = a2.cellRenderer;
    return this._lastRenderedCellIndices = this._sectionManager.getCellIndices({ height: n2, width: o2, x: r2, y: l2 }), s2({ cellCache: this._cellCache, cellRenderer: c2, cellSizeAndPositionGetter: function(e4) {
      var n3 = e4.index;
      return t2._sectionManager.getCellMetadata({ index: n3 });
    }, indices: this._lastRenderedCellIndices, isScrolling: i2 });
  } }, { key: "_isScrollingChange", value: function(e3) {
    e3 || (this._cellCache = []);
  } }, { key: "_setCollectionViewRef", value: function(e3) {
    this._collectionView = e3;
  } }]);
})();
function di(e2) {
  var t2 = e2.cellCount, n2 = e2.cellSize, i2 = e2.computeMetadataCallback, o2 = e2.computeMetadataCallbackProps, r2 = e2.nextCellsCount, l2 = e2.nextCellSize, a2 = e2.nextScrollToIndex, s2 = e2.scrollToIndex, c2 = e2.updateScrollOffsetForScrollToIndex;
  t2 === r2 && ("number" != typeof n2 && "number" != typeof l2 || n2 === l2) || (i2(o2), s2 >= 0 && s2 === a2 && c2());
}
Bn(ci, "defaultProps", { "aria-label": "grid", cellGroupRenderer: function(e2) {
  var t2 = e2.cellCache, n2 = e2.cellRenderer, i2 = e2.cellSizeAndPositionGetter, o2 = e2.indices, r2 = e2.isScrolling;
  return o2.map(function(e3) {
    var o3 = i2({ index: e3 }), l2 = { index: e3, isScrolling: r2, key: e3, style: { height: o3.height, left: o3.x, position: "absolute", top: o3.y, width: o3.width } };
    return r2 ? (e3 in t2 || (t2[e3] = n2(l2)), t2[e3]) : n2(l2);
  }).filter(function(e3) {
    return !!e3;
  });
} }), ci.propTypes = {};
var ui, hi = (function() {
  return Dn(function e2(t2) {
    var n2 = t2.cellCount, i2 = t2.cellSizeGetter, o2 = t2.estimatedCellSize;
    En(this, e2), Bn(this, "_cellSizeAndPositionData", {}), Bn(this, "_lastMeasuredIndex", -1), Bn(this, "_lastBatchedIndex", -1), Bn(this, "_cellCount", void 0), Bn(this, "_cellSizeGetter", void 0), Bn(this, "_estimatedCellSize", void 0), this._cellSizeGetter = i2, this._cellCount = n2, this._estimatedCellSize = o2;
  }, [{ key: "areOffsetsAdjusted", value: function() {
    return false;
  } }, { key: "configure", value: function(e2) {
    var t2 = e2.cellCount, n2 = e2.estimatedCellSize, i2 = e2.cellSizeGetter;
    this._cellCount = t2, this._estimatedCellSize = n2, this._cellSizeGetter = i2;
  } }, { key: "getCellCount", value: function() {
    return this._cellCount;
  } }, { key: "getEstimatedCellSize", value: function() {
    return this._estimatedCellSize;
  } }, { key: "getLastMeasuredIndex", value: function() {
    return this._lastMeasuredIndex;
  } }, { key: "getOffsetAdjustment", value: function() {
    return 0;
  } }, { key: "getSizeAndPositionOfCell", value: function(e2) {
    if (e2 < 0 || e2 >= this._cellCount) throw Error("Requested index ".concat(e2, " is outside of range 0..").concat(this._cellCount));
    if (e2 > this._lastMeasuredIndex) for (var t2 = this.getSizeAndPositionOfLastMeasuredCell(), n2 = t2.offset + t2.size, i2 = this._lastMeasuredIndex + 1; i2 <= e2; i2++) {
      var o2 = this._cellSizeGetter({ index: i2 });
      if (void 0 === o2 || isNaN(o2)) throw Error("Invalid size returned for cell ".concat(i2, " of value ").concat(o2));
      null === o2 ? (this._cellSizeAndPositionData[i2] = { offset: n2, size: 0 }, this._lastBatchedIndex = e2) : (this._cellSizeAndPositionData[i2] = { offset: n2, size: o2 }, n2 += o2, this._lastMeasuredIndex = e2);
    }
    return this._cellSizeAndPositionData[e2];
  } }, { key: "getSizeAndPositionOfLastMeasuredCell", value: function() {
    return this._lastMeasuredIndex >= 0 ? this._cellSizeAndPositionData[this._lastMeasuredIndex] : { offset: 0, size: 0 };
  } }, { key: "getTotalSize", value: function() {
    var e2 = this.getSizeAndPositionOfLastMeasuredCell();
    return e2.offset + e2.size + (this._cellCount - this._lastMeasuredIndex - 1) * this._estimatedCellSize;
  } }, { key: "getUpdatedOffsetForIndex", value: function(e2) {
    var t2 = e2.align, n2 = void 0 === t2 ? "auto" : t2, i2 = e2.containerSize, o2 = e2.currentOffset, r2 = e2.targetIndex;
    if (i2 <= 0) return 0;
    var l2, a2 = this.getSizeAndPositionOfCell(r2), s2 = a2.offset, c2 = s2 - i2 + a2.size;
    switch (n2) {
      case "start":
        l2 = s2;
        break;
      case "end":
        l2 = c2;
        break;
      case "center":
        l2 = s2 - (i2 - a2.size) / 2;
        break;
      default:
        l2 = Math.max(c2, Math.min(s2, o2));
    }
    var d2 = this.getTotalSize();
    return Math.max(0, Math.min(d2 - i2, l2));
  } }, { key: "getVisibleCellRange", value: function(e2) {
    var t2 = e2.containerSize, n2 = e2.offset;
    if (0 === this.getTotalSize()) return {};
    var i2 = n2 + t2, o2 = this._findNearestCell(n2), r2 = this.getSizeAndPositionOfCell(o2);
    n2 = r2.offset + r2.size;
    for (var l2 = o2; n2 < i2 && l2 < this._cellCount - 1; ) l2++, n2 += this.getSizeAndPositionOfCell(l2).size;
    return { start: o2, stop: l2 };
  } }, { key: "resetCell", value: function(e2) {
    this._lastMeasuredIndex = Math.min(this._lastMeasuredIndex, e2 - 1);
  } }, { key: "_binarySearch", value: function(e2, t2, n2) {
    for (; t2 <= e2; ) {
      var i2 = t2 + Math.floor((e2 - t2) / 2), o2 = this.getSizeAndPositionOfCell(i2).offset;
      if (o2 === n2) return i2;
      o2 < n2 ? t2 = i2 + 1 : o2 > n2 && (e2 = i2 - 1);
    }
    return t2 > 0 ? t2 - 1 : 0;
  } }, { key: "_exponentialSearch", value: function(e2, t2) {
    for (var n2 = 1; e2 < this._cellCount && this.getSizeAndPositionOfCell(e2).offset < t2; ) e2 += n2, n2 *= 2;
    return this._binarySearch(Math.min(e2, this._cellCount - 1), Math.floor(e2 / 2), t2);
  } }, { key: "_findNearestCell", value: function(e2) {
    if (isNaN(e2)) throw Error("Invalid offset ".concat(e2, " specified"));
    e2 = Math.max(0, e2);
    var t2 = this.getSizeAndPositionOfLastMeasuredCell(), n2 = Math.max(0, this._lastMeasuredIndex);
    return t2.offset >= e2 ? this._binarySearch(n2, 0, e2) : this._exponentialSearch(n2, e2);
  } }]);
})(), fi = function() {
  return "undefined" != typeof window && window.chrome ? 16777100 : 15e5;
}, pi = ["maxScrollSize"], gi = (function() {
  return Dn(function e2(t2) {
    var n2 = t2.maxScrollSize, i2 = void 0 === n2 ? fi() : n2, o2 = (function(e3, t3) {
      if (null == e3) return {};
      var n3, i3, o3 = y(e3, t3);
      if (Object.getOwnPropertySymbols) {
        var r2 = Object.getOwnPropertySymbols(e3);
        for (i3 = 0; i3 < r2.length; i3++) n3 = r2[i3], -1 === t3.indexOf(n3) && {}.propertyIsEnumerable.call(e3, n3) && (o3[n3] = e3[n3]);
      }
      return o3;
    })(t2, pi);
    En(this, e2), Bn(this, "_cellSizeAndPositionManager", void 0), Bn(this, "_maxScrollSize", void 0), this._cellSizeAndPositionManager = new hi(o2), this._maxScrollSize = i2;
  }, [{ key: "areOffsetsAdjusted", value: function() {
    return this._cellSizeAndPositionManager.getTotalSize() > this._maxScrollSize;
  } }, { key: "configure", value: function(e2) {
    this._cellSizeAndPositionManager.configure(e2);
  } }, { key: "getCellCount", value: function() {
    return this._cellSizeAndPositionManager.getCellCount();
  } }, { key: "getEstimatedCellSize", value: function() {
    return this._cellSizeAndPositionManager.getEstimatedCellSize();
  } }, { key: "getLastMeasuredIndex", value: function() {
    return this._cellSizeAndPositionManager.getLastMeasuredIndex();
  } }, { key: "getOffsetAdjustment", value: function(e2) {
    var t2 = e2.containerSize, n2 = e2.offset, i2 = this._cellSizeAndPositionManager.getTotalSize(), o2 = this.getTotalSize(), r2 = this._getOffsetPercentage({ containerSize: t2, offset: n2, totalSize: o2 });
    return Math.round(r2 * (o2 - i2));
  } }, { key: "getSizeAndPositionOfCell", value: function(e2) {
    return this._cellSizeAndPositionManager.getSizeAndPositionOfCell(e2);
  } }, { key: "getSizeAndPositionOfLastMeasuredCell", value: function() {
    return this._cellSizeAndPositionManager.getSizeAndPositionOfLastMeasuredCell();
  } }, { key: "getTotalSize", value: function() {
    return Math.min(this._maxScrollSize, this._cellSizeAndPositionManager.getTotalSize());
  } }, { key: "getUpdatedOffsetForIndex", value: function(e2) {
    var t2 = e2.align, n2 = void 0 === t2 ? "auto" : t2, i2 = e2.containerSize, o2 = e2.currentOffset, r2 = e2.targetIndex;
    o2 = this._safeOffsetToOffset({ containerSize: i2, offset: o2 });
    var l2 = this._cellSizeAndPositionManager.getUpdatedOffsetForIndex({ align: n2, containerSize: i2, currentOffset: o2, targetIndex: r2 });
    return this._offsetToSafeOffset({ containerSize: i2, offset: l2 });
  } }, { key: "getVisibleCellRange", value: function(e2) {
    var t2 = e2.containerSize, n2 = e2.offset;
    return n2 = this._safeOffsetToOffset({ containerSize: t2, offset: n2 }), this._cellSizeAndPositionManager.getVisibleCellRange({ containerSize: t2, offset: n2 });
  } }, { key: "resetCell", value: function(e2) {
    this._cellSizeAndPositionManager.resetCell(e2);
  } }, { key: "_getOffsetPercentage", value: function(e2) {
    var t2 = e2.containerSize, n2 = e2.offset, i2 = e2.totalSize;
    return i2 <= t2 ? 0 : n2 / (i2 - t2);
  } }, { key: "_offsetToSafeOffset", value: function(e2) {
    var t2 = e2.containerSize, n2 = e2.offset, i2 = this._cellSizeAndPositionManager.getTotalSize(), o2 = this.getTotalSize();
    if (i2 === o2) return n2;
    var r2 = this._getOffsetPercentage({ containerSize: t2, offset: n2, totalSize: i2 });
    return Math.round(r2 * (o2 - t2));
  } }, { key: "_safeOffsetToOffset", value: function(e2) {
    var t2 = e2.containerSize, n2 = e2.offset, i2 = this._cellSizeAndPositionManager.getTotalSize(), o2 = this.getTotalSize();
    if (i2 === o2) return n2;
    var r2 = this._getOffsetPercentage({ containerSize: t2, offset: n2, totalSize: o2 });
    return Math.round(r2 * (i2 - t2));
  } }]);
})();
function mi(e2) {
  var t2 = e2.cellSize, n2 = e2.cellSizeAndPositionManager, i2 = e2.previousCellsCount, o2 = e2.previousCellSize, r2 = e2.previousScrollToAlignment, l2 = e2.previousScrollToIndex, a2 = e2.previousSize, s2 = e2.scrollOffset, c2 = e2.scrollToAlignment, d2 = e2.scrollToIndex, u2 = e2.size, h2 = e2.sizeJustIncreasedFromZero, f2 = e2.updateScrollIndexCallback, p2 = n2.getCellCount(), g2 = d2 >= 0 && d2 < p2;
  g2 && (u2 !== a2 || h2 || !o2 || "number" == typeof t2 && t2 !== o2 || c2 !== r2 || d2 !== l2) ? f2(d2) : !g2 && p2 > 0 && (u2 < a2 || p2 < i2) && s2 > n2.getTotalSize() - u2 && f2(p2 - 1);
}
var vi = (ui = "undefined" != typeof window ? window : "undefined" != typeof self ? self : {}).requestAnimationFrame || ui.webkitRequestAnimationFrame || ui.mozRequestAnimationFrame || ui.oRequestAnimationFrame || ui.msRequestAnimationFrame || function(e2) {
  return ui.setTimeout(e2, 1e3 / 60);
}, Si = ui.cancelAnimationFrame || ui.webkitCancelAnimationFrame || ui.mozCancelAnimationFrame || ui.oCancelAnimationFrame || ui.msCancelAnimationFrame || function(e2) {
  ui.clearTimeout(e2);
}, Ci = vi, _i = Si, xi = function(e2) {
  return _i(e2.id);
};
function yi(e2, t2) {
  var n2 = Object.keys(e2);
  if (Object.getOwnPropertySymbols) {
    var i2 = Object.getOwnPropertySymbols(e2);
    t2 && (i2 = i2.filter(function(t3) {
      return Object.getOwnPropertyDescriptor(e2, t3).enumerable;
    })), n2.push.apply(n2, i2);
  }
  return n2;
}
function bi(e2) {
  for (var t2 = 1; t2 < arguments.length; t2++) {
    var n2 = null != arguments[t2] ? arguments[t2] : {};
    t2 % 2 ? yi(Object(n2), true).forEach(function(t3) {
      Bn(e2, t3, n2[t3]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e2, Object.getOwnPropertyDescriptors(n2)) : yi(Object(n2)).forEach(function(t3) {
      Object.defineProperty(e2, t3, Object.getOwnPropertyDescriptor(n2, t3));
    });
  }
  return e2;
}
function wi() {
  try {
    var e2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (wi = function() {
    return !!e2;
  })();
}
var Ti = "observed", Li = "requested", zi = (function() {
  function e2(t2) {
    var n2, i2, o2, r2;
    En(this, e2), i2 = this, r2 = [t2], o2 = Fn(o2 = e2), Bn(n2 = Nn(i2, wi() ? Reflect.construct(o2, r2 || [], Fn(i2).constructor) : o2.apply(i2, r2)), "_onGridRenderedMemoizer", Xn()), Bn(n2, "_onScrollMemoizer", Xn(false)), Bn(n2, "_deferredInvalidateColumnIndex", null), Bn(n2, "_deferredInvalidateRowIndex", null), Bn(n2, "_recomputeScrollLeftFlag", false), Bn(n2, "_recomputeScrollTopFlag", false), Bn(n2, "_horizontalScrollBarSize", 0), Bn(n2, "_verticalScrollBarSize", 0), Bn(n2, "_scrollbarPresenceChanged", false), Bn(n2, "_scrollingContainer", void 0), Bn(n2, "_childrenToDisplay", void 0), Bn(n2, "_columnStartIndex", void 0), Bn(n2, "_columnStopIndex", void 0), Bn(n2, "_rowStartIndex", void 0), Bn(n2, "_rowStopIndex", void 0), Bn(n2, "_renderedColumnStartIndex", 0), Bn(n2, "_renderedColumnStopIndex", 0), Bn(n2, "_renderedRowStartIndex", 0), Bn(n2, "_renderedRowStopIndex", 0), Bn(n2, "_initialScrollTop", void 0), Bn(n2, "_initialScrollLeft", void 0), Bn(n2, "_disablePointerEventsTimeoutId", void 0), Bn(n2, "_styleCache", {}), Bn(n2, "_cellCache", {}), Bn(n2, "_debounceScrollEndedCallback", function() {
      n2._disablePointerEventsTimeoutId = null, n2.setState({ isScrolling: false, needToResetStyleCache: false });
    }), Bn(n2, "_invokeOnGridRenderedHelper", function() {
      var e3 = n2.props.onSectionRendered;
      n2._onGridRenderedMemoizer({ callback: e3, indices: { columnOverscanStartIndex: n2._columnStartIndex, columnOverscanStopIndex: n2._columnStopIndex, columnStartIndex: n2._renderedColumnStartIndex, columnStopIndex: n2._renderedColumnStopIndex, rowOverscanStartIndex: n2._rowStartIndex, rowOverscanStopIndex: n2._rowStopIndex, rowStartIndex: n2._renderedRowStartIndex, rowStopIndex: n2._renderedRowStopIndex } });
    }), Bn(n2, "_setScrollingContainerRef", function(e3) {
      n2._scrollingContainer = e3, "function" == typeof n2.props.elementRef ? n2.props.elementRef(e3) : "object" === Pn(n2.props.elementRef) && (n2.props.elementRef.current = e3);
    }), Bn(n2, "_onScroll", function(e3) {
      e3.target === n2._scrollingContainer && n2.handleScrollEvent(e3.target);
    });
    var l2 = new gi({ cellCount: t2.columnCount, cellSizeGetter: function(n3) {
      return e2._wrapSizeGetter(t2.columnWidth)(n3);
    }, estimatedCellSize: e2._getEstimatedColumnSize(t2) }), a2 = new gi({ cellCount: t2.rowCount, cellSizeGetter: function(n3) {
      return e2._wrapSizeGetter(t2.rowHeight)(n3);
    }, estimatedCellSize: e2._getEstimatedRowSize(t2) });
    return n2.state = { instanceProps: { columnSizeAndPositionManager: l2, rowSizeAndPositionManager: a2, prevColumnWidth: t2.columnWidth, prevRowHeight: t2.rowHeight, prevColumnCount: t2.columnCount, prevRowCount: t2.rowCount, prevIsScrolling: true === t2.isScrolling, prevScrollToColumn: t2.scrollToColumn, prevScrollToRow: t2.scrollToRow, scrollbarSize: 0, scrollbarSizeMeasured: false }, isScrolling: false, scrollDirectionHorizontal: 1, scrollDirectionVertical: 1, scrollLeft: 0, scrollTop: 0, scrollPositionChangeReason: null, needToResetStyleCache: false }, t2.scrollToRow > 0 && (n2._initialScrollTop = n2._getCalculatedScrollTop(t2, n2.state)), t2.scrollToColumn > 0 && (n2._initialScrollLeft = n2._getCalculatedScrollLeft(t2, n2.state)), n2;
  }
  return Hn(e2, C.PureComponent), Dn(e2, [{ key: "getOffsetForCell", value: function() {
    var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t2 = e3.alignment, n2 = void 0 === t2 ? this.props.scrollToAlignment : t2, i2 = e3.columnIndex, o2 = void 0 === i2 ? this.props.scrollToColumn : i2, r2 = e3.rowIndex, l2 = void 0 === r2 ? this.props.scrollToRow : r2, a2 = bi(bi({}, this.props), {}, { scrollToAlignment: n2, scrollToColumn: o2, scrollToRow: l2 });
    return { scrollLeft: this._getCalculatedScrollLeft(a2), scrollTop: this._getCalculatedScrollTop(a2) };
  } }, { key: "getTotalRowsHeight", value: function() {
    return this.state.instanceProps.rowSizeAndPositionManager.getTotalSize();
  } }, { key: "getTotalColumnsWidth", value: function() {
    return this.state.instanceProps.columnSizeAndPositionManager.getTotalSize();
  } }, { key: "handleScrollEvent", value: function(e3) {
    var t2 = e3.scrollLeft, n2 = void 0 === t2 ? 0 : t2, i2 = e3.scrollTop, o2 = void 0 === i2 ? 0 : i2;
    if (!(o2 < 0)) {
      this._debounceScrollEnded();
      var r2 = this.props, l2 = r2.autoHeight, a2 = r2.autoWidth, s2 = r2.height, c2 = r2.width, d2 = this.state.instanceProps, u2 = d2.scrollbarSize, h2 = d2.rowSizeAndPositionManager.getTotalSize(), f2 = d2.columnSizeAndPositionManager.getTotalSize(), p2 = Math.min(Math.max(0, f2 - c2 + u2), n2), g2 = Math.min(Math.max(0, h2 - s2 + u2), o2);
      if (this.state.scrollLeft !== p2 || this.state.scrollTop !== g2) {
        var m2 = { isScrolling: true, scrollDirectionHorizontal: p2 !== this.state.scrollLeft ? p2 > this.state.scrollLeft ? 1 : -1 : this.state.scrollDirectionHorizontal, scrollDirectionVertical: g2 !== this.state.scrollTop ? g2 > this.state.scrollTop ? 1 : -1 : this.state.scrollDirectionVertical, scrollPositionChangeReason: Ti };
        l2 || (m2.scrollTop = g2), a2 || (m2.scrollLeft = p2), m2.needToResetStyleCache = false, this.setState(m2);
      }
      this._invokeOnScrollMemoizer({ scrollLeft: p2, scrollTop: g2, totalColumnsWidth: f2, totalRowsHeight: h2 });
    }
  } }, { key: "invalidateCellSizeAfterRender", value: function(e3) {
    var t2 = e3.columnIndex, n2 = e3.rowIndex;
    this._deferredInvalidateColumnIndex = "number" == typeof this._deferredInvalidateColumnIndex ? Math.min(this._deferredInvalidateColumnIndex, t2) : t2, this._deferredInvalidateRowIndex = "number" == typeof this._deferredInvalidateRowIndex ? Math.min(this._deferredInvalidateRowIndex, n2) : n2;
  } }, { key: "measureAllCells", value: function() {
    var e3 = this.props, t2 = e3.columnCount, n2 = e3.rowCount, i2 = this.state.instanceProps;
    i2.columnSizeAndPositionManager.getSizeAndPositionOfCell(t2 - 1), i2.rowSizeAndPositionManager.getSizeAndPositionOfCell(n2 - 1);
  } }, { key: "recomputeGridSize", value: function() {
    var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t2 = e3.columnIndex, n2 = void 0 === t2 ? 0 : t2, i2 = e3.rowIndex, o2 = void 0 === i2 ? 0 : i2, r2 = this.props, l2 = r2.scrollToColumn, a2 = r2.scrollToRow, s2 = this.state.instanceProps;
    s2.columnSizeAndPositionManager.resetCell(n2), s2.rowSizeAndPositionManager.resetCell(o2), this._recomputeScrollLeftFlag = l2 >= 0 && (1 === this.state.scrollDirectionHorizontal ? n2 <= l2 : n2 >= l2), this._recomputeScrollTopFlag = a2 >= 0 && (1 === this.state.scrollDirectionVertical ? o2 <= a2 : o2 >= a2), this._styleCache = {}, this._cellCache = {}, this.forceUpdate();
  } }, { key: "scrollToCell", value: function(e3) {
    var t2 = e3.columnIndex, n2 = e3.rowIndex, i2 = this.props.columnCount, o2 = this.props;
    i2 > 1 && void 0 !== t2 && this._updateScrollLeftForScrollToColumn(bi(bi({}, o2), {}, { scrollToColumn: t2 })), void 0 !== n2 && this._updateScrollTopForScrollToRow(bi(bi({}, o2), {}, { scrollToRow: n2 }));
  } }, { key: "componentDidMount", value: function() {
    var t2 = this.props, n2 = t2.getScrollbarSize, i2 = t2.height, o2 = t2.scrollLeft, r2 = t2.scrollToColumn, l2 = t2.scrollTop, a2 = t2.scrollToRow, s2 = t2.width, c2 = this.state.instanceProps;
    if (this._initialScrollTop = 0, this._initialScrollLeft = 0, this._handleInvalidatedGridSize(), c2.scrollbarSizeMeasured || this.setState(function(e3) {
      var t3 = bi(bi({}, e3), {}, { needToResetStyleCache: false });
      return t3.instanceProps.scrollbarSize = n2(), t3.instanceProps.scrollbarSizeMeasured = true, t3;
    }), "number" == typeof o2 && o2 >= 0 || "number" == typeof l2 && l2 >= 0) {
      var d2 = e2._getScrollToPositionStateUpdate({ prevState: this.state, scrollLeft: o2, scrollTop: l2 });
      d2 && (d2.needToResetStyleCache = false, this.setState(d2));
    }
    this._scrollingContainer && (this._scrollingContainer.scrollLeft !== this.state.scrollLeft && (this._scrollingContainer.scrollLeft = this.state.scrollLeft), this._scrollingContainer.scrollTop !== this.state.scrollTop && (this._scrollingContainer.scrollTop = this.state.scrollTop));
    var u2 = i2 > 0 && s2 > 0;
    r2 >= 0 && u2 && this._updateScrollLeftForScrollToColumn(), a2 >= 0 && u2 && this._updateScrollTopForScrollToRow(), this._invokeOnGridRenderedHelper(), this._invokeOnScrollMemoizer({ scrollLeft: o2 || 0, scrollTop: l2 || 0, totalColumnsWidth: c2.columnSizeAndPositionManager.getTotalSize(), totalRowsHeight: c2.rowSizeAndPositionManager.getTotalSize() }), this._maybeCallOnScrollbarPresenceChange();
  } }, { key: "componentDidUpdate", value: function(e3, t2) {
    var n2 = this, i2 = this.props, o2 = i2.autoHeight, r2 = i2.autoWidth, l2 = i2.columnCount, a2 = i2.height, s2 = i2.rowCount, c2 = i2.scrollToAlignment, d2 = i2.scrollToColumn, u2 = i2.scrollToRow, h2 = i2.width, f2 = this.state, p2 = f2.scrollLeft, g2 = f2.scrollPositionChangeReason, m2 = f2.scrollTop, v2 = f2.instanceProps;
    this._handleInvalidatedGridSize();
    var S2 = l2 > 0 && 0 === e3.columnCount || s2 > 0 && 0 === e3.rowCount;
    g2 === Li && (!r2 && p2 >= 0 && (p2 !== this._scrollingContainer.scrollLeft || S2) && (this._scrollingContainer.scrollLeft = p2), !o2 && m2 >= 0 && (m2 !== this._scrollingContainer.scrollTop || S2) && (this._scrollingContainer.scrollTop = m2));
    var C2 = (0 === e3.width || 0 === e3.height) && a2 > 0 && h2 > 0;
    if (this._recomputeScrollLeftFlag ? (this._recomputeScrollLeftFlag = false, this._updateScrollLeftForScrollToColumn(this.props)) : mi({ cellSizeAndPositionManager: v2.columnSizeAndPositionManager, previousCellsCount: e3.columnCount, previousCellSize: e3.columnWidth, previousScrollToAlignment: e3.scrollToAlignment, previousScrollToIndex: e3.scrollToColumn, previousSize: e3.width, scrollOffset: p2, scrollToAlignment: c2, scrollToIndex: d2, size: h2, sizeJustIncreasedFromZero: C2, updateScrollIndexCallback: function() {
      return n2._updateScrollLeftForScrollToColumn(n2.props);
    } }), this._recomputeScrollTopFlag ? (this._recomputeScrollTopFlag = false, this._updateScrollTopForScrollToRow(this.props)) : mi({ cellSizeAndPositionManager: v2.rowSizeAndPositionManager, previousCellsCount: e3.rowCount, previousCellSize: e3.rowHeight, previousScrollToAlignment: e3.scrollToAlignment, previousScrollToIndex: e3.scrollToRow, previousSize: e3.height, scrollOffset: m2, scrollToAlignment: c2, scrollToIndex: u2, size: a2, sizeJustIncreasedFromZero: C2, updateScrollIndexCallback: function() {
      return n2._updateScrollTopForScrollToRow(n2.props);
    } }), this._invokeOnGridRenderedHelper(), p2 !== t2.scrollLeft || m2 !== t2.scrollTop) {
      var _2 = v2.rowSizeAndPositionManager.getTotalSize(), x2 = v2.columnSizeAndPositionManager.getTotalSize();
      this._invokeOnScrollMemoizer({ scrollLeft: p2, scrollTop: m2, totalColumnsWidth: x2, totalRowsHeight: _2 });
    }
    this._maybeCallOnScrollbarPresenceChange();
  } }, { key: "componentWillUnmount", value: function() {
    this._disablePointerEventsTimeoutId && xi(this._disablePointerEventsTimeoutId);
  } }, { key: "render", value: function() {
    var e3 = this.props, t2 = e3.autoContainerWidth, n2 = e3.autoHeight, i2 = e3.autoWidth, o2 = e3.className, r2 = e3.containerProps, l2 = e3.containerRole, a2 = e3.containerStyle, s2 = e3.height, c2 = e3.id, d2 = e3.noContentRenderer, u2 = e3.role, h2 = e3.style, f2 = e3.tabIndex, p2 = e3.width, g2 = this.state, m2 = g2.instanceProps, v2 = g2.needToResetStyleCache, S2 = this._isScrolling(), _2 = { boxSizing: "border-box", direction: "ltr", height: n2 ? "auto" : s2, position: "relative", width: i2 ? "auto" : p2, WebkitOverflowScrolling: "touch", willChange: "transform" };
    v2 && (this._styleCache = {}), this.state.isScrolling || this._resetStyleCache(), this._calculateChildrenToRender(this.props, this.state);
    var y2 = m2.columnSizeAndPositionManager.getTotalSize(), b2 = m2.rowSizeAndPositionManager.getTotalSize(), w2 = b2 > s2 ? m2.scrollbarSize : 0, T2 = y2 > p2 ? m2.scrollbarSize : 0;
    T2 === this._horizontalScrollBarSize && w2 === this._verticalScrollBarSize || (this._horizontalScrollBarSize = T2, this._verticalScrollBarSize = w2, this._scrollbarPresenceChanged = true), _2.overflowX = y2 + w2 <= p2 ? "hidden" : "auto", _2.overflowY = b2 + T2 <= s2 ? "hidden" : "auto";
    var L2 = this._childrenToDisplay, z2 = 0 === L2.length && s2 > 0 && p2 > 0;
    return C.createElement("div", x({ ref: this._setScrollingContainerRef }, r2, { "aria-label": this.props["aria-label"], "aria-readonly": this.props["aria-readonly"], className: Yn("ReactVirtualized__Grid", o2), id: c2, onScroll: this._onScroll, role: u2, style: bi(bi({}, _2), h2), tabIndex: f2 }), L2.length > 0 && C.createElement("div", { className: "ReactVirtualized__Grid__innerScrollContainer", role: l2, style: bi({ width: t2 ? "auto" : y2, height: b2, maxWidth: y2, maxHeight: b2, overflow: "hidden", pointerEvents: S2 ? "none" : "", position: "relative" }, a2) }, L2), z2 && d2());
  } }, { key: "_calculateChildrenToRender", value: function() {
    var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props, t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.state, n2 = e3.cellRenderer, i2 = e3.cellRangeRenderer, o2 = e3.columnCount, r2 = e3.deferredMeasurementCache, l2 = e3.height, a2 = e3.overscanColumnCount, s2 = e3.overscanIndicesGetter, c2 = e3.overscanRowCount, d2 = e3.rowCount, u2 = e3.width, h2 = e3.isScrollingOptOut, f2 = t2.scrollDirectionHorizontal, p2 = t2.scrollDirectionVertical, g2 = t2.instanceProps, m2 = this._initialScrollTop > 0 ? this._initialScrollTop : t2.scrollTop, v2 = this._initialScrollLeft > 0 ? this._initialScrollLeft : t2.scrollLeft, S2 = this._isScrolling(e3, t2);
    if (this._childrenToDisplay = [], l2 > 0 && u2 > 0) {
      var C2 = g2.columnSizeAndPositionManager.getVisibleCellRange({ containerSize: u2, offset: v2 }), _2 = g2.rowSizeAndPositionManager.getVisibleCellRange({ containerSize: l2, offset: m2 }), x2 = g2.columnSizeAndPositionManager.getOffsetAdjustment({ containerSize: u2, offset: v2 }), y2 = g2.rowSizeAndPositionManager.getOffsetAdjustment({ containerSize: l2, offset: m2 });
      this._renderedColumnStartIndex = C2.start, this._renderedColumnStopIndex = C2.stop, this._renderedRowStartIndex = _2.start, this._renderedRowStopIndex = _2.stop;
      var b2 = s2({ direction: "horizontal", cellCount: o2, overscanCellsCount: a2, scrollDirection: f2, startIndex: "number" == typeof C2.start ? C2.start : 0, stopIndex: "number" == typeof C2.stop ? C2.stop : -1 }), w2 = s2({ direction: "vertical", cellCount: d2, overscanCellsCount: c2, scrollDirection: p2, startIndex: "number" == typeof _2.start ? _2.start : 0, stopIndex: "number" == typeof _2.stop ? _2.stop : -1 }), T2 = b2.overscanStartIndex, L2 = b2.overscanStopIndex, z2 = w2.overscanStartIndex, R2 = w2.overscanStopIndex;
      if (r2) {
        if (!r2.hasFixedHeight()) {
          for (var I2 = z2; I2 <= R2; I2++) if (!r2.has(I2, 0)) {
            T2 = 0, L2 = o2 - 1;
            break;
          }
        }
        if (!r2.hasFixedWidth()) {
          for (var A2 = T2; A2 <= L2; A2++) if (!r2.has(0, A2)) {
            z2 = 0, R2 = d2 - 1;
            break;
          }
        }
      }
      this._childrenToDisplay = i2({ cellCache: this._cellCache, cellRenderer: n2, columnSizeAndPositionManager: g2.columnSizeAndPositionManager, columnStartIndex: T2, columnStopIndex: L2, deferredMeasurementCache: r2, horizontalOffsetAdjustment: x2, isScrolling: S2, isScrollingOptOut: h2, parent: this, rowSizeAndPositionManager: g2.rowSizeAndPositionManager, rowStartIndex: z2, rowStopIndex: R2, scrollLeft: v2, scrollTop: m2, styleCache: this._styleCache, verticalOffsetAdjustment: y2, visibleColumnIndices: C2, visibleRowIndices: _2 }), this._columnStartIndex = T2, this._columnStopIndex = L2, this._rowStartIndex = z2, this._rowStopIndex = R2;
    }
  } }, { key: "_debounceScrollEnded", value: function() {
    var e3 = this.props.scrollingResetTimeInterval;
    this._disablePointerEventsTimeoutId && xi(this._disablePointerEventsTimeoutId), this._disablePointerEventsTimeoutId = (function(e4, t2) {
      var n2;
      Promise.resolve().then(function() {
        n2 = Date.now();
      });
      var i2 = function() {
        Date.now() - n2 >= t2 ? e4.call() : o2.id = Ci(i2);
      }, o2 = { id: Ci(i2) };
      return o2;
    })(this._debounceScrollEndedCallback, e3);
  } }, { key: "_handleInvalidatedGridSize", value: function() {
    if ("number" == typeof this._deferredInvalidateColumnIndex && "number" == typeof this._deferredInvalidateRowIndex) {
      var e3 = this._deferredInvalidateColumnIndex, t2 = this._deferredInvalidateRowIndex;
      this._deferredInvalidateColumnIndex = null, this._deferredInvalidateRowIndex = null, this.recomputeGridSize({ columnIndex: e3, rowIndex: t2 });
    }
  } }, { key: "_invokeOnScrollMemoizer", value: function(e3) {
    var t2 = this, n2 = e3.scrollLeft, i2 = e3.scrollTop, o2 = e3.totalColumnsWidth, r2 = e3.totalRowsHeight;
    this._onScrollMemoizer({ callback: function(e4) {
      var n3 = e4.scrollLeft, i3 = e4.scrollTop, l2 = t2.props, a2 = l2.height;
      (0, l2.onScroll)({ clientHeight: a2, clientWidth: l2.width, scrollHeight: r2, scrollLeft: n3, scrollTop: i3, scrollWidth: o2 });
    }, indices: { scrollLeft: n2, scrollTop: i2 } });
  } }, { key: "_isScrolling", value: function() {
    var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props, t2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.state;
    return Object.hasOwnProperty.call(e3, "isScrolling") ? Boolean(e3.isScrolling) : Boolean(t2.isScrolling);
  } }, { key: "_maybeCallOnScrollbarPresenceChange", value: function() {
    if (this._scrollbarPresenceChanged) {
      var e3 = this.props.onScrollbarPresenceChange;
      this._scrollbarPresenceChanged = false, e3({ horizontal: this._horizontalScrollBarSize > 0, size: this.state.instanceProps.scrollbarSize, vertical: this._verticalScrollBarSize > 0 });
    }
  } }, { key: "scrollToPosition", value: function(t2) {
    var n2 = t2.scrollLeft, i2 = t2.scrollTop, o2 = e2._getScrollToPositionStateUpdate({ prevState: this.state, scrollLeft: n2, scrollTop: i2 });
    o2 && (o2.needToResetStyleCache = false, this.setState(o2));
  } }, { key: "_getCalculatedScrollLeft", value: function() {
    var t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props, n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.state;
    return e2._getCalculatedScrollLeft(t2, n2);
  } }, { key: "_updateScrollLeftForScrollToColumn", value: function() {
    var t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props, n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.state, i2 = e2._getScrollLeftForScrollToColumnStateUpdate(t2, n2);
    i2 && (i2.needToResetStyleCache = false, this.setState(i2));
  } }, { key: "_getCalculatedScrollTop", value: function() {
    var t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props, n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.state;
    return e2._getCalculatedScrollTop(t2, n2);
  } }, { key: "_resetStyleCache", value: function() {
    var e3 = this._styleCache, t2 = this._cellCache, n2 = this.props.isScrollingOptOut;
    this._cellCache = {}, this._styleCache = {};
    for (var i2 = this._rowStartIndex; i2 <= this._rowStopIndex; i2++) for (var o2 = this._columnStartIndex; o2 <= this._columnStopIndex; o2++) {
      var r2 = "".concat(i2, "-").concat(o2);
      this._styleCache[r2] = e3[r2], n2 && (this._cellCache[r2] = t2[r2]);
    }
  } }, { key: "_updateScrollTopForScrollToRow", value: function() {
    var t2 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.props, n2 = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.state, i2 = e2._getScrollTopForScrollToRowStateUpdate(t2, n2);
    i2 && (i2.needToResetStyleCache = false, this.setState(i2));
  } }], [{ key: "getDerivedStateFromProps", value: function(t2, n2) {
    var i2 = {};
    0 === t2.columnCount && 0 !== n2.scrollLeft || 0 === t2.rowCount && 0 !== n2.scrollTop ? (i2.scrollLeft = 0, i2.scrollTop = 0) : (t2.scrollLeft !== n2.scrollLeft && t2.scrollToColumn < 0 || t2.scrollTop !== n2.scrollTop && t2.scrollToRow < 0) && Object.assign(i2, e2._getScrollToPositionStateUpdate({ prevState: n2, scrollLeft: t2.scrollLeft, scrollTop: t2.scrollTop }));
    var o2, r2, l2 = n2.instanceProps;
    return i2.needToResetStyleCache = false, t2.columnWidth === l2.prevColumnWidth && t2.rowHeight === l2.prevRowHeight || (i2.needToResetStyleCache = true), l2.columnSizeAndPositionManager.configure({ cellCount: t2.columnCount, estimatedCellSize: e2._getEstimatedColumnSize(t2), cellSizeGetter: e2._wrapSizeGetter(t2.columnWidth) }), l2.rowSizeAndPositionManager.configure({ cellCount: t2.rowCount, estimatedCellSize: e2._getEstimatedRowSize(t2), cellSizeGetter: e2._wrapSizeGetter(t2.rowHeight) }), 0 !== l2.prevColumnCount && 0 !== l2.prevRowCount || (l2.prevColumnCount = 0, l2.prevRowCount = 0), t2.autoHeight && false === t2.isScrolling && true === l2.prevIsScrolling && Object.assign(i2, { isScrolling: false }), di({ cellCount: l2.prevColumnCount, cellSize: "number" == typeof l2.prevColumnWidth ? l2.prevColumnWidth : null, computeMetadataCallback: function() {
      return l2.columnSizeAndPositionManager.resetCell(0);
    }, computeMetadataCallbackProps: t2, nextCellsCount: t2.columnCount, nextCellSize: "number" == typeof t2.columnWidth ? t2.columnWidth : null, nextScrollToIndex: t2.scrollToColumn, scrollToIndex: l2.prevScrollToColumn, updateScrollOffsetForScrollToIndex: function() {
      o2 = e2._getScrollLeftForScrollToColumnStateUpdate(t2, n2);
    } }), di({ cellCount: l2.prevRowCount, cellSize: "number" == typeof l2.prevRowHeight ? l2.prevRowHeight : null, computeMetadataCallback: function() {
      return l2.rowSizeAndPositionManager.resetCell(0);
    }, computeMetadataCallbackProps: t2, nextCellsCount: t2.rowCount, nextCellSize: "number" == typeof t2.rowHeight ? t2.rowHeight : null, nextScrollToIndex: t2.scrollToRow, scrollToIndex: l2.prevScrollToRow, updateScrollOffsetForScrollToIndex: function() {
      r2 = e2._getScrollTopForScrollToRowStateUpdate(t2, n2);
    } }), l2.prevColumnCount = t2.columnCount, l2.prevColumnWidth = t2.columnWidth, l2.prevIsScrolling = true === t2.isScrolling, l2.prevRowCount = t2.rowCount, l2.prevRowHeight = t2.rowHeight, l2.prevScrollToColumn = t2.scrollToColumn, l2.prevScrollToRow = t2.scrollToRow, l2.scrollbarSize = t2.getScrollbarSize(), void 0 === l2.scrollbarSize ? (l2.scrollbarSizeMeasured = false, l2.scrollbarSize = 0) : l2.scrollbarSizeMeasured = true, i2.instanceProps = l2, bi(bi(bi({}, i2), o2), r2);
  } }, { key: "_getEstimatedColumnSize", value: function(e3) {
    return "number" == typeof e3.columnWidth ? e3.columnWidth : e3.estimatedColumnSize;
  } }, { key: "_getEstimatedRowSize", value: function(e3) {
    return "number" == typeof e3.rowHeight ? e3.rowHeight : e3.estimatedRowSize;
  } }, { key: "_getScrollToPositionStateUpdate", value: function(e3) {
    var t2 = e3.prevState, n2 = e3.scrollLeft, i2 = e3.scrollTop, o2 = { scrollPositionChangeReason: Li };
    return "number" == typeof n2 && n2 >= 0 && (o2.scrollDirectionHorizontal = n2 > t2.scrollLeft ? 1 : -1, o2.scrollLeft = n2), "number" == typeof i2 && i2 >= 0 && (o2.scrollDirectionVertical = i2 > t2.scrollTop ? 1 : -1, o2.scrollTop = i2), "number" == typeof n2 && n2 >= 0 && n2 !== t2.scrollLeft || "number" == typeof i2 && i2 >= 0 && i2 !== t2.scrollTop ? o2 : {};
  } }, { key: "_wrapSizeGetter", value: function(e3) {
    return "function" == typeof e3 ? e3 : function() {
      return e3;
    };
  } }, { key: "_getCalculatedScrollLeft", value: function(e3, t2) {
    var n2 = e3.columnCount, i2 = e3.height, o2 = e3.scrollToAlignment, r2 = e3.scrollToColumn, l2 = e3.width, a2 = t2.scrollLeft, s2 = t2.instanceProps;
    if (n2 > 0) {
      var c2 = n2 - 1, d2 = r2 < 0 ? c2 : Math.min(c2, r2), u2 = s2.rowSizeAndPositionManager.getTotalSize(), h2 = s2.scrollbarSizeMeasured && u2 > i2 ? s2.scrollbarSize : 0;
      return s2.columnSizeAndPositionManager.getUpdatedOffsetForIndex({ align: o2, containerSize: l2 - h2, currentOffset: a2, targetIndex: d2 });
    }
    return 0;
  } }, { key: "_getScrollLeftForScrollToColumnStateUpdate", value: function(t2, n2) {
    var i2 = n2.scrollLeft, o2 = e2._getCalculatedScrollLeft(t2, n2);
    return "number" == typeof o2 && o2 >= 0 && i2 !== o2 ? e2._getScrollToPositionStateUpdate({ prevState: n2, scrollLeft: o2, scrollTop: -1 }) : {};
  } }, { key: "_getCalculatedScrollTop", value: function(e3, t2) {
    var n2 = e3.height, i2 = e3.rowCount, o2 = e3.scrollToAlignment, r2 = e3.scrollToRow, l2 = e3.width, a2 = t2.scrollTop, s2 = t2.instanceProps;
    if (i2 > 0) {
      var c2 = i2 - 1, d2 = r2 < 0 ? c2 : Math.min(c2, r2), u2 = s2.columnSizeAndPositionManager.getTotalSize(), h2 = s2.scrollbarSizeMeasured && u2 > l2 ? s2.scrollbarSize : 0;
      return s2.rowSizeAndPositionManager.getUpdatedOffsetForIndex({ align: o2, containerSize: n2 - h2, currentOffset: a2, targetIndex: d2 });
    }
    return 0;
  } }, { key: "_getScrollTopForScrollToRowStateUpdate", value: function(t2, n2) {
    var i2 = n2.scrollTop, o2 = e2._getCalculatedScrollTop(t2, n2);
    return "number" == typeof o2 && o2 >= 0 && i2 !== o2 ? e2._getScrollToPositionStateUpdate({ prevState: n2, scrollLeft: -1, scrollTop: o2 }) : {};
  } }]);
})();
Bn(zi, "defaultProps", { "aria-label": "grid", "aria-readonly": true, autoContainerWidth: false, autoHeight: false, autoWidth: false, cellRangeRenderer: function(e2) {
  for (var t2 = e2.cellCache, n2 = e2.cellRenderer, i2 = e2.columnSizeAndPositionManager, o2 = e2.columnStartIndex, r2 = e2.columnStopIndex, l2 = e2.deferredMeasurementCache, a2 = e2.horizontalOffsetAdjustment, s2 = e2.isScrolling, c2 = e2.isScrollingOptOut, d2 = e2.parent, u2 = e2.rowSizeAndPositionManager, h2 = e2.rowStartIndex, f2 = e2.rowStopIndex, p2 = e2.styleCache, g2 = e2.verticalOffsetAdjustment, m2 = e2.visibleColumnIndices, v2 = e2.visibleRowIndices, S2 = [], C2 = i2.areOffsetsAdjusted() || u2.areOffsetsAdjusted(), _2 = !s2 && !C2, x2 = h2; x2 <= f2; x2++) for (var y2 = u2.getSizeAndPositionOfCell(x2), w2 = o2; w2 <= r2; w2++) {
    var T2 = i2.getSizeAndPositionOfCell(w2), L2 = w2 >= m2.start && w2 <= m2.stop && x2 >= v2.start && x2 <= v2.stop, z2 = "".concat(x2, "-").concat(w2), R2 = void 0;
    _2 && p2[z2] ? R2 = p2[z2] : l2 && !l2.has(x2, w2) ? R2 = { height: "auto", left: 0, position: "absolute", top: 0, width: "auto" } : (R2 = { height: y2.size, left: T2.offset + a2, position: "absolute", top: y2.offset + g2, width: T2.size }, p2[z2] = R2);
    var I2 = { columnIndex: w2, isScrolling: s2, isVisible: L2, key: z2, parent: d2, rowIndex: x2, style: R2 }, A2 = void 0;
    !c2 && !s2 || a2 || g2 ? A2 = n2(I2) : (t2[z2] || (t2[z2] = n2(I2)), A2 = t2[z2]), null != A2 && false !== A2 && (A2.props.role || (A2 = b.cloneElement(A2, { role: "gridcell" })), S2.push(A2));
  }
  return S2;
}, containerRole: "row", containerStyle: {}, estimatedColumnSize: 100, estimatedRowSize: 30, getScrollbarSize: Jn, noContentRenderer: function() {
  return null;
}, onScroll: function() {
}, onScrollbarPresenceChange: function() {
}, onSectionRendered: function() {
}, overscanColumnCount: 0, overscanIndicesGetter: function(e2) {
  var t2 = e2.cellCount, n2 = e2.overscanCellsCount, i2 = e2.scrollDirection, o2 = e2.startIndex, r2 = e2.stopIndex;
  return 1 === i2 ? { overscanStartIndex: Math.max(0, o2), overscanStopIndex: Math.min(t2 - 1, r2 + n2) } : { overscanStartIndex: Math.max(0, o2 - n2), overscanStopIndex: Math.min(t2 - 1, r2) };
}, overscanRowCount: 10, role: "grid", scrollingResetTimeInterval: 150, scrollToAlignment: "auto", scrollToColumn: -1, scrollToRow: -1, style: {}, tabIndex: 0, isScrollingOptOut: false }), _(zi);
function Ri() {
  try {
    var e2 = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch (t2) {
  }
  return (Ri = function() {
    return !!e2;
  })();
}
var Ii = (function() {
  function e2() {
    var t2, n2, i2, o2;
    En(this, e2);
    for (var r2 = arguments.length, l2 = new Array(r2), a2 = 0; a2 < r2; a2++) l2[a2] = arguments[a2];
    return n2 = this, i2 = e2, o2 = [].concat(l2), i2 = Fn(i2), Bn(t2 = Nn(n2, Ri() ? Reflect.construct(i2, o2 || [], Fn(n2).constructor) : i2.apply(n2, o2)), "Grid", void 0), Bn(t2, "_cellRenderer", function(e3) {
      var n3 = e3.parent, i3 = e3.rowIndex, o3 = e3.style, r3 = e3.isScrolling, l3 = e3.isVisible, a3 = e3.key, s2 = t2.props.rowRenderer, c2 = Object.getOwnPropertyDescriptor(o3, "width");
      return c2 && c2.writable && (o3.width = "100%"), s2({ index: i3, style: o3, isScrolling: r3, isVisible: l3, key: a3, parent: n3 });
    }), Bn(t2, "_setRef", function(e3) {
      t2.Grid = e3;
    }), Bn(t2, "_onScroll", function(e3) {
      var n3 = e3.clientHeight, i3 = e3.scrollHeight, o3 = e3.scrollTop;
      (0, t2.props.onScroll)({ clientHeight: n3, scrollHeight: i3, scrollTop: o3 });
    }), Bn(t2, "_onSectionRendered", function(e3) {
      var n3 = e3.rowOverscanStartIndex, i3 = e3.rowOverscanStopIndex, o3 = e3.rowStartIndex, r3 = e3.rowStopIndex;
      (0, t2.props.onRowsRendered)({ overscanStartIndex: n3, overscanStopIndex: i3, startIndex: o3, stopIndex: r3 });
    }), t2;
  }
  return Hn(e2, C.PureComponent), Dn(e2, [{ key: "forceUpdateGrid", value: function() {
    this.Grid && this.Grid.forceUpdate();
  } }, { key: "getOffsetForRow", value: function(e3) {
    var t2 = e3.alignment, n2 = e3.index;
    return this.Grid ? this.Grid.getOffsetForCell({ alignment: t2, rowIndex: n2, columnIndex: 0 }).scrollTop : 0;
  } }, { key: "invalidateCellSizeAfterRender", value: function(e3) {
    var t2 = e3.columnIndex, n2 = e3.rowIndex;
    this.Grid && this.Grid.invalidateCellSizeAfterRender({ rowIndex: n2, columnIndex: t2 });
  } }, { key: "measureAllRows", value: function() {
    this.Grid && this.Grid.measureAllCells();
  } }, { key: "recomputeGridSize", value: function() {
    var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, t2 = e3.columnIndex, n2 = void 0 === t2 ? 0 : t2, i2 = e3.rowIndex, o2 = void 0 === i2 ? 0 : i2;
    this.Grid && this.Grid.recomputeGridSize({ rowIndex: o2, columnIndex: n2 });
  } }, { key: "recomputeRowHeights", value: function() {
    var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
    this.Grid && this.Grid.recomputeGridSize({ rowIndex: e3, columnIndex: 0 });
  } }, { key: "scrollToPosition", value: function() {
    var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
    this.Grid && this.Grid.scrollToPosition({ scrollTop: e3 });
  } }, { key: "scrollToRow", value: function() {
    var e3 = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
    this.Grid && this.Grid.scrollToCell({ columnIndex: 0, rowIndex: e3 });
  } }, { key: "render", value: function() {
    var e3 = this.props, t2 = e3.className, n2 = e3.noRowsRenderer, i2 = e3.scrollToIndex, o2 = e3.width, r2 = Yn("ReactVirtualized__List", t2);
    return C.createElement(zi, x({}, this.props, { autoContainerWidth: true, cellRenderer: this._cellRenderer, className: r2, columnWidth: o2, columnCount: 1, noContentRenderer: n2, onScroll: this._onScroll, onSectionRendered: this._onSectionRendered, ref: this._setRef, scrollToRow: i2 }));
  } }]);
})();
Bn(Ii, "defaultProps", { autoHeight: false, estimatedRowSize: 30, onScroll: function() {
}, noRowsRenderer: function() {
  return null;
}, onRowsRendered: function() {
}, overscanIndicesGetter: function(e2) {
  var t2 = e2.cellCount, n2 = e2.overscanCellsCount, i2 = e2.scrollDirection, o2 = e2.startIndex, r2 = e2.stopIndex;
  return n2 = Math.max(1, n2), 1 === i2 ? { overscanStartIndex: Math.max(0, o2 - 1), overscanStopIndex: Math.min(t2 - 1, r2 + n2) } : { overscanStartIndex: Math.max(0, o2 - n2), overscanStopIndex: Math.min(t2 - 1, r2 + 1) };
}, overscanRowCount: 10, scrollToAlignment: "auto", scrollToIndex: -1, style: {} });
const Ai = e.button.withConfig({ componentId: "sc-b2fc8060-0" })(["color:", ";padding:14px 16px;border-right:1px solid black;border-left:1px solid black;overflow:unset;border:1px solid black;background-color:", ";cursor:", ";text-align:left;display:block;&:hover{background-color:", ";}.highlighted-epg-cell{background-color:", ";}&:focus{background-color:", ";}.cell-wrapper{display:inline-block;left:161px;position:sticky;max-width:100%;transition:width 0.1s ease;will-change:width;}"], i.white, (e2) => e2.backgroundColor, (e2) => e2.isDummySlot ? "auto" : "pointer", i.dropdownHover, i.magenta, i.magenta), ki = e.p.withConfig({ componentId: "sc-b2fc8060-1" })(["white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:", ";font-family:", ";font-size:", ";font-weight:400;line-height:", ";&::selection{background:", ";}"], i.white, w.regular, r.heading, T.height28, i.transparent), Ei = e.div.withConfig({ componentId: "sc-b2fc8060-3" })(["height:100%;width:100%;display:flex;justify-content:center;align-items:center;overflow:hidden;"]), Pi = e.div.withConfig({ componentId: "sc-b2fc8060-4" })(["display:flex;align-items:center;position:relative;overflow:hidden;max-width:100%;&::selection{background:", ";}.epg-icons{display:flex;align-items:center;img{margin-left:16px;width:18px;&::selection{background:", ";}}.restart-icon{order:", ";}.record-icon{order:", ";}.ear-icon{width:20px;}.blackout-icon{width:21px;}}"], i.transparent, i.transparent, (e2) => e2.cellWidth < 77 ? 2 : 1, (e2) => e2.cellWidth < 77 ? 1 : 2), Oi = e.span.withConfig({ componentId: "sc-5eef3fbf-0" })(["white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0.6;color:", ";font-family:", ";font-size:", ";line-height:", ";display:inline-block;max-width:100%;width:100%;.show-bar{border-left:2px solid #fff;padding:0 8px;&:first-child{padding-left:0;border:none;}}p{display:inline-block;&::selection{background:", ";}}&::selection{background:", ";}"], i.white, w.regular, r.subHeading, T.height28, i.transparent, i.transparent), Mi = (e2) => {
  const { programTiming: t2, genreNames: n2, scheduleTimingLabel: i2, genresLabel: o2 } = e2 || {};
  return L.jsxs(Oi, { className: "cell-subheading-wrapper", children: [t2 && L.jsx(z, { className: "show-bar schedule-time", text: t2, ariaLabel: i2 }), n2 && L.jsx(z, { className: "show-bar", text: n2, ariaLabel: "".concat(o2, ": ").concat(n2) })] });
}, Di = (e2) => {
  const { slot_type: t2 } = e2 || {};
  return t2 && t2.toLowerCase() === R;
}, Ni = (e2, t2, n2, i2) => {
  const { cmsRecordingEnable: o2, isLoggedIn: r2, is_recording_enabled: l2, redirectToDetailPage: a2, labelDataNotAvailable: s2, hashedChannelList: d2, securitySettings: u2, parentalSettings: h2, lockState: f2, recordingsHashMap: p2, adultRecordingsHashMap: g2, timeOptions: m2, showRedDotsForPastRecordings: S2, dateList: C2, showWhiteDotsForPastRecordings: _2, tvCoreTranslations: x2 } = n2, { index: y2, key: b2, style: w2 } = e2, { program: T2, channel_number: z2, dt_channel_number: R2, cellPosition: { width: Q2 } } = t2, J2 = O(T2, u2, h2, f2), { lock: $2, type: ee2 } = J2 || {}, { is_recording_available_content: te2, program_id: ne2, start_time: ie2, end_time: oe2, description: re2 = s2, is_blackout: le2, is_adult: ae2 } = T2, se2 = d2 && d2[z2], ce2 = ae2 ? g2 : p2, { scheduleTiming: de2, genresText: ue2, catchupText: he2, audioChannelText: fe2, blackedoutText: pe2, lockedContentText: ge2, seriesScheduledRecording: me2, recordingFailed: ve2, programScheduledRecording: Se2, programCanRecorded: Ce2 } = M({ translationKey: ["scheduleTiming", "genresText", "catchupText", "audioChannelText", "blackedoutText", "lockedContentText", "seriesScheduledRecording", "recordingFailed", "programScheduledRecording", "programCanRecorded"], formatValues: { scheduleTiming: [E(ie2, P), E(oe2, P)] }, tvCoreTranslations: x2 });
  let _e2, xe2 = "", ye2 = "";
  const be2 = "".concat(ne2, "-").concat(ie2, "-").concat(R2), we2 = (e3) => {
    e3.series_id && e3.is_recording_complete_series ? (_e2 = vn, xe2 = "".concat(U.SCHEDULED, "-").concat(be2), ye2 = me2) : e3.item_state === U.FAILED ? (_e2 = V, xe2 = "".concat(U.FAILED, "-").concat(be2), ye2 = ve2) : (_e2 = Sn, xe2 = "".concat(U.RECORDING, "-").concat(be2), ye2 = Se2);
  }, Te2 = D(N(m2), oe2), Le2 = () => {
    let e3 = Z;
    Te2 && (e3 = _2 && Z), xe2 = "".concat(U.RECORD, "-").concat(be2), e3 && (_e2 = e3, ye2 = Ce2);
  };
  if (te2 && r2) if (ce2) {
    const e3 = "".concat(ne2, "_").concat(ie2, "_").concat(W(R2) ? R2 : z2), t3 = ce2.has(e3) ? ce2.get(e3) : null;
    t3 ? Te2 ? S2 && we2(t3) : we2(t3) : Le2();
  } else Le2();
  const ze2 = ((e3, t3) => {
    const { start_time: n3, end_time: i3, description: o3, cta: r3, is_catchup_enabled: l3, genres: a3 = [] } = e3 || {}, s3 = !(!l3 || !I(n3, t3)), c2 = (a3 || []).map((e4) => e4.name).join(A);
    return { duration: o3 ? E(n3, P) + "-" + E(i3, P) : "-", cta: k(r3 && r3.deeplink), showRestartIcon: s3, genreNames: c2, isFiller: Di(e3) };
  })(T2, m2), { duration: Re2, showRestartIcon: Ie2, genreNames: Ae2, isFiller: ke2 } = ze2, Ee2 = se2 && se2.is_audio, Pe2 = F(ie2, oe2, m2), Oe2 = ke2 && (!Ee2 || !Pe2), Me2 = { ...w2, padding: 0 === Q2 && 0, border: 0 === Q2 && 0 }, De2 = null == i2 ? void 0 : i2.getBoundingClientRect(), Ne2 = w2.width, Fe2 = w2.left + De2.x, je2 = !$2 && { width: Fe2 <= Y ? "".concat(Ne2 - (Y - Fe2) - X, "px") : G }, He2 = r2 && Ie2, Be2 = _e2 && l2 && o2, Ge2 = le2 || Ee2 || He2 || Be2, We2 = "".concat(de2, ", ").concat((() => {
    const e3 = E(ie2, c), t3 = (null == C2 ? void 0 : C2.length) && C2.find((t4) => t4.date === e3);
    return (null == t3 ? void 0 : t3.title) || "";
  })());
  return L.jsxs(Ai, { style: Me2, isDummySlot: Oe2, onClick: (e3) => {
    a2(e3, { isLocked: $2, type: ee2, index: y2, isAudioChannel: Ee2, isLive: Pe2, processedData: ze2 });
  }, className: "program-cell", backgroundColor: Pe2 ? j.live : j.nonLive, onFocus: (e3) => {
    var t3, n3;
    if (null == (t3 = e3.target) || t3.classList.add("highlighted-epg-cell"), Pe2) {
      const t4 = q(ie2, oe2), i3 = Math.floor(K(null == t4 ? void 0 : t4.passedDuration, v)), o3 = Math.floor(K(null == t4 ? void 0 : t4.totalDuration, v)) - i3, { minutesRemaining: r3 } = M({ translationKey: ["minutesRemaining"], formatValues: { minutesRemaining: [o3] }, tvCoreTranslations: x2 }), l3 = null == (n3 = e3.target) ? void 0 : n3.querySelector("span .schedule-time"), a3 = null == l3 ? void 0 : l3.getAttribute("aria-label");
      null == l3 || l3.setAttribute("aria-label", "".concat(a3, " ").concat(r3));
    }
  }, onBlur: (e3) => {
    var t3, n3;
    null == (n3 = null == (t3 = null == e3 ? void 0 : e3.target) ? void 0 : t3.querySelector("span .schedule-time")) || n3.removeAttribute("aria-label");
  }, "data-live": !!Pe2 || null, children: [$2 && L.jsx(Ei, { children: L.jsx(H, { image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='15px'%20height='17px'%20viewBox='0%200%2015%2017'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e7BAE6161-BBE1-4E8C-B054-BC071FCB4B24svg.%3c/title%3e%3cg%20id='UI-kit---icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='UI-Kit-Icons-24-32-48'%20transform='translate(-147.000000,%20-654.000000)'%20fill='%23FDCA00'%3e%3cg%20id='A-IC/046_locked/Locked_active1/24'%20transform='translate(147.000000,%20654.000000)'%3e%3cg%20id='01-Atom/Icons/ICA-IC/0046-1_36x36'%20transform='translate(0.500000,%200.000000)'%3e%3cpath%20d='M12.9130435,6.55731679%20L10.139087,6.55731679%20L9.52395652,6.55731679%20L3.99423913,6.55731679%20L3.34271739,6.55731679%20L0.586956522,6.55731679%20C0.263836957,6.55731679%200,6.82029906%200,7.14172183%20L0,15.615595%20C0,15.9370177%200.263836957,16.2%200.586956522,16.2%20L12.9130435,16.2%20C13.236163,16.2%2013.5,15.9370177%2013.5,15.615595%20L13.5,7.14172183%20C13.5,6.82029906%2013.236163,6.55731679%2012.9130435,6.55731679%20L12.9130435,6.55731679%20Z%20M4.10869565,5.97291174%20L3.22826087,5.97291174%20L3.22826087,3.50613806%20C3.22826087,1.57292617%204.80834783,0%206.75029348,0%20C8.69194565,0%2010.2717391,1.57263397%2010.2717391,3.50613806%20L10.2717391,5.97291174%20L9.39130435,5.97291174%20L9.39130435,3.50613806%20C9.39130435,2.05622914%208.20653261,0.876607565%206.75029348,0.876607565%20C5.29376087,0.876607565%204.10869565,2.05622914%204.10869565,3.50613806%20L4.10869565,5.97291174%20Z'%20id='01-Atom/Icons/ICA-IC/0A-IC/046-4_96x96'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", className: "lock-icon", altText: ge2 }) }), !$2 && L.jsxs(B, { className: "cell-wrapper", style: je2, children: [L.jsxs(Pi, { cellWidth: Q2, className: "cell-title-wrapper", children: [L.jsx(ki, { className: "cell-title", children: re2 }), Ge2 && L.jsxs(B, { className: "epg-icons", children: [le2 && L.jsx(H, { image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAO9SURBVHgB7VnLVdtAFL0j2TlZOhVEVABZhBNWMSVQAaQCoAKggkAFuANKQFn5HLMAKohSAc4uJ7Y0vCfGYND8LXuD78YgjWfenTvzfgbWWON9Q6AlyCH6lcCWEPhO/25JgR599tTrMS1UQKKQwH1SIRc7yNECFiIgb8nAKQ4riSO8GOuLAgnyZIIzIlMgElEElOEnyvDFkWAQSySYgBzRjgOnCN9xF/h4nXW2MQj5UhABeYOfre26AYnAufiKY9/xXgT4yMgJrmiH+lgByBHciQ52xReMXWMTeKCaIF+V8QwpyYtNceUz1qlAxLFhl3knn9zmH7VKj55thm6Cz3GyEpiOcEADLuGH+6rEUecjyW+RfjrEQZJi35tMheP0G85Nr40EKDBlMsU1LZTBD0VS0rn1dIWKyInH/OOkiw3TphjvQJXgNMB4RlYx4aHfdzo7GAgmTMfNMbSOOaaXWgXYCDLmN+IQpITycKz0lm0cqfBJp4JWAd59xCNICTaKlNircyULqv96R6IloBKyRRBGgtQqS/ywD8Kh7nGDAGeVtrPPZ9a1WwpBJLqUndLG5ZYhvcmw6bkaBOj49GEB5UEX6vIVcCOIRDnFme09xYXGPWkq4LhMnGyx5MsgwTGEPowxRBc7GgSI5WcYQAbnz38vgUR9oYXZrYoEm2+f6RTIYABXU68mXAIJWan0Q49GCp/4DHqZvSnvEkgUlndeBIKxrDvhAx0Bcw6eWu5HWySEtdJzR2IhzQToXQYL2iDBabdxfs28zTjw5qLOoy40bu218KIkbGl2pbngOgVymNGb/rPHiXqOSBJcf1jn1bjYpgLSnt6mHXNq+2qxCBJkzKFtECmQN9bRDSxHeIDFnVLltdv17KxFFEYmFOk2Nt4+1LtRiQtYQJXUZUimGaCEDbl2ft1DvqjUiXiAzbCA1kc954JKUJG0oSuS9PUAGUULWVVQrY/rFSkxMFV4xkicduuqzLq7TIIvn8t7zBBJgktUY5ptJMAqlJU9P1fIuPVSjdxEVAzJSN2/8AT3S231tYADZNS5cLg3zaR5nbnOojql6OLJcI4h3k1hPsZUfxw51nKjuqGzLlfXWlS4J7fpDJpe2Sh5mz2P/k1rYAWpjdL3HOuPmOMUCp9jM4+geoAnltT+aCEo6cBO4zjEeEaQAjPUnTtufgnsowXwrrPb9g2K84gi8LywIsKNsIgIO6bE8aLzgY5lhOEzLERgHtx0SqinVBckonaZGeZ/Zn1yqXfkzX5xxttt6WfWNdZ473gEClepsDch1qIAAAAASUVORK5CYII=", id: "blackout-".concat(be2), className: "blackout-icon", altText: pe2 }), Ee2 && L.jsx(H, { image: gn, id: "audio-channel-".concat(be2), className: "ear-icon", altText: fe2 }), He2 && L.jsx(H, { image: mn, id: "restart-".concat(be2), className: "restart-icon", altText: he2 }), Be2 && L.jsx(H, { image: _e2, id: xe2, className: "record-icon", altText: ye2 })] })] }), L.jsx(Mi, { programTiming: Re2, genreNames: Ae2, scheduleTimingLabel: We2, genresLabel: ue2 })] })] }, b2);
}, Fi = e.div.withConfig({ componentId: "sc-569116ea-0" })(["width:100%;position:absolute;", ";.ReactVirtualized__Collection{", ";}.ReactVirtualized__Collection__innerScrollContainer{overflow:unset !important;width:", "px!important;max-width:", "px!important;}"], ({ isLoading: e2 }) => e2 ? "" : "z-index:1", ({ isLoading: e2 }) => e2 ? "overflow:hidden!important" : "", ({ epgTotalCanvasWidth: e2 }) => e2, ({ epgTotalCanvasWidth: e2 }) => e2), ji = (e2) => {
  const t2 = { ...e2, category: J.CATEGORIES.EPG, event_action: $.ITEMS_SCROLLED, label_str: J.LABEL_STR.EPG };
  Q(t2);
}, Hi = (e2) => ({ type: ne.SET_SHOW_EPG_MARKER, response: e2 }), Bi = (e2, t2, n2, i2, o2, r2) => {
  const l2 = Number(t2) + Number(n2), s2 = S(l2), d2 = a(i2, { precision: { unit: v, value: s2 } }), u2 = a(i2, { precision: { unit: v, value: e2 ? s2 - 90 : s2 + 90 } }), h2 = u2.format(c), f2 = u2.format(), g2 = le.find((e3) => e3.slotOffset === o2), m2 = ae(r2 + "T" + (e2 ? g2.endTime : g2.startTime)).format(), C2 = e2 ? Math.floor(p(d2.format(), m2, v)) : p(m2, d2.format(), v);
  return { displayDate: h2, displayTimestamp: f2, screenHour: d2, timeDifference: C2 };
}, Gi = (e2) => {
  var t2;
  const { isLoggedIn: n2 } = se(ce.LOGIN) || {}, { data: i2 } = se(ce.CMS_CONFIGURATION) || {}, { directToPlay: o2 } = i2.modules.epg, { channelNumber: r2, fromChannelLogo: l2, isLive: a2, isAudioChannel: s2, isFiller: c2, isAdult: d2 } = e2 || {};
  if (a2 && o2 || l2) {
    if (!n2) return de(ue.setPlaybackChannelNumber(r2)), de(he.setPopupType(fe)), void de(he.togglePopup(true));
    e2.deeplink = null == (t2 = pe({ channelNumber: r2 })) ? void 0 : t2.url, e2.executeDeeplinkDirectly = true;
  } else e2.executeDeeplinkDirectly = s2 && c2;
  n2 || !d2 ? Wi(e2) : de(he.togglePopup(true));
}, Wi = (e2) => {
  const { programLocked: t2 } = e2 || {};
  if (null == t2 ? void 0 : t2.lock) {
    ge(t2, { successCall: () => Ui(e2) });
  } else Ui(e2);
}, Ui = (e2) => {
  const { deeplink: t2, channelNumber: n2, executeDeeplinkDirectly: i2, channelId: o2, channelType: r2 } = e2 || {};
  if (!t2) return;
  const l2 = { channelNumber: n2 };
  W(o2) && (l2[ve.CHANNEL_ID] = o2), r2 && (l2[ve.CHANNEL_TYPE] = r2);
  const a2 = i2 ? t2 : "/".concat(t2).concat(-1 === t2.indexOf("?") ? "?" : "&").concat(me(l2));
  e2.navigate(a2);
}, Vi = ({ isSubscribed: e2, isLoggedIn: t2, transactionConfig: n2 }) => {
  var i2;
  const o2 = null == (i2 = null == n2 ? void 0 : n2.channelSubscription) ? void 0 : i2.enable;
  if (t2 && !e2 && o2) return de(Cn.setPopupType(Se.POPUP_SUBSCRIBE_OPTIONS)), de(Cn.togglePopup(true)), true;
}, qi = (e2) => Ce(-90, v, { precision: e2 }), Ki = ({ precision: e2, centerScreenTimestamp: t2, dateList: n2, isLimitBoundaryDays: i2, epgConfig: o2 }) => {
  const r2 = t2 || qi(e2);
  return _e(xe({ dateList: n2, isLimitBoundaryDays: i2, precision: e2, epgConfig: o2 }), r2, v);
}, Yi = (e2) => ({ type: ye.SET_EPG_PRIME_TIME_POSITION, response: { position: e2 } }), Xi = Y + 1, Zi = Xi + 10, Qi = (e2, t2) => {
  var n2, i2;
  const o2 = document.elementFromPoint(e2, t2);
  ((null == (n2 = null == o2 ? void 0 : o2.classList) ? void 0 : n2.contains("program-cell")) || (null == o2 ? void 0 : o2.closest(".program-cell"))) && (null == (i2 = null == o2 ? void 0 : o2.closest(".program-cell")) || i2.focus());
}, Ji = (e2, t2) => {
  var n2;
  const { scrollLiveMarker: i2, processedMetadata: o2, isLoading: r2 = false, rightOffset: l2, leftOffset: a2, collectionHeight: s2, epgTotalCanvasWidth: d2, syncScroll: u2, onScroll: h2, eventsParams: f2, hashedChannelList: p2, hashedSubscriptionList: g2, channelListRef: m2, setSelectedChannelDetails: S2, initialOffsetTop: _2, dateList: x2 } = e2 || {}, y2 = Te(), b2 = Le(), w2 = C.useRef(null), T2 = ze((e3) => e3.epgSchedules), z2 = ze((e3) => e3.cmsConfiguration), R2 = ze((e3) => e3.cmsTranslation), I2 = ze((e3) => e3.login), A2 = ze((e3) => e3.securitySettings), k2 = ze((e3) => e3.parentalSettings), E2 = ze((e3) => e3.lockState), P2 = ze((e3) => e3.recordings), O2 = ze((e3) => e3.epg), N2 = ze((e3) => e3.initialConfiguration), F2 = ze((e3) => e3.epgDateSelector), { recordingsHashMap: H2, adultRecordingsHashMap: B2 } = P2 || {}, { recording: G2 } = z2.data.modules.menu, U2 = z2.data.modules.epg, V2 = z2.data.modules.transaction, { directToPlay: q2, recordingDots: K2, isLimitBoundaryDays: Y2 } = U2 || {}, { showRedDotsForPastRecordings: X2, showWhiteDotsForPastRecordings: Z2 } = K2 || {}, { enable: ne2 } = G2 || {}, { filterSelected: le2 } = O2 || {}, { isLoading: ae2, epgScroll: se2 } = T2 || {}, { leftDate: ce2, rightDate: de2 } = se2 || {}, { isLoggedIn: ue2, data: he2 } = I2 || {}, { is_recording_enabled: fe2 } = he2 || {}, { precision: ge2 } = N2 || {}, me2 = Re(null == (n2 = R2.data.epg) ? void 0 : n2.epgPage, "labelDataNotAvailable"), ve2 = !!g2, Se2 = C.useRef(null);
  let Ce2, _e2, ye2 = false;
  const Ye2 = C.useRef(null), Xe2 = C.useRef(null), Ze2 = C.useRef(null), Qe2 = C.useRef(null), [Je2, $e2] = C.useState(true), et2 = { precision: ge2 }, tt2 = R2.data.tvCore, { centerScreenTimestamp: nt2 } = F2 || {}, it2 = C.useRef(false), { epgProgramsListHint: ot2 } = M({ translationKey: ["epgProgramsListHint"], moduleKey: "accessibilityEpgPage", tvCoreTranslations: tt2 });
  C.useEffect(() => {
    const e3 = window.innerHeight;
    $e2(e3 > s2 + Ie);
  }, [s2]), C.useEffect(() => {
    if (r2 || !Ae) return;
    const e3 = Xe2.current.querySelector(be);
    var t3;
    return e3 && (Se2.current = e3, e3.scrollLeft = Ki({ centerScreenTimestamp: nt2, dateList: x2, isLimitBoundaryDays: Y2, precision: ge2, epgConfig: U2 }), _2 && (e3.scrollTop = _2), null == (t3 = e3) || t3.removeAttribute("tabindex"), null == t3 || t3.setAttribute("role", Oe.ROLE_REGION), null == t3 || t3.setAttribute("aria-label", ot2), it2.current = true, ke(e3, "mousemove", rt2), ke(e3, "mousedown", lt2), ke(e3, "mouseup", at2), ke(e3, "mouseleave", at2)), () => {
      e3 && Ae && (Ee(e3, "mousemove", rt2), Ee(e3, "mousedown", lt2), Ee(e3, "mouseup", at2), Ee(e3, "mouseleave", at2)), void 0 !== Ye2.current && null !== Ye2.current && b2(Pe.setScrollPosition(Ye2.current));
    };
  }, []), C.useImperativeHandle(t2, () => ({ domRef: Xe2.current, listRef: Ze2.current })), C.useLayoutEffect(() => {
    var e3;
    !r2 && Ze2.current && (null == o2 ? void 0 : o2.length) && (null == (e3 = Ze2.current) || e3.recomputeCellSizesAndPositions());
  }, [r2, o2]);
  const rt2 = (e3) => {
    if (e3.preventDefault(), !ye2) return;
    const t3 = e3.pageX - Se2.current.offsetLeft - Ce2;
    Se2.current.scrollLeft = _e2 - t3;
  }, lt2 = (e3) => {
    e3.preventDefault(), ye2 = true, Qe2.current = e3.clientX, Ce2 = e3.pageX - Se2.current.offsetLeft, _e2 = Se2.current.scrollLeft;
  }, at2 = (e3) => {
    e3.preventDefault(), ye2 = false;
  }, st2 = (e3) => {
    if (!it2.current || r2) return;
    const { clientWidth: t3, scrollLeft: n3, scrollTop: o3 } = e3;
    if (Ye2.current = o3, h2(e3), u2(e3), 0 === n3) return b2(Hi({ showEpgMarker: false, showPressToCenterButtonLeft: false })), void b2(Yi(Me.RIGHT));
    n3 >= d2 - De.WIDTH || (i2(n3), ae2 || (null !== w2.current && (w2.current > n3 ? dt2(n3) : w2.current < n3 && ct2(n3, t3)), null !== w2.current && w2.current !== n3 ? $e2(true) : 0 !== o3 && $e2(false), w2.current = n3));
  }, ct2 = (e3, t3) => {
    const n3 = xe({ dateList: x2, isLimitBoundaryDays: Y2, precision: ge2, epgConfig: U2 }), { displayDate: i3, displayTimestamp: o3, screenHour: r3, timeDifference: s3 } = Bi(true, e3, t3, n3, l2, de2);
    if (b2(Ne.setDisplayDate({ date: i3, timestamp: o3, precision: ge2 })), s3 < 180) {
      const { dateArray: e4, offsetArray: t4, updatedDateArr: n4, updatedOffsetArray: i4 } = Fe(l2, de2, je);
      b2(Pe.fetchEpgSchedulesForNHours(l2, de2, je, n4, i4)), b2(Pe.setRightAndLeftDate({ leftDate: ce2, rightDate: e4[e4.length - 1], precision: ge2 })), b2(Pe.setOffset(a2, t4[t4.length - 1])), ji({ ...f2, date_filter: He(r3.format(c)) });
    }
  }, dt2 = (e3) => {
    const t3 = xe({ dateList: x2, isLimitBoundaryDays: Y2, precision: ge2, epgConfig: U2 }), { displayDate: n3, displayTimestamp: i3, screenHour: o3, timeDifference: r3 } = Bi(false, e3, 0, t3, a2, ce2);
    if (b2(Ne.setDisplayDate({ date: n3, timestamp: i3, precision: ge2 })), r3 < 180) {
      const { dateArray: e4, offsetArray: t4, updatedDateArr: n4, updatedOffsetArray: i4 } = Fe(a2, ce2, je, true);
      b2(Pe.fetchEpgSchedulesForNHours(a2, ce2, je, n4, i4)), b2(Pe.setRightAndLeftDate({ leftDate: e4[e4.length - 1], rightDate: de2, precision: ge2 })), b2(Pe.setOffset(t4[t4.length - 1], l2)), ji({ ...f2, date_filter: He(o3.format(c)) });
    }
  }, ut2 = { cmsRecordingEnable: ne2, isLoggedIn: ue2, is_recording_enabled: fe2, redirectToDetailPage: (e3, t3) => {
    var n3, i3, r3;
    e3 && (Be(e3), null == (n3 = e3.nativeEvent) || n3.stopImmediatePropagation());
    const l3 = null == (i3 = null == e3 ? void 0 : e3.nativeEvent) ? void 0 : i3.clientX;
    if (l3 && l3 != Qe2.current) return;
    const { isLocked: a3, type: s3, index: c2, isAudioChannel: d3, isLive: u3, processedData: h3 } = t3, { program: f3, channel_number: m3, position: C2 } = o2[c2], { program_id: _3, show_type: x3, is_adult: b3, description: w3, start_time: T3, end_time: L2, series_id: z3 } = f3 || {}, { cta: R3, isFiller: I3 } = h3 || {};
    let A3 = R3;
    Ge(We.EPG);
    const k3 = ie(et2), E3 = ((e4, t4, n4 = {}) => {
      const i4 = ie(n4);
      return D(i4, e4) && oe(i4, t4) ? re.AIRING : D(i4, e4) && !oe(i4, t4) ? re.PAST : !D(i4, e4) && oe(i4, t4) ? re.FUTURE : void 0;
    })(T3, L2, et2), P3 = Ue(k3, T3, v), O3 = z3 ? Ve.SERIES : Ve.SINGLE;
    W(m3) && ((e4) => {
      const t4 = { ...e4, category: J.CATEGORIES.EPG, event_action: $.CONTENT_CLICKED, label_str: J.LABEL_STR.EPG, navigation_type: te.EPG, navigation_name: te.EPG }, n4 = { section: J.LABEL_STR.EPG, sectionOrder: 1, column: 1, row: 1, contentLink: t4.item_id, contentLinkType: J.CONTENT_LINK_TYPE.CONTENT_ID, eventParams: { channelId: t4.channel_number, epgMode: t4.schedule_airing_type, epgTime: t4.start_time } };
      ee(n4), Q(t4);
    })({ navigation_id: m3 + "", item_name: w3, item_id: _3, item_type: O3, show_type: x3, channel_number: m3.toString(), channel_position: C2, is_filter_applied: le2, schedule_airing_type: E3, schedule_airing_time_difference_min: P3, start_time: T3 }), I3 && (A3 = null, d3 && (A3 = u3 && (null == (r3 = pe({ channelNumber: m3 })) ? void 0 : r3.url)));
    const M2 = p2 && p2[m3];
    if (ve2 && u3 && q2) {
      const e4 = qe.includes(null == M2 ? void 0 : M2.type) || !!g2[m3];
      if (Vi({ isSubscribed: e4, isLoggedIn: ue2, transactionConfig: V2 })) {
        const e5 = Ke(m3);
        return void S2({ channelNumber: m3, channelTitle: e5 });
      }
    }
    const N3 = { deeplink: A3, channelNumber: m3, isLive: u3, isAudioChannel: d3, isFiller: I3, navigate: y2, programLocked: { lock: a3, type: s3 }, isAdult: b3, channelId: null == M2 ? void 0 : M2.channel_id, channelType: null == M2 ? void 0 : M2.type };
    Gi(N3);
  }, labelDataNotAvailable: me2, hashedChannelList: p2, securitySettings: A2, parentalSettings: k2, lockState: E2, recordingsHashMap: H2, adultRecordingsHashMap: B2, timeOptions: et2, showRedDotsForPastRecordings: X2, showWhiteDotsForPastRecordings: Z2, dateList: x2, tvCoreTranslations: tt2 }, ht2 = ({ index: e3 }) => o2[e3].cellPosition;
  return L.jsx(Fi, { ref: Xe2, isLoading: r2, epgTotalCanvasWidth: d2, onKeyDown: (e3) => {
    ((e4, t3, n3) => {
      var i3, o3, r3, l3, a3, s3, c2, d3, u3;
      const { keyCode: h3, charCode: f3, shiftKey: p3 } = e4 || {};
      if (null == e4 ? void 0 : e4.repeat) return e4.preventDefault(), e4.stopPropagation(), false;
      const g3 = null == (i3 = t3.current) ? void 0 : i3.querySelector(be);
      let m3 = null == (o3 = null == document ? void 0 : document.activeElement) ? void 0 : o3.getBoundingClientRect();
      if (h3 == we.ARROW_LEFT || f3 == we.ARROW_LEFT) {
        let t4 = Math.round(m3.left), n4 = m3.top;
        t4 <= Xi && (g3.scrollLeft = g3.scrollLeft - (Math.abs(t4) + Zi)), m3 = null == (r3 = null == document ? void 0 : document.activeElement) ? void 0 : r3.getBoundingClientRect(), t4 = Math.round(m3.left), n4 = m3.top, Qi(t4 - 10, n4), m3 = null == (l3 = null == document ? void 0 : document.activeElement) ? void 0 : l3.getBoundingClientRect(), m3.x < Xi && g3.scrollTo({ left: g3.scrollLeft - (Math.abs(m3.x) + Zi), behavior: "smooth" }), e4.preventDefault();
      } else if (h3 == we.ARROW_RIGHT || f3 == we.ARROW_RIGHT) {
        const t4 = Math.round(m3.right) + 10;
        Qi(t4, m3.top), m3 = null == (a3 = null == document ? void 0 : document.activeElement) ? void 0 : a3.getBoundingClientRect();
        const n4 = m3.x + m3.width + 20, i4 = window.innerWidth - m3.x, o4 = m3.width - i4;
        n4 > window.innerWidth && g3.scrollTo({ left: g3.scrollLeft + o4 + 50, behavior: "smooth" }), e4.preventDefault();
      } else if (h3 == we.ARROW_UP || f3 == we.ARROW_UP) {
        const t4 = Math.round(m3.left), n4 = Math.round(m3.right);
        let i4;
        i4 = t4 >= Xi ? t4 : n4 <= window.innerWidth - Xi ? n4 : t4 < Xi && t4 > 0 ? Xi : Math.floor((window.innerWidth - Xi) / 2), Qi(i4, m3.top - 10), g3.scrollTop > 0 && g3.scrollTo({ top: g3.scrollTop - Xi, behavior: "smooth" }), e4.preventDefault();
      } else if (h3 == we.ARROW_DOWN || f3 == we.ARROW_DOWN) {
        const t4 = Math.round(m3.left), n4 = Math.round(m3.right);
        let i4;
        i4 = t4 >= Xi ? t4 : n4 <= window.innerWidth - Xi ? n4 : t4 < Xi && t4 > 0 ? Xi : Math.floor((window.innerWidth - Xi) / 2), Qi(i4, m3.bottom + 10);
        const o4 = null == g3 ? void 0 : g3.clientHeight, r4 = Math.floor(o4 / Xi), l4 = Math.ceil(r4 / 2) * Xi;
        m3.top > l4 && g3.scrollTo({ top: g3.scrollTop + Xi, behavior: "smooth" }), e4.preventDefault();
      } else {
        if (0 == p3 && (h3 == we.TAB || f3 == we.TAB)) return null == (s3 = document.querySelector(".skip-button-wrapper a")) || s3.focus(), e4.preventDefault(), false;
        1 != p3 || h3 != we.TAB && f3 != we.TAB ? h3 == we.ENTER || e4.preventDefault() : null == (u3 = null == (d3 = null == (c2 = null == n3 ? void 0 : n3.current) ? void 0 : c2.domRef) ? void 0 : d3.querySelector('[tabindex="0"]')) || u3.focus();
      }
      e4.stopPropagation();
    })(e3, Xe2, m2);
  }, role: Oe.ROLE_APPLICATION, className: "epg-program-screen", children: L.jsx(qn, { children: ({ width: e3 }) => L.jsx(ci, { width: e3, className: "hide-x-scrollbar ".concat(Je2 ? "" : "show-firefox-scrollbar"), ref: Ze2, cellCount: o2.length, height: s2, cellRenderer: (e4) => {
    const t3 = Ze2.current._collectionView._scrollingContainer.children[0];
    return r2 ? (({ key: e5, style: t4 }) => {
      const n3 = { ...t4, border: "1px solid black", backgroundColor: j.nonLive };
      return L.jsx("div", { style: n3, children: L.jsx("p", { children: "..." }) }, e5);
    })(e4) : Ni(e4, o2[e4.index], ut2, t3);
  }, cellSizeAndPositionGetter: ht2, horizontalOverscanSize: 5, onScroll: st2 }) }) });
}, $i = C.forwardRef(Ji), eo = e.div.withConfig({ componentId: "sc-cde1f344-0" })(["display:flex;justify-content:center;align-items:center;height:calc(100vh - ", "px);"], (e2) => e2.bufferSpace || 0), to = e.div.withConfig({ componentId: "sc-cde1f344-1" })(["display:flex;justify-content:center;align-items:center;height:calc(100vh - ", "px);padding:0 15px;"], (e2) => e2.bufferSpace), no = e.div.withConfig({ componentId: "sc-cde1f344-2" })(["display:flex;justify-content:center;align-items:center;height:calc(100vh - ", "px);font-family:", ";font-size:", ";padding:0 15px;"], (e2) => e2.bufferSpace, w.regular, r.title), io = e.div.withConfig({ componentId: "sc-cde1f344-3" })(["position:relative;height:", "px;min-height:calc(100vh - ", "px);width:100%;.scroll-line{width:2px;background:", ";position:absolute;height:", "px;z-index:", ";display:", ";pointer-events:none;top:-", "px;&::selection{background:", ";}}"], (e2) => e2.height, (e2) => e2.bufferSpace, i.magenta, (e2) => e2.height + Ye, Xe, (e2) => e2.nowBarSet ? "block" : "none", Ye, i.transparent), oo = e.div.withConfig({ componentId: "sc-91d3d9bc-0" })(["position:absolute;left:0;z-index:", ";background-color:", ";min-width:", "px;"], n.TWO, i.black, Y), ro = e.button.withConfig({ componentId: "sc-37428be4-0" })(["display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;padding:0 6px;background:none;.title-wrapper{display:flex;align-items:center;height:100%;text-align:center;width:100%;justify-content:center;}.title{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:", ";font-family:", ";font-size:", ";font-weight:bold;line-height:", ";max-width:64px;width:64px;}.channel-fallback,.channel-logo{height:auto;max-height:26px;max-width:53px;width:100%;font-size:", ";word-break:break-all;&::selection{background:", ";}&.image-loading-error{max-height:53px;}}.top-icon{position:absolute;top:6px;right:6px;&::selection{background:", ";}}&::selection{background:", ";}.fade{opacity:0.5;}"], i.white, w.bold, r.TWELVE, T.paragraph, r.TWELVE, i.transparent, i.transparent, i.transparent), lo = e.p.withConfig({ componentId: "sc-37428be4-1" })(["font-size:", ";opacity:", ";color:", ";font-family:", ";line-height:", ";position:absolute;top:4px;left:6px;&::selection{background:", ";}"], r.subHeading, (e2) => e2.fade ? 0.5 : 0.6, i.white, w.regular, T.height16, i.transparent), ao = (e2, t2, n2) => {
  const { key: i2, style: o2 } = e2, { station_id: r2, channel_logo: l2, channel_number: a2, cta: s2, title: c2, position: d2, type: u2 } = t2, { deeplink: h2 } = s2 || {}, { securitySettings: f2, parentalSettings: p2, lockState: g2, filterSelected: m2, isLoggedIn: v2, assetType: S2, hashList: C2, setSelectedChannelDetails: _2, navigate: x2, isSubscriptionEnabled: y2, focusedChannel: b2, channelListLength: w2, accessbilityTranslations: T2, transactionConfig: R2 } = n2, I2 = !!C2, A2 = I2 && (qe.includes(u2) || !!C2[a2]), k2 = y2 && (!v2 || I2 && !A2), E2 = A2 && v2 && yn(t2), P2 = O(t2, f2, p2, g2, S2) || { type: "", lock: false }, M2 = () => {
    ((e3) => {
      const t3 = { ...e3, category: J.CATEGORIES.EPG, event_action: $.CHANNEL_LOGO_CLICKED, label_str: J.LABEL_STR.EPG }, n3 = { section: J.LABEL_STR.EPG, sectionOrder: 1, column: 1, row: 1, contentLink: t3.channel_number, contentLinkType: J.CONTENT_LINK_TYPE.CHANNEL_ID, eventParams: { channelId: t3.channel_number, epgMode: re.AIRING } };
      ee(n3), Q(t3);
    })({ channel_number: a2.toString() || null, channel_position: d2, is_filter_applied: m2 });
  };
  return L.jsxs(ro, { onClick: () => {
    if (M2(), Ge(We.EPG), I2) {
      if (Vi({ isSubscribed: A2, isLoggedIn: v2, transactionConfig: R2 })) return void _2({ channelNumber: a2, channelTitle: c2 });
    }
    Gi({ deeplink: h2, channelNumber: a2, programLocked: P2, navigate: x2, fromChannelLogo: true });
  }, style: o2, tabIndex: (null == b2 ? void 0 : b2.focusIndex) == i2 ? 0 : -1, "data-channelkey": i2, "aria-label": (() => {
    const { channelNumber: e3, channelName: t3, restrictedText: n3, unsubscribeText: o3, channelIndex: r3 } = T2 || {};
    return "".concat(e3, ": ").concat(a2, ", ").concat(t3, ": ").concat(c2, ",").concat(k2 ? " ".concat(o3) : "").concat(E2 ? " ".concat(n3) : "", " ").concat(Ze(r3, [i2 + 1, w2]));
  })(), className: "epg-channel-logo", children: [L.jsx(lo, { fade: E2, children: bn({ channelNumber: a2, channelPosition: d2 }) }), l2 && L.jsx(B, { className: "".concat(E2 ? "fade" : ""), children: L.jsx(H, { image: l2, fallBackImage: _n, className: "channel-logo", fallBackClassName: "channel-fallback", altText: c2, title: c2 }) }), !l2 && c2 && L.jsx(B, { className: "title-wrapper ".concat(E2 ? "fade" : ""), children: L.jsx(z, { className: "title", text: c2 }) }), !l2 && !c2 && L.jsx(B, { className: "".concat(E2 ? "fade" : ""), children: L.jsx(H, { fallBackImage: _n, fallBackClassName: "channel-fallback", altText: r2 }) }), k2 && L.jsx(H, { className: "top-icon", image: xn, height: "12px", width: "12px" }), E2 && L.jsx(H, { className: "top-icon", image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='12px'%20height='12px'%20viewBox='0%200%2012%2012'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e27D810AC-17F5-45D6-AE1F-30B37C5771BAsvg%3c/title%3e%3cg%20id='Linear-channel-content-blackout'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='TV-restriction---device-type---EPG'%20transform='translate(-92.000000,%20-667.000000)'%20fill='%23FDCA00'%3e%3cg%20id='Restricted-play'%20transform='translate(92.000000,%20667.000000)'%3e%3cpolygon%20id='Path'%20fill-rule='nonzero'%20points='4.57142857%203.42857143%208.28571429%206%204.57142857%208.57142857'%3e%3c/polygon%3e%3cpath%20d='M7.16708571,11.0098571%20C6.79211429,11.0968571%206.40142857,11.1428571%206,11.1428571%20C3.15968571,11.1428571%200.857142857,8.84031429%200.857142857,6%20C0.857142857,3.15968571%203.15968571,0.857142857%206,0.857142857%20C8.84031429,0.857142857%2011.1428571,3.15968571%2011.1428571,6%20C11.1428571,6.40142857%2011.0968571,6.79211429%2011.0098571,7.16708571%20C11.2863429,7.308%2011.5368571,7.4926%2011.7522571,7.7118%20C11.9134571,7.16937143%2012,6.5948%2012,6%20C12,2.68628571%209.31371429,0%206,0%20C2.68628571,0%200,2.68628571%200,6%20C0,9.31371429%202.68628571,12%206,12%20C6.5948,12%207.16937143,11.9134571%207.7118,11.7522571%20C7.4926,11.5368571%207.308,11.2863429%207.16708571,11.0098571%20Z'%20id='Path'%3e%3c/path%3e%3cpath%20d='M9.71428571,11.9642857%20C10.9569143,11.9642857%2011.9642857,10.9569143%2011.9642857,9.71428571%20C11.9642857,8.47165714%2010.9569143,7.46428571%209.71428571,7.46428571%20C8.47165714,7.46428571%207.46428571,8.47165714%207.46428571,9.71428571%20C7.46428571,10.9569143%208.47165714,11.9642857%209.71428571,11.9642857%20Z%20M10.0007143,9.70677143%20L10.8211714,10.5306857%20C10.8798286,10.5811143%2010.9052857,10.6602%2010.8870571,10.7354%20C10.8688286,10.8106286%2010.81,10.8692571%2010.7347714,10.8872286%20C10.6595143,10.9052%2010.5805714,10.8794571%2010.5303429,10.8205714%20L9.71091429,9.99925714%20L8.88737143,10.8205714%20C8.80554286,10.8878857%208.686,10.8820571%208.61108571,10.8070857%20C8.53617143,10.7321429%208.53034286,10.6125714%208.5976,10.5306857%20L9.41857143,9.70677143%20L8.59605714,8.88754286%20C8.544,8.83545714%208.52368571,8.75957143%208.54274286,8.68845714%20C8.5618,8.61734286%208.61731429,8.5618%208.6884,8.54274286%20C8.75948571,8.52368571%208.83534286,8.54402857%208.88737143,8.59608571%20L9.71091429,9.41688571%20L10.5298286,8.59608571%20C10.6102857,8.5156%2010.7407143,8.5156%2010.8211714,8.59608571%20C10.9016,8.67657143%2010.9016,8.80705714%2010.8211714,8.88754286%20L10.0007143,9.70677143%20Z'%20id='Shape'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", height: "12px", width: "12px" })] }, i2);
}, so = (e2, t2) => {
  const { filteredChannelList: n2, height: i2, onScroll: o2, hashedSubscriptionList: r2, setSelectedChannelDetails: l2, initialOffsetTop: a2 } = e2 || {}, s2 = ze((e3) => e3.cmsConfiguration), c2 = ze((e3) => e3.securitySettings), d2 = ze((e3) => e3.parentalSettings), u2 = ze((e3) => e3.lockState), h2 = ze((e3) => e3.login), f2 = ze((e3) => e3.epg), p2 = ze((e3) => e3.cmsTranslation), g2 = Te(), m2 = C.useRef(null), v2 = C.useRef(null), [S2, _2] = C.useState({ focusIndex: 0, showChannelFocus: false }), x2 = p2.data.tvCore, { filterSelected: y2 } = f2 || {}, { isLoggedIn: b2 } = h2 || {}, w2 = C.useRef(false), T2 = () => {
    const { epgChannelListHint: e3, channelIndex: t3 } = M({ translationKey: ["epgChannelListHint", "channelIndex"], moduleKey: "accessibilityEpgPage", tvCoreTranslations: x2 }), n3 = M({ translationKey: ["channelNumber", "channelName", "restrictedText", "unsubscribeText"], tvCoreTranslations: x2 });
    return n3.epgChannelListHint = e3, n3.channelIndex = t3, n3;
  }, z2 = { securitySettings: c2, parentalSettings: d2, lockState: u2, filterSelected: y2, isLoggedIn: b2, assetType: Je.CHANNEL, hashList: r2, setSelectedChannelDetails: l2, navigate: g2, isSubscriptionEnabled: s2.data.modules.transaction.channelSubscription.enable, focusedChannel: S2, channelListLength: n2.length, accessbilityTranslations: T2(), transactionConfig: s2.data.modules.transaction };
  C.useImperativeHandle(t2, () => ({ domRef: m2.current, listRef: v2.current, getLastFocusedChannel: S2 }));
  C.useEffect(() => {
    const e3 = m2.current.querySelector(be);
    var t3, n3;
    (t3 = e3) && (null == t3 || t3.removeAttribute("tabindex"), null == t3 || t3.setAttribute("role", Oe.ROLE_REGION), null == t3 || t3.setAttribute("aria-label", null == (n3 = T2()) ? void 0 : n3.epgChannelListHint)), e3 && a2 && (e3.scrollTop = a2), w2.current = true;
  }, []), C.useEffect(() => {
    const e3 = m2.current.querySelector("".concat(be, ' [data-channelkey="').concat(S2.focusIndex, '"]'));
    (null == S2 ? void 0 : S2.showChannelFocus) && e3 && e3.focus();
  }, [S2]);
  return L.jsx(oo, { ref: m2, onKeyDown: (e3) => {
    var t3, i3;
    const { keyCode: o3, repeat: r3, shiftKey: l3 } = e3 || {}, a3 = document.activeElement, s3 = null == a3 ? void 0 : a3.getBoundingClientRect(), c3 = null == (t3 = m2.current) ? void 0 : t3.querySelector(be);
    if (o3 !== we.ARROW_DOWN || r3) if (o3 !== we.ARROW_UP || r3) if (!r3 || o3 !== we.ARROW_DOWN && o3 !== we.ARROW_UP) {
      if (o3 === we.TAB) {
        let t4;
        if (_2((e4) => ({ ...e4, showChannelFocus: false })), s3 && s3.right <= Y) if (l3) {
          const e4 = document.querySelector("button.right-arrow");
          null == e4 || e4.focus();
        } else {
          const e4 = Y - s3.right + 10;
          t4 = document.elementFromPoint(Y + e4, s3.y + 10);
        }
        else t4 = document.elementFromPoint(s3.right, s3.y + 10);
        null == t4 || t4.focus({ focusVisible: true }), e3.preventDefault();
      }
    } else e3.preventDefault();
    else {
      _2((e4) => ({ focusIndex: Math.max((null == e4 ? void 0 : e4.focusIndex) - 1, 0), showChannelFocus: true }));
      const t4 = c3.scrollTop;
      c3.scrollTop = t4 - Qe, e3.preventDefault();
    }
    else {
      _2((e4) => ({ focusIndex: Math.min((null == e4 ? void 0 : e4.focusIndex) + 1, (null == n2 ? void 0 : n2.length) - 1), showChannelFocus: true }));
      const t4 = Math.floor(c3.clientHeight / Qe), o4 = Math.ceil(t4 / 2) * Qe, r4 = c3.scrollTop;
      (null == (i3 = null == a3 ? void 0 : a3.classList) ? void 0 : i3.contains("epg-channel-logo")) && (null == s3 ? void 0 : s3.top) > o4 && (c3.scrollTop = r4 + Qe), e3.preventDefault();
    }
  }, role: Oe.ROLE_APPLICATION, onFocus: (e3) => {
    const { relatedTarget: t3 } = e3;
    t3 && _2((e4) => ({ ...e4, showChannelFocus: true }));
  }, children: L.jsx(ci, { width: Y, ref: v2, className: "hide-scrollbar", onScroll: ({ scrollTop: e3 }) => {
    var t3;
    if (!w2.current) return;
    o2 && o2({ scrollTop: e3 });
    const n3 = Math.floor(e3 / Qe), i3 = null == (t3 = null == m2 ? void 0 : m2.current) ? void 0 : t3.querySelector(be);
    (null == i3 ? void 0 : i3.querySelector('[tabindex="0"]')) || _2((e4) => ({ ...e4, focusIndex: n3 < 0 ? 0 : n3 }));
  }, cellCount: n2.length, height: i2, cellSizeAndPositionGetter: ({ index: e3 }) => ({ x: 0, y: Qe * e3, width: Y, height: Qe }), cellRenderer: (e3) => ao(e3, n2[e3.index], z2) }) });
}, co = C.forwardRef(so), uo = (e2) => {
  var t2;
  const { filteredChannelList: n2, dateList: i2, scrollLiveMarker: o2, selectedDate: r2, height: l2, epgTotalCanvasWidth: a2, centerMarker: s2, initialiseDisplayDate: c2, initialiseSelectedDate: d2, showLiveMarker: u2, scrollDiffValue: h2, syncScroll: f2, eventsParams: p2, hashedSubscriptionList: g2, hashedChannelList: m2, channelListRef: v2, schedulesRef: S2, channelsList: _2 } = e2 || {}, x2 = Le(), y2 = ze((e3) => e3.epgSchedules), b2 = ze((e3) => e3.cmsTranslation), w2 = ze((e3) => e3.cmsConfiguration), T2 = Re(null == (t2 = b2.data.epg) ? void 0 : t2.epgPage, "scheduleErrorMessage"), z2 = ze((e3) => e3.login), R2 = ze((e3) => e3.initialConfiguration), { filteredMetadata: I2, collatedHash: A2, rightOffset: k2, leftOffset: E2, isLoading: P2, defaultHourOffset: O2, error: M2, toggleLoading: D2, scrollYOffset: N2, isSchedulesSSR: F2 } = y2 || {}, { isLoggedIn: j2 } = z2 || {}, [H2, G2] = C.useState(false), W2 = C.useRef(null), U2 = C.useRef(null), [V2, q2] = C.useState(0), K2 = !F2 && A2 && !M2 && (null == I2 ? void 0 : I2.length) > 0, [Y2, X2] = C.useState(null), Z2 = !(P2 || 0 !== (null == n2 ? void 0 : n2.length) && (null == _2 ? void 0 : _2.length)), Q2 = Z2 && ((e3, t3) => {
    var n3;
    const { core: i3, channelFilter: o3 } = (null == (n3 = null == t3 ? void 0 : t3.data) ? void 0 : n3.tvCore) || {};
    return (null == e3 ? void 0 : e3.length) ? Re(o3, "noChannelAfterFilterApplied") : Re(i3, "emptyResponse");
  })(_2, b2), J2 = C.useRef(N2), $2 = !A2 && !M2, ee2 = w2.data.modules.epg, { isLimitBoundaryDays: te2 } = ee2 || {}, { precision: ne2 } = R2 || {};
  C.useEffect(() => {
    D2 && r2 && (F2 || $e(r2, O2));
  }, [D2]), C.useEffect(() => {
    if (A2 && !F2) {
      const e3 = et({ collatedHash: A2, filteredChannelList: n2, dateList: i2, startDate: xe({ dateList: i2, isLimitBoundaryDays: te2, precision: ne2, epgConfig: ee2 }) });
      x2(Pe.setFilteredMetadata(e3));
    }
  }, [n2]), C.useEffect(() => {
    u2 ? h2 && W2.current && (W2.current.style.transform = "translateX(".concat(h2, "px)"), G2(true)) : G2(false);
  }, [h2, u2]), C.useEffect(() => () => {
    x2(Pe.clearSchedulesData());
  }, []), C.useEffect(() => {
    var e3;
    const t3 = (null == (e3 = U2.current) ? void 0 : e3.offsetTop) || 0;
    t3 !== V2 && q2(t3);
  });
  return L.jsxs(L.Fragment, { children: [L.jsxs(io, { height: l2, nowBarSet: H2, bufferSpace: V2, ref: U2, className: "epg-program-screen-wrapper", children: [!M2 && L.jsxs(L.Fragment, { children: [L.jsx(co, { filteredChannelList: n2, height: l2, onScroll: ({ scrollTop: e3 }) => {
    J2.current !== e3 && (J2.current = e3, S2.current && (S2.current.domRef.querySelector(be).scrollTop = e3));
  }, ref: v2, hashedSubscriptionList: g2, setSelectedChannelDetails: X2, initialOffsetTop: J2.current }), K2 && L.jsx($i, { scrollLiveMarker: o2, processedMetadata: I2, rightOffset: k2, leftOffset: E2, collectionHeight: l2, epgTotalCanvasWidth: a2, syncScroll: f2, onScroll: ({ scrollTop: e3 }) => {
    J2.current !== e3 && (J2.current = e3, v2.current && (v2.current.domRef.querySelector(be).scrollTop = e3));
  }, eventsParams: p2, hashedChannelList: m2, hashedSubscriptionList: g2, ref: S2, channelListRef: v2, filteredChannelList: n2, setSelectedChannelDetails: X2, initialOffsetTop: J2.current, dateList: i2 })] }), $2 && L.jsx(eo, { bufferSpace: V2, children: L.jsx(tt, {}) }), Z2 && L.jsx(no, { bufferSpace: V2, children: Q2 }), !P2 && M2 && L.jsx(to, { bufferSpace: V2, children: L.jsx(nt, { message: it(M2, T2), retryHandler: () => {
    s2(), c2(), d2();
  } }) }), u2 && h2 && L.jsx(B, { className: "scroll-line", ref: W2 })] }), Y2 && j2 && L.jsx(Tn, { channelNumber: null == Y2 ? void 0 : Y2.channelNumber, channelIdSelected: null == Y2 ? void 0 : Y2.channelNumber, setChannelId: X2, channelTitle: null == Y2 ? void 0 : Y2.channelTitle })] });
}, ho = e.div.withConfig({ componentId: "sc-128385d-0" })(["position:sticky;top:", "px;z-index:", ";background-color:rgb(0,0,0);height:", "px;width:100%;.live-now{position:absolute;z-index:", ";display:", ";top:4px;button{transition:none;width:", "px;height:", "px;display:flex;align-items:center;justify-content:center;padding:4px 8px;border-radius:4px;&::selection{background:", ";}}}.arrow{position:absolute;padding:4px 10px;cursor:pointer;z-index:", ";background:black;height:100%;}.left-arrow{left:0;}.right-arrow{right:0;}div[aria-label='grid']{overflow:hidden !important;outline:none;}"], (e2) => e2.notificationsHeaderHeight + t + o, n.THREE, ot, rt, (e2) => e2.nowBarSet ? "block" : "none", lt, at, i.transparent, n.SIX), fo = e.button.withConfig({ componentId: "sc-18c919c3-0" })(["&.theme-btn{position:absolute;z-index:", ";", " height:", "px;width:", "px;padding:4px 8px;border-radius:4px;top:4px;}"], (e2) => e2.overlapButton ? rt : st, (e2) => "".concat(e2.showButtonOnLeft ? "left" : "right", ":").concat(ct + dt, "px;"), at, lt), po = (e2) => {
  var t2;
  const { centerMarker: n2, showPressToCenterButton: i2, overlapButton: o2 } = e2 || {}, r2 = null == (t2 = ze((e3) => e3.cmsTranslation).data.epg) ? void 0 : t2.epgPage, l2 = Re(r2, "labelNow");
  return null !== i2 && L.jsx(fo, { className: "theme-btn", showButtonOnLeft: i2, onClick: n2, overlapButton: o2, "aria-labelledby": ut, children: l2 });
}, go = (e2, t2, n2, i2, o2) => {
  let r2 = 0, l2 = 0;
  const a2 = () => {
    e2 && r2 < i2 && (t2 === ht.LEFT ? e2.scrollLeft -= o2 : e2.scrollLeft += o2, r2 += o2, l2 = window.requestAnimationFrame(a2));
  };
  return l2 = window.requestAnimationFrame(a2), () => {
    l2 && window.cancelAnimationFrame(l2);
  };
}, mo = e.button.withConfig({ componentId: "sc-766a7866-0" })(["&.theme-btn{position:absolute;z-index:", ";", " height:", "px;width:", "px;padding:4px 8px;border-radius:4px;top:4px;&::after{content:'';position:absolute;top:0;", " height:0;width:0;border-top:", "px solid transparent;border-bottom:", "px solid transparent;", " ", "}@media (prefers-contrast:more){&::after{", "}}@media (forced-colors:active){&::after{", "}}}"], (e2) => e2.position !== Me.CENTER && e2.overlapButton ? rt : st, (e2) => e2.position !== Me.CENTER ? "".concat(e2.position === Me.LEFT ? "left" : "right", ":").concat(ct + dt, "px;") : "", pt, gt, (e2) => "".concat(e2.position === Me.LEFT ? "left" : "right", ": -").concat(dt, "px;"), dt, dt, (e2) => "".concat(e2.position === Me.LEFT ? "border-right" : "border-left", ": ").concat(dt + 2, "px solid ").concat(i.magenta, ";"), (e2) => e2.position === Me.CENTER && "display: none;", (e2) => "".concat(e2.position === Me.LEFT ? "border-right" : "border-left", ": ").concat(dt + 2, "px solid ").concat(i.primaryBackgroundColor, ";"), (e2) => "".concat(e2.position === Me.LEFT ? "border-right" : "border-left", ": ").concat(dt + 2, "px solid ").concat(i.primaryBackgroundColor, ";")), vo = (e2, t2) => {
  const { enable: n2, hour: i2, minute: o2 } = t2 || {};
  return n2 && a(e2).hour(i2).minute(o2).second(0).utc().format();
}, So = (e2) => {
  const { onPrimeTimeClick: t2, position: n2, overlapButton: i2, primeButtonScrollDiff: o2, title: r2 } = e2 || {}, l2 = C.useRef(null), a2 = ze((e3) => e3.cmsConfiguration), { primeTime: s2 } = a2.data.modules.epg || {}, c2 = ze((e3) => e3.epgDateSelector), { displayDate: d2 } = c2 || {}, [h2] = C.useState(((e3, t3) => u(vo(e3, t3), { format: mt }))(d2, s2));
  return C.useEffect(() => {
    l2.current && n2 === Me.CENTER && (l2.current.style.transform = "translateX(".concat(o2 - vt, "px)"));
  }, [o2]), L.jsxs(L.Fragment, { children: [L.jsxs(z, { className: "sr-only", id: "prime-time-button-label", children: [r2, " ", h2] }), L.jsx(mo, { ref: l2, className: "theme-btn", position: n2, onClick: t2, overlapButton: i2, "aria-labelledby": "prime-time-button-label", children: h2 })] });
}, Co = (e2, t2) => {
  var n2;
  const { dateList: o2, centerMarker: l2, showLiveMarker: a2, scrollDiffValue: d2, scrollLeft: u2, eventsParams: h2, schedulesRef: f2, notificationsHeaderHeight: g2, filteredChannelList: m2, onPrimeTimeClick: S2, showPrimeTime: _2, primeButtonScrollDiff: x2 } = e2 || {}, y2 = ze((e3) => e3.epgLiveMarker), b2 = ze((e3) => e3.cmsTranslation), R2 = ze((e3) => e3.cmsConfiguration), I2 = ze((e3) => e3.initialConfiguration), A2 = ze((e3) => e3.epgPrimeTime), { showPressToCenterButtonLeft: k2 } = y2 || {}, { precision: E2 } = I2 || {}, P2 = null == (n2 = b2.data.epg) ? void 0 : n2.epgPage, O2 = b2.data.tvCore, N2 = Re(P2, "labelNow"), F2 = R2.data.modules.epg, { timelineStepMinutes: j2 = 60, isLimitBoundaryDays: G2, backwardDays: W2 = _t } = F2 || {}, U2 = De.WIDTH / Lt * (j2 / zt), V2 = C.useRef(null), [q2, K2] = C.useState(false), Y2 = C.useRef(null), X2 = C.useRef(null), Z2 = C.useRef(null), ee2 = !_2 || (x2 < d2 ? k2 && A2.position === Me.LEFT : !k2 && A2.position === Me.RIGHT);
  C.useEffect(() => {
    a2 ? d2 && V2.current && (V2.current.style.transform = "translateX(".concat(d2 - xt, "px)"), K2(true)) : K2(false);
  }, [d2, a2]), C.useEffect(() => () => {
    Y2.current && Y2.current();
  }, []), C.useImperativeHandle(t2, () => ({ domRef: X2.current, listRef: Z2.current })), C.useEffect(() => {
    var e3;
    null == (e3 = Z2.current) || e3.recomputeGridSize();
  }, [o2]);
  const te2 = ({ columnIndex: e3, key: t3, style: n3 }) => {
    const l3 = { ...n3, opacity: 0.6, color: i.white, fontFamily: w.regular, fontSize: r.heading, letterSpacing: 0, lineHeight: T.height28 };
    let a3 = Tt[e3 % Tt.length];
    if (G2 && e3 < Tt.length) {
      const t4 = xe({ dateList: o2, isLimitBoundaryDays: G2, precision: E2, epgConfig: F2 }), n4 = Ce(-W2, s, { precision: E2, format: c }) + "T" + Tt[e3] + ":00";
      D(t4, n4) && (a3 = "");
    }
    return L.jsx("div", { style: l3, children: a3 }, t3);
  }, ne2 = () => {
    ((e3) => {
      const t3 = { ...e3, category: J.CATEGORIES.EPG, event_action: $.NOW_CLICKED, label_str: J.LABEL_STR.EPG };
      Q(t3);
    })({ ...h2, date_filter: J.KEYWORDS.TODAY }), l2();
  }, ie2 = ({ index: e3 }) => {
    if (G2 && e3 < Tt.length) {
      const t3 = xe({ dateList: o2, isLimitBoundaryDays: G2, precision: E2, epgConfig: F2 }), n3 = Ce(-W2, s, { precision: E2, format: c }) + "T" + Tt[e3] + ":00";
      if (D(t3, n3)) return 0;
      {
        const e4 = p(t3, n3, v);
        return e4 > 30 ? De.WIDTH / 6 : (e4 + 30) * (De.WIDTH / 3 / 60);
      }
    }
    return De.WIDTH / 6;
  }, { jumpTo: oe2, previousPrograms: re2, nextPrograms: le2 } = ((e3, t3) => {
    const { jumpTo: n3, previousPrograms: i2, nextPrograms: o3 } = M({ translationKey: ["jumpTo", "previousPrograms", "nextPrograms"], moduleKey: "accessibilityEpgPage", tvCoreTranslations: e3 }), { minutes: r2 } = M({ translationKey: ["minutes"], moduleKey: "accessibilityCore", tvCoreTranslations: e3 }), l3 = St(r2, Ct.MINUTE, t3);
    return { jumpTo: n3, previousPrograms: "".concat(i2, "(").concat(l3, ")"), nextPrograms: "".concat(o3, "(").concat(l3, ")") };
  })(O2, j2), ae2 = !!((null == m2 ? void 0 : m2.length) > 0), se2 = () => L.jsx(So, { onPrimeTimeClick: S2, overlapButton: !ee2, position: A2.position, primeButtonScrollDiff: x2, title: oe2 });
  return L.jsxs(ho, { nowBarSet: q2, ref: X2, notificationsHeaderHeight: g2, className: "epg-timeline", children: [L.jsx(yt, { className: "arrow left-arrow", buttonHandler: () => {
    var e3;
    const t3 = null == (e3 = f2.current) ? void 0 : e3.domRef.querySelector(be);
    Y2.current = t3 && go(t3, ht.LEFT, 0, U2, 30);
  }, ariaLabel: re2, children: L.jsx(H, { image: bt, height: "20px", width: "20px" }) }), L.jsxs(z, { id: ut, className: "sr-only", children: [oe2, " ", N2] }), ae2 && _2 && A2.position === Me.LEFT && se2(), ae2 && L.jsx(po, { centerMarker: ne2, showPressToCenterButton: k2, overlapButton: ee2 }), a2 && d2 && L.jsx(B, { className: "live-now", ref: V2, clickHandler: ne2, children: L.jsx(yt, { text: N2, className: "theme-btn", ariaLabelledby: ut }) }), ae2 && _2 && A2.position === Me.CENTER && se2(), ae2 && _2 && A2.position === Me.RIGHT && se2(), L.jsx(yt, { className: "arrow right-arrow", buttonHandler: () => {
    var e3;
    const t3 = null == (e3 = f2.current) ? void 0 : e3.domRef.querySelector(be);
    Y2.current = t3 && go(t3, ht.RIGHT, 0, U2, 30);
  }, ariaLabel: le2, children: L.jsx(H, { image: wt, height: "20px", width: "20px" }) }), L.jsx(qn, { children: ({ width: e3 }) => L.jsx(zi, { cellRenderer: te2, columnCount: o2.length * Tt.length, columnWidth: ie2, height: 36, rowCount: 1, rowHeight: 36, width: e3, className: "hide-scrollbar", scrollLeft: u2, ref: Z2 }) })] });
}, _o = C.forwardRef(Co), xo = (e2) => ({ type: Rt.SET_EPG_POPUP_TYPE, popupType: e2 }), yo = e.button.withConfig({ componentId: "sc-49b258cb-0" })(["display:flex;align-items:center;justify-content:space-between;background-color:#000;border:2px solid rgba(255,255,255,0.25);border-radius:3px;padding:16px;width:220px;&:hover{background:", ";}"], i.dropdownHover), bo = e.div.withConfig({ componentId: "sc-49b258cb-1" })(["margin-right:12px;.channel-filter{max-height:", "px;overflow:auto;width:220px;z-index:6;padding-top:8px;padding-bottom:8px;li{display:flex;justify-content:space-between;align-items:center;padding:8px;font-size:", ";line-height:", ";font-family:", ";cursor:pointer;transition:background 300ms ease-out;&:hover{background:", ";}}}"], It * At, r.subHeading, T.paragraph, w.medium, i.dropdownHover), wo = (e2) => {
  const t2 = C.useRef(null), n2 = ze((e3) => e3.epgDateSelector), i2 = ze((e3) => e3.cmsConfiguration), o2 = ze((e3) => e3.cmsTranslation), r2 = ze((e3) => e3.initialConfiguration), [l2, a2] = C.useState(false), d2 = Le(), { formattedDisplayDate: h2, dateList: f2, displayDate: p2, displayTimestamp: g2 } = n2, m2 = C.useRef(p2), v2 = C.useRef(g2), S2 = C.useRef(null), { eventsParams: _2, timelineRef: x2, currentLeftOffsetRef: y2 } = e2, b2 = i2.data.modules.epg, { isLimitBoundaryDays: w2 } = b2 || {}, T2 = o2.data.tvCore, { precision: R2 } = r2 || {};
  C.useEffect(() => {
    var e3;
    return ((e4) => {
      null == e4 || e4.removeAttribute("role"), null == e4 || e4.removeAttribute("tabindex");
    })(null == (e3 = x2.current) ? void 0 : e3.domRef.querySelector(kt)), () => {
      const e4 = xe({ dateList: f2, isLimitBoundaryDays: w2, precision: R2, epgConfig: b2 }), { utcTimestamp: t3, offset: { slotOffset: n3 }, leftScreenTimestamp: i3, formattedUTCDate: o3 } = kn(y2.current, e4, m2.current);
      let r3 = o3, l3 = o3;
      0 === n3 && (r3 = u(t3.format(c), { precision: { unit: s, value: -1 }, format: c })), 21 === n3 && (l3 = u(t3.format(c), { precision: { unit: s, value: 1 }, format: c })), d2(Pe.setRightAndLeftDate({ leftDate: r3, rightDate: l3, precision: R2 })), d2(Pe.setToggleLoadingState(true)), d2(Ne.setSelectedDate(t3.format(c), t3.format())), d2(Ne.setDisplayDate({ date: m2.current, timestamp: v2.current, precision: R2 })), d2(Ne.setCenterScreenTimestamp(i3)), d2(Pe.setDefaultOffset(n3));
    };
  }, []), C.useEffect(() => {
    m2.current = p2, v2.current = g2;
  }, [p2, g2]), C.useEffect(() => {
    const e3 = f2.length;
    if (l2 && e3 > At) {
      const e4 = f2.findIndex((e5) => e5.date === p2);
      t2.current.querySelector(Et).scrollTo(0, It * (e4 - (Pt - 1)));
    }
  }, [l2]);
  const I2 = () => {
    a2(!l2);
  }, A2 = ((e3) => {
    const t3 = (f2 || []).find((t4) => t4.title === e3);
    return (null == t3 ? void 0 : t3.id) || "";
  })(h2), { handleKeyDown: k2, focusedIndex: E2, selectedIdIndex: P2 } = Ot({ data: f2, toggleDropDown: I2, onEscHandler: () => {
    var e3;
    null == (e3 = S2.current) || e3.focus();
  }, onEnterHandler: () => {
    var e3;
    null == (e3 = S2.current) || e3.focus();
  }, selectedId: A2 }), O2 = { data: f2, onItemClick: (e3) => {
    const { id: t3, date: n3 } = e3;
    if (p2 === n3) return;
    const i3 = jt({ precision: R2, epgConfig: b2 }), { utcTimestamp: o3, offset: { slotOffset: r3 }, leftScreenTimestamp: h3, formattedUTCDate: g3 } = kn(y2.current, i3, n3);
    let m3 = g3;
    0 !== r3 && 21 !== r3 || (m3 = u(o3.format(c), { precision: { unit: s, value: -1 }, format: c }));
    const v3 = g3;
    Ht({ ..._2, date_filter: He(n3) }), w2 && d2(Ne.setStartDate(i3, f2)), d2(Pe.clearSchedulesData()), d2(Pe.setRightAndLeftDate({ leftDate: m3, rightDate: v3, precision: R2 })), d2(Pe.setToggleLoadingState(true)), d2(Ne.setSelectedDate(o3.format(c), o3.format())), d2(Ne.setDisplayDate({ date: n3, timestamp: t3, precision: R2 })), d2(Ne.setCenterScreenTimestamp(h3)), d2(Pe.setDefaultOffset(r3)), a2(!l2);
  }, dropDownClassName: "channel-filter hide-scrollbar", isVisible: l2, selectedId: A2, selectImg: wn, ref: t2, onClose: () => {
    a2(false);
  }, focusedIndex: E2, role: Oe.ROLE_MENU, listRole: Oe.ROLE_MENUITEM_CHECKBOX, selectedIdIndex: P2 }, { epgDaySelector: D2 } = M({ translationKey: ["epgDaySelector"], moduleKey: "accessibilityEpgPage", tvCoreTranslations: T2 });
  return L.jsxs(bo, { onClick: I2, ref: t2, onKeyDown: k2, className: "epg-date-selector", children: [L.jsx(z, { text: "".concat(h2, " ").concat(D2), className: "sr-only", id: Mt }), L.jsxs(yo, { ref: S2, "aria-expanded": !!l2, "aria-labelledby": Mt, "aria-haspopup": "listbox", children: [L.jsx(z, { text: h2 }), L.jsx(H, { image: l2 ? Dt : Nt })] }), L.jsx(Ft, { ...O2 })] });
}, To = e.div.withConfig({ componentId: "sc-6fcb1986-0" })(["max-height:300px;overflow:auto;"]), Lo = e.ul.withConfig({ componentId: "sc-6fcb1986-1" })([""]), zo = e.li.withConfig({ componentId: "sc-6fcb1986-2" })(["color:", ";border-bottom:1px solid rgba(255,255,255,0.2);font-size:", ";margin:0 15px 0 15px;&:last-child{border-bottom:none;}.filter-count{color:#53baf2;padding-left:5px;}.selected-checkbox{.checkmark{height:22px;width:22px;&:after{top:4px;width:4px;height:10px;}}input:checked + label .checkmark{border:none;background-color:", ";}input:focus-visible + label{outline:1px solid ", ";}}.filtersCustomRadioBtn{padding:20px 10px;}"], i.fadedBlack, r.EIGHTEEN, i.magenta, i.accessibleFocusColor), Ro = e.button.withConfig({ componentId: "sc-6fcb1986-3" })(["width:100%;display:flex;justify-content:space-between;padding:20px 10px 20px 10px;cursor:pointer;color:inherit;background:none;&:focus-visible{outline:none;}"]), Io = e.div.withConfig({ componentId: "sc-6fcb1986-4" })(["width:100%;display:flex;justify-content:space-between;padding:20px 10px 20px 10px;cursor:pointer;color:inherit;background:none;"]), Ao = (e2) => {
  var t2;
  const { channelsList: n2, onClickChannelFilters: i2, closeModal: o2, filters: r2, clearAllFilters: l2 } = e2, a2 = ze((e3) => e3.cmsTranslation), s2 = ze((e3) => e3.cmsConfiguration), c2 = ze((e3) => e3.epg), { filterSelected: d2 } = c2 || {}, u2 = null == (t2 = a2.data.tvCore) ? void 0 : t2.channelFilter, h2 = C.useRef(null), { showCategoryFilter: f2 = true, showTypeFilter: p2 = true, showListFilter: g2 = true } = s2.data.modules.epg.epgFilter || {}, m2 = { mainFilterClearAll: Re(u2, "mainFilterClearAll"), mainTitle: Re(u2, "mainTitle"), filterChannelCategories: Re(u2, "filterChannelCategories"), filterChannelList: Re(u2, "filterChannelList"), filterChannelType: Re(u2, "filterChannelType"), channelListFilterAll: Re(u2, "channelListFilterAll"), channelListFilterFavourites: Re(u2, "channelListFilterFavourites"), channelListFilterSubscribed: Re(u2, "channelListFilterSubscribed"), channelTypeFilterAll: Re(u2, "channelTypeFilterAll"), channelTypeFilterRadio: Re(u2, "channelTypeFilterRadio"), channelTypeFilterTv: Re(u2, "channelTypeFilterTv") }, { mainFilterClearAll: v2, mainTitle: S2, filterChannelCategories: _2, filterChannelList: x2, filterChannelType: y2, channelListFilterAll: b2, channelListFilterFavourites: w2, channelListFilterSubscribed: T2, channelTypeFilterRadio: z2, channelTypeFilterTv: R2, channelTypeFilterAll: I2 } = m2;
  C.useEffect(() => {
    var e3, t3;
    h2.current && (null == (t3 = null == (e3 = h2.current.children[0]) ? void 0 : e3.querySelector("button")) || t3.focus());
  }, []);
  const A2 = (n2 || []).some((e3) => true === e3.is_audio), k2 = !!(n2 && Gt(n2).length > 0), E2 = [...g2 ? [{ label: x2, value: Ut.CHANNEL_LIST }] : [], ...f2 && k2 ? [{ label: _2, value: Ut.CHANNEL_CATEGORIES }] : [], ...p2 && A2 ? [{ label: y2, value: Ut.CHANNEL_TYPE }] : []], P2 = (e3) => {
    var t3;
    return e3.value === Ut.CHANNEL_CATEGORIES ? null == (t3 = r2.channelCategories) ? void 0 : t3.length : ((e4) => {
      switch (e4) {
        case qt.ALL:
          return b2;
        case qt.FAVOURITES:
          return w2;
        case qt.SUBSCRIBED:
          return T2;
        case qt.TV:
          return R2;
        case qt.RADIO:
          return z2;
        default:
          return I2;
      }
    })(r2[e3.value]);
  };
  return L.jsxs(L.Fragment, { children: [L.jsx(Wt, { close: o2, title: S2, className: "popup-header-epg-filters" }), L.jsx(Lo, { ref: h2, children: E2.map((e3) => {
    const t3 = P2(e3);
    return L.jsx(zo, { className: "pointer", onClick: () => i2(e3.value), children: L.jsxs(Ro, { children: [L.jsxs(Vt, { children: [e3.label, d2 && L.jsxs(Vt, { className: "filter-count", children: ["(", t3, ")"] })] }), L.jsx(H, { image: wt })] }) }, e3.value);
  }) }), L.jsx(yt, { buttonHandler: l2, text: v2, disabled: !d2, className: "theme-btn clearAll" })] });
}, ko = (e2) => {
  var t2;
  const { closeModal: n2, onChangeFilter: i2, popupType: o2, filters: r2, backBtnHandler: l2 } = e2, a2 = ze((e3) => e3.cmsConfiguration), s2 = null == (t2 = ze((e3) => e3.cmsTranslation).data.tvCore) ? void 0 : t2.channelFilter, { isFavouriteEnabled: c2 } = a2.data.modules.epg || {}, d2 = { filterChannelList: Re(s2, "filterChannelList"), channelListFilterAll: Re(s2, "channelListFilterAll"), channelListFilterFavourites: Re(s2, "channelListFilterFavourites"), channelListFilterSubscribed: Re(s2, "channelListFilterSubscribed") }, { filterChannelList: u2, channelListFilterAll: h2, channelListFilterFavourites: f2, channelListFilterSubscribed: p2 } = d2, g2 = [{ label: h2, value: qt.ALL }, { label: p2, value: qt.SUBSCRIBED }, ...c2 ? [{ label: f2, value: qt.FAVOURITES }] : []], m2 = (e3) => {
    setTimeout(() => {
      i2(e3, o2);
    }, 0);
  };
  return L.jsxs(L.Fragment, { children: [L.jsx(Wt, { showBack: true, close: n2, onBackClick: l2, title: u2, className: "popup-header-epg-filters" }), L.jsx(Lo, { children: g2.map((e3) => {
    const { value: t3, label: n3 } = e3 || {}, i3 = (null == r2 ? void 0 : r2.channelList) === t3;
    return L.jsx(zo, { children: L.jsx(Kt, { value: t3, onRadioButtonClick: m2, defaultChecked: i3, className: "filtersCustomRadioBtn", text: n3, id: n3 }) }, t3);
  }) })] });
}, Eo = (e2) => {
  var t2;
  const { closeModal: n2, onChangeFilter: i2, popupType: o2, filters: r2, backBtnHandler: l2 } = e2, a2 = null == (t2 = ze((e3) => e3.cmsTranslation).data.tvCore) ? void 0 : t2.channelFilter, s2 = { filterChannelType: Re(a2, "filterChannelType"), channelTypeFilterAll: Re(a2, "channelTypeFilterAll"), channelTypeFilterRadio: Re(a2, "channelTypeFilterRadio"), channelTypeFilterTv: Re(a2, "channelTypeFilterTv") }, { filterChannelType: c2, channelTypeFilterAll: d2, channelTypeFilterRadio: u2, channelTypeFilterTv: h2 } = s2, f2 = [{ label: d2, value: qt.ALL }, { label: h2, value: qt.TV }, { label: u2, value: qt.RADIO }], p2 = (e3) => {
    setTimeout(() => {
      i2(e3, o2);
    }, 0);
  };
  return L.jsxs(L.Fragment, { children: [L.jsx(Wt, { showBack: true, close: n2, onBackClick: l2, title: c2, className: "popup-header-epg-filters" }), L.jsx(Lo, { children: f2.map((e3) => {
    const { value: t3, label: n3 } = e3 || {}, i3 = (null == r2 ? void 0 : r2.channelType) === t3;
    return L.jsx(zo, { children: L.jsx(Kt, { value: t3, onRadioButtonClick: p2, defaultChecked: i3, className: "filtersCustomRadioBtn", text: n3, id: n3 }) }, t3);
  }) })] });
}, Po = (e2) => {
  const { category: t2, className: n2, onCategoryChange: i2, filters: o2 } = e2, { label: r2, value: l2 } = t2 || {}, { channelCategories: a2 } = o2 || {};
  return L.jsx(Io, { children: L.jsx(Yt, { value: l2, onCheckboxClick: () => {
    i2 && i2(t2);
  }, checked: (a2 || []).includes(l2), className: n2, text: r2, handleOnFocus: (e3) => {
    var t3, n3;
    null == (n3 = null == (t3 = null == e3 ? void 0 : e3.target) ? void 0 : t3.parentElement) || n3.scrollIntoView({ behavior: "smooth", block: "center" });
  }, id: "category" + l2 }) });
}, Oo = (e2) => {
  var t2, n2;
  const { channelsList: i2, closeModal: o2, onChangeFilter: r2, popupType: l2, filters: a2, updateEPGFilters: s2, backBtnHandler: c2 } = e2 || {}, d2 = null == (t2 = ze((e3) => e3.cmsTranslation).data.tvCore) ? void 0 : t2.channelFilter, u2 = { filterChannelCategories: Re(d2, "filterChannelCategories"), channelCategoryFilterClearAll: Re(d2, "channelCategoryFilterClearAll") }, { filterChannelCategories: h2, channelCategoryFilterClearAll: f2 } = u2, [p2, g2] = C.useState([]);
  C.useEffect(() => {
    i2 && g2(Gt(i2));
  }, [i2]);
  const m2 = (e3) => {
    r2(e3.value, l2);
  };
  return L.jsxs(L.Fragment, { children: [L.jsx(Wt, { showBack: true, close: o2, onBackClick: c2, title: h2, className: "category-filter-modal popup-header-epg-filters" }), L.jsx(To, { children: L.jsx(Lo, { children: p2.map((e3) => L.jsx(zo, { children: L.jsx(Po, { category: e3, filters: a2, onCategoryChange: m2, className: "selected-checkbox" }) }, e3.value)) }) }), L.jsx(yt, { buttonHandler: () => {
    const e3 = { ...a2 };
    e3.channelCategories.length = 0, s2(e3);
  }, text: f2, disabled: !(null == (n2 = null == a2 ? void 0 : a2.channelCategories) ? void 0 : n2.length), className: "theme-btn clearAll", tabIndex: 0 })] });
}, Mo = e.section.withConfig({ componentId: "sc-ca3d10b0-0" })(["font-size:", ";"], r.subHeading), Do = (e2) => {
  const { text: t2 = "", className: n2, children: i2, id: o2, testId: r2 = "", ariaLabel: l2, ariaHidden: a2, tabIndex: s2, role: c2, ariaLabelledBy: d2 } = e2;
  return L.jsxs(Mo, { className: n2, id: o2, "data-testid": r2, "aria-label": l2, "aria-hidden": a2, tabIndex: s2, role: c2, "aria-labelledby": d2, children: [t2, i2] });
}, No = (e2) => {
  var t2, n2;
  const i2 = Le(), { channelsList: o2, closeModal: r2, showModal: l2 } = e2, a2 = ze((e3) => e3.cmsConfiguration), s2 = ze((e3) => e3.epgModals), c2 = ze((e3) => e3.epg), d2 = ze((e3) => e3.login), u2 = null == (n2 = null == (t2 = a2.data) ? void 0 : t2.modules) ? void 0 : n2.epg, { persistEpgFilter: h2 = true } = a2.data.modules.epg || {}, { filters: f2 } = c2 || {}, { popupType: p2 } = s2 || {}, { isLoggedIn: g2 } = d2 || {}, m2 = (e3, t3) => {
    const n3 = { ...f2 };
    switch (t3) {
      case Ut.CHANNEL_LIST:
        n3.channelList = e3;
        break;
      case Ut.CHANNEL_CATEGORIES:
        const t4 = n3.channelCategories.indexOf(e3);
        t4 >= 0 ? n3.channelCategories.splice(t4, 1) : n3.channelCategories.push(e3);
        break;
      case Ut.CHANNEL_TYPE:
        n3.channelType = e3;
    }
    v2(n3);
  }, v2 = (e3) => {
    i2(ue.setEPGFilters(e3)), h2 && Qt(Jt.EPG_FILTERS, e3);
  }, S2 = () => {
    i2(xo(Ut.CHANNEL_FILTERS));
  };
  return L.jsx(Xt, { close: r2, isOpen: l2, contentClass: "epg-modals", children: L.jsxs(Do, { role: Oe.ROLE_REGION, ariaLabelledBy: Zt, children: [p2 === Ut.CHANNEL_FILTERS && L.jsx(Ao, { channelsList: o2, onClickChannelFilters: (e3) => {
    switch (e3) {
      case Ut.CHANNEL_LIST:
        i2(xo(Ut.CHANNEL_LIST));
        break;
      case Ut.CHANNEL_CATEGORIES:
        i2(xo(Ut.CHANNEL_CATEGORIES));
        break;
      case Ut.CHANNEL_TYPE:
        i2(xo(Ut.CHANNEL_TYPE));
        break;
      default:
        S2();
    }
  }, closeModal: r2, filters: f2, clearAllFilters: () => {
    i2(ue.resetEPGFilters(u2, g2));
  } }), p2 === Ut.CHANNEL_LIST && L.jsx(ko, { closeModal: r2, onChangeFilter: m2, popupType: p2, filters: f2, backBtnHandler: S2 }), p2 === Ut.CHANNEL_TYPE && L.jsx(Eo, { closeModal: r2, onChangeFilter: m2, popupType: p2, filters: f2, backBtnHandler: S2 }), p2 === Ut.CHANNEL_CATEGORIES && L.jsx(Oo, { channelsList: o2, closeModal: r2, onChangeFilter: m2, popupType: p2, filters: f2, updateEPGFilters: v2, backBtnHandler: S2 })] }) });
}, Fo = () => {
  var e2, n2, i2;
  const o2 = $t(), r2 = C.useRef(null), h2 = C.useRef(null), f2 = C.useRef(null), p2 = Le(), g2 = ze((e3) => e3.login), S2 = ze((e3) => e3.epg), _2 = ze((e3) => e3.epgDateSelector), x2 = ze((e3) => e3.epgLiveMarker), y2 = ze((e3) => e3.favourites), b2 = ze((e3) => e3.cmsConfiguration), w2 = ze((e3) => e3.initialConfiguration), T2 = ze((e3) => e3.epgSchedules), z2 = ze((e3) => e3.cmsTranslation), R2 = ze((e3) => e3.headerInfo), [I2, A2] = C.useState(null), { notificationsHeaderHeight: k2 } = R2 || {}, { isLoggedIn: E2 } = g2, { isSSR: P2, filterSelected: O2 } = S2 || {}, { epgChannels: { error: M2, filteredChannelList: D2, hashedList: F2, data: j2, isLoading: B2 }, subscribedChannels: { error: G2, hashedList: W2, isLoading: U2 }, footerHeight: V2, precision: q2 } = w2 || {}, { selectedDate: K2, selectedTimestamp: Y2, dateList: X2, centerScreenTimestamp: Z2 } = _2 || {}, { displayDate: ee2, displayTimestamp: te2, formattedDisplayDate: ne2 } = _2 || {}, { showEpgMarker: oe2, showPressToCenterButtonLeft: re2 } = x2, le2 = b2.data.modules.epg, { showFilter: ae2 = true, backwardDays: se2 = _t, forwardDays: ce2 = en, timerUpdateInterval: de2 = 1, primeTime: he2, isLimitBoundaryDays: fe2 } = le2 || {}, pe2 = !!he2.enable && !!ee2 && he2.hour >= 0 && he2.hour < 24 && he2.minute >= 0 && he2.minute < 60, { error: ge2, defaultHourOffset: me2, collatedHash: ve2 } = T2 || {}, [Se2, Ce2] = C.useState(tn({ dateList: X2, isLimitBoundaryDays: fe2, precision: q2, epgConfig: le2 })), { loading: ye2, data: we2, isFavouritesSSR: Te2, error: Ie2 } = y2 || {}, [Ae2, ke2] = C.useState(0), Ee2 = null == (e2 = z2.data.epg) ? void 0 : e2.filter, Oe2 = null == (n2 = z2.data.epg) ? void 0 : n2.epgPage, De2 = { subscriptionErrorMsgWeb: Re(Oe2, "subscriptionErrorMsgWeb"), channelErrorMessage: Re(Oe2, "channelErrorMessage"), labelFilter: Re(Ee2, "labelFilter"), filterApplied: Re(null == (i2 = z2.data.tvCore) ? void 0 : i2.accessibilityCore, "filterApplied") }, { subscriptionErrorMsgWeb: Fe2, channelErrorMessage: je2, labelFilter: He2 } = De2, [Be2, Ge2] = C.useState(null), [We2, Ue2] = C.useState(0), [Ve2, qe2] = C.useState(0), Ke2 = C.useRef(null), [Ye2, Xe2] = C.useState(() => (({ dateList: e3, centerScreenTimestamp: t2, precision: n3, isLimitBoundaryDays: i3, epgConfig: o3 }) => Ki({ precision: n3, centerScreenTimestamp: t2, dateList: e3, isLimitBoundaryDays: i3, epgConfig: o3 }))({ dateList: X2, centerScreenTimestamp: Z2, isLimitBoundaryDays: fe2, precision: q2, epgConfig: le2 })), { channels: Ze2 } = j2 || {}, Je2 = C.useRef(null), $e2 = C.useRef(false), [et2, rt2] = C.useState(false), { showCategoryFilter: lt2 = true, showTypeFilter: at2 = true, showListFilter: st2 = true } = (null == le2 ? void 0 : le2.epgFilter) || {}, ct2 = B2 || E2 && (ye2 || U2), dt2 = lt2 || at2 || st2, ut2 = C.useRef(O2), ht2 = C.useRef(D2);
  ut2.current = O2, ht2.current = D2;
  const pt2 = nn(), gt2 = C.useRef(null), [mt2, vt2] = nn();
  C.useEffect(() => {
    const e3 = St2() || 0, t2 = ((null == D2 ? void 0 : D2.length) || 0) * Qe, n3 = Math.min(t2, e3);
    n3 !== Ae2 && ke2(n3);
  }, [Ke2.current && Ke2.current.offsetHeight, mt2, vt2, D2 && D2.length, k2, o2]), C.useEffect(() => {
    ee2 && te2 ? p2(Ne.setDisplayDate({ date: ee2, timestamp: te2, precision: q2 })) : Ct2(), K2 && Y2 ? p2(Ne.setSelectedDate(K2, Y2)) : xt2();
    const e3 = setInterval(() => {
      qe2((e4) => e4 + 1);
    }, de2 * on);
    return () => {
      var t2, n3;
      p2(ue.resetEPG()), p2(Hi({ showEpgMarker: true, showPressToCenterButtonLeft: null })), p2(Yi(Me.CENTER)), clearInterval(e3);
      const { enabled: i3, enableEPGFilterWhileZapping: o3 } = b2.data.modules.player.zapping || {};
      if (ut2.current) {
        const e4 = (null == (t2 = ht2.current) ? void 0 : t2.length) ? i3 && o3 && Re(Oe2, "zappingAsPerAppliedFilterMessage") : !M2 && Re(Oe2, "noChannelsAfterFilterMessage");
        if (e4) {
          const t3 = { message: L.jsx(fn, { title: e4, toastType: pn.INFO }) };
          rn(null, t3, true);
        }
        M2 || (null == (n3 = ht2.current) ? void 0 : n3.length) || p2(ue.resetEPGFilters(le2, E2));
      }
    };
  }, []), C.useEffect(() => {
    const e3 = (Ze2 || []).filter((e4) => ln.includes(e4.type));
    A2(e3);
  }, [Ze2]), C.useEffect(() => {
    E2 && (Te2 ? p2(an.updateFavouritesSSRFlag(false)) : !Ie2 && we2 || p2(an.fetchFavourites()), G2 && !P2 && p2(sn.fetchSubscribedChannels()));
  }, [E2]), C.useEffect(() => {
    M2 && p2(Pe.clearSchedulesData());
  }, [M2]), C.useEffect(() => {
    if (Be2) {
      const e3 = It2() - Ye2;
      Ge2(e3), e3 > zt2() - cn && p2(Hi({ showEpgMarker: false, showPressToCenterButtonLeft: false }));
    }
  }, [Ve2]), C.useEffect(() => {
    Je2.current = dn({ channelsList: I2 });
  }, [ee2, I2, D2]), C.useEffect(() => {
    Ze2 && !$e2.current && (((e3) => {
      const t2 = { ...e3, category: J.CATEGORIES.EPG, event_action: $.SCREEN_VIEWED, label_str: J.LABEL_STR.EPG };
      Bt(J.PAGE_IDS.EPG, t2.label_str), Q(t2);
    })(Je2.current), $e2.current = true);
  }, [Ze2]), C.useEffect(() => {
    Ce2(tn({ dateList: X2, isLimitBoundaryDays: fe2, precision: q2, epgConfig: le2 }));
  }, [X2]), C.useEffect(() => {
    var e3, t2;
    const n3 = null == (e3 = h2.current) ? void 0 : e3.domRef, i3 = null == (t2 = null == n3 ? void 0 : n3.querySelector(be)) ? void 0 : t2.scrollLeft;
    i3 && bt2(i3);
  }, [pt2]);
  const St2 = () => {
    if (window) {
      if (null === Ke2.current) return;
      return window.innerHeight - ot - Ke2.current.offsetHeight - t - k2;
    }
  }, Ct2 = () => {
    const e3 = N({ precision: q2, format: c }), t2 = N({ precision: q2 }), n3 = qi(q2);
    p2(Ne.setDisplayDate({ date: e3, timestamp: t2, precision: q2 })), p2(Ne.setCenterScreenTimestamp(n3));
  }, xt2 = () => {
    const e3 = ie({ precision: q2, format: c }), t2 = ie({ precision: q2 }), n3 = m(t2), { slotOffset: i3 } = n3 || {}, o3 = ((e4, t3, n4, i4 = {}) => {
      const o4 = [], { precision: r3 = l } = i4;
      for (let l2 = -t3; l2 <= n4; l2++) {
        const t4 = a(e4, { precision: { unit: s, value: l2 } }), n5 = t4.format(), i5 = t4.format(c), u2 = d(n5, { precision: r3 });
        o4.push({ id: n5, title: u2, date: i5 });
      }
      return o4;
    })(ie({ precision: q2 }), se2, ce2, { precision: q2 });
    p2(Ne.setDateList(o3)), p2(Ne.setSelectedDate(e3, t2)), p2(Pe.setInitialOffset(i3)), wt2(i3, e3);
  }, bt2 = (e3) => {
    var t2;
    const n3 = It2() - e3, i3 = pe2 && At2(), o3 = pe2 ? i3 - e3 : 0;
    if (e3 > 0) {
      const e4 = (null == (t2 = r2.current) ? void 0 : t2.domRef.offsetWidth) || 0, i4 = zt2() - cn;
      if (p2(Hi(n3 < e4 ? { showEpgMarker: false, showPressToCenterButtonLeft: true } : n3 > i4 ? { showEpgMarker: false, showPressToCenterButtonLeft: false } : { showEpgMarker: true, showPressToCenterButtonLeft: null })), pe2) {
        const t3 = zt2() - hn;
        p2(Yi(o3 < e4 ? Me.LEFT : o3 > t3 ? Me.RIGHT : Me.CENTER));
      }
    }
    Ge2(n3), Ue2(o3);
  }, wt2 = (e3, t2) => {
    const { leftDate: n3, rightDate: i3 } = ((e4, t3) => {
      if (0 === t3 || 21 === t3) return { leftDate: ft(e4, { precision: { unit: s, value: -1 }, format: c }), rightDate: ft(e4, { format: c }) };
      {
        const t4 = ft(e4, { format: c });
        return { leftDate: t4, rightDate: t4 };
      }
    })(t2, e3);
    p2(Pe.setRightAndLeftDate({ leftDate: n3, rightDate: i3, precision: q2 }));
  }, Tt2 = () => {
    var e3;
    const t2 = m(void 0, { precision: q2 }), { slotOffset: n3 } = t2, i3 = ie({ precision: q2, format: c }), o3 = ie({ precision: q2 }), r3 = N({ precision: q2, format: c }), l2 = N({ precision: q2 }), a2 = qi(q2), s2 = xe({ dateList: X2, isLimitBoundaryDays: fe2, precision: q2, epgConfig: le2 }), d2 = _e(s2, a2, v), u2 = null == (e3 = h2.current) ? void 0 : e3.domRef.querySelector(be), f3 = zt2() - cn;
    u2 && (u2.scrollLeft = d2), p2(Ne.setCenterScreenTimestamp(a2)), p2(Hi({ showEpgMarker: true, showPressToCenterButtonLeft: !(Be2 > f3) && null })), (me2 !== n3 || ee2 !== r3 || ge2) && (p2(Pe.setInitialOffset(n3)), wt2(n3, i3), p2(Pe.setToggleLoadingState(true))), p2(Ne.setSelectedDate(i3, o3)), p2(Ne.setDisplayDate({ date: r3, timestamp: l2, precision: q2 }));
  }, Lt2 = !(!(null === re2 && ve2 && (null == D2 ? void 0 : D2.length) > 0 && oe2) || ge2), zt2 = () => "undefined" != typeof window && window.innerWidth, Rt2 = () => {
    rt2(!et2), p2(xo(Ut.CHANNEL_FILTERS));
  }, It2 = () => {
    const e3 = N({ precision: q2 });
    return Number(_e(xe({ dateList: X2, isLimitBoundaryDays: fe2, precision: q2, epgConfig: le2 }), e3, v));
  }, At2 = () => {
    const e3 = vo(ee2, he2);
    return Number(_e(xe({ dateList: X2, isLimitBoundaryDays: fe2, precision: q2, epgConfig: le2 }), e3, v));
  };
  return L.jsxs(L.Fragment, { children: [L.jsx(zn, {}), ct2 && L.jsx(An, { className: "screen-center", children: L.jsx(tt, {}) }), !ct2 && L.jsxs(Ln, { error: !!M2 || !!G2, className: "epg-wrapper", children: [!G2 && L.jsxs(L.Fragment, { children: [!M2 && L.jsxs(L.Fragment, { children: [L.jsxs(Rn, { ref: Ke2, notificationsHeaderHeight: k2, className: "epg-filter-wrapper", children: [K2 && Y2 && L.jsx(wo, { dateList: X2, formattedDisplayDate: ne2, eventsParams: Je2.current, timelineRef: f2, currentLeftOffsetRef: gt2 }), E2 && ae2 && dt2 && L.jsxs(yt, { className: "filter-container", buttonHandler: Rt2, ariaLabel: "".concat(He2).concat(O2 ? ", " + (null == De2 ? void 0 : De2.filterApplied) : ""), children: [L.jsx(H, { image: O2 ? "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='16px'%20height='16px'%20viewBox='0%200%2016%2016'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3eB584FD2E-4594-4EEB-9852-A4CDB3C1C6AB@svg%3c/title%3e%3cdefs%3e%3cpath%20d='M0,0.00142857143%20L0,2.28571429%20L16,2.28571429%20L16,0%20L0,0.00142857143%20Z%20M6.85714286,10%20L6.85714286,16%20L9.14285714,13.7142857%20L9.14285714,10%20L16,3.14285714%20L3.55271368e-15,3.14285714%20L6.85714286,10%20Z'%20id='path-1'%3e%3c/path%3e%3c/defs%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-254.000000,%20-1187.000000)'%3e%3cg%20id='Icon-/-Search-Copy'%20transform='translate(254.000000,%201187.000000)'%3e%3cmask%20id='mask-2'%20fill='white'%3e%3cuse%20xlink:href='%23path-1'%3e%3c/use%3e%3c/mask%3e%3cuse%20id='Mask'%20fill='%2300C5FD'%20xlink:href='%23path-1'%3e%3c/use%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" : "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='16px'%20height='16px'%20viewBox='0%200%2016%2016'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e55E081E6-4203-40C3-871A-02D7C7B6284D@svg%3c/title%3e%3cdefs%3e%3cpath%20d='M0,0.00142857143%20L0,2.28571429%20L16,2.28571429%20L16,0%20L0,0.00142857143%20Z%20M6.85714286,10%20L6.85714286,16%20L9.14285714,13.7142857%20L9.14285714,10%20L16,3.14285714%20L3.55271368e-15,3.14285714%20L6.85714286,10%20Z'%20id='path-1'%3e%3c/path%3e%3c/defs%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-324.000000,%20-1187.000000)'%3e%3cg%20id='Icon-/-Search-Copy-2'%20transform='translate(324.000000,%201187.000000)'%3e%3cmask%20id='mask-2'%20fill='white'%3e%3cuse%20xlink:href='%23path-1'%3e%3c/use%3e%3c/mask%3e%3cuse%20id='Mask'%20fill='%23FFFFFF'%20xlink:href='%23path-1'%3e%3c/use%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", className: "filter-icon" }), L.jsx("span", { children: He2 })] })] }), X2 && X2.length > 0 && L.jsx(_o, { dateList: X2, centerMarker: Tt2, showLiveMarker: Lt2, scrollDiffValue: Be2, scrollLeft: Ye2, eventsParams: Je2.current, schedulesRef: h2, ref: f2, notificationsHeaderHeight: k2, filteredChannelList: D2, showPrimeTime: pe2, onPrimeTimeClick: () => {
    var e3;
    const t2 = vo(ee2, he2), n3 = m(t2, { precision: q2 }), { slotOffset: i3 } = n3, o3 = ft(t2, { format: c }), r3 = u(t2, { format: c }), l2 = u(t2), a2 = u(t2, { precision: { unit: v, value: -90 } }), s2 = xe({ dateList: X2, isLimitBoundaryDays: fe2, precision: q2, epgConfig: le2 }), d2 = _e(s2, a2, v), f3 = null == (e3 = h2.current) ? void 0 : e3.domRef.querySelector(be);
    f3 && (f3.scrollLeft = d2), p2(Ne.setCenterScreenTimestamp(a2)), (me2 !== i3 || ee2 !== r3 || ge2) && (p2(Pe.setInitialOffset(i3)), wt2(i3, o3), p2(Pe.setToggleLoadingState(true))), p2(Ne.setSelectedDate(o3, t2)), p2(Ne.setDisplayDate({ date: r3, timestamp: l2, precision: q2 }));
  }, primeButtonScrollDiff: We2 }), K2 && ee2 && L.jsxs(L.Fragment, { children: [L.jsx(uo, { scrollLiveMarker: bt2, filteredChannelList: D2, dateList: X2, selectedDate: K2, height: Ae2, epgTotalCanvasWidth: Se2, centerMarker: Tt2, initialiseDisplayDate: Ct2, initialiseSelectedDate: xt2, scrollDiffValue: Be2, showLiveMarker: Lt2, syncScroll: ({ scrollLeft: e3 }) => {
    gt2.current = e3, Xe2(e3);
  }, channelListRef: r2, eventsParams: Je2.current, hashedSubscriptionList: W2, hashedChannelList: F2, schedulesRef: h2, channelsList: I2 }), et2 && L.jsx(No, { channelsList: I2, closeModal: Rt2, showModal: et2 })] })] }), !B2 && M2 && L.jsx(In, { className: "screen-center", footerHeight: V2, children: L.jsx(nt, { message: it(M2, je2), retryHandler: () => {
    p2(sn.fetchEpgChannelsContent());
  } }) })] }), !U2 && G2 && L.jsxs(In, { className: "screen-center with-footer", footerHeight: V2, children: [L.jsx(nt, { message: it(G2, Fe2), retryHandler: () => {
    p2(sn.fetchSubscribedChannels());
  } }), L.jsx(un, { withSpace: false })] })] })] });
};
export { Fo as Component };
