var e = Object.defineProperty, t = (t2, s2, n2) => ((t3, s3, n3) => s3 in t3 ? e(t3, s3, { enumerable: true, configurable: true, writable: true, value: n3 }) : t3[s3] = n3)(t2, "symbol" != typeof s2 ? s2 + "" : s2, n2);
import { u as s, p as n, q as i, n as a, b as o, T as r, U as l, j as c, r as d, eT as h, B as u, s as g, f as p, g as m, a as f, F as v, K as b, eU as x, d5 as C, cO as E, eV as T, d1 as I, aH as w, eW as S, cw as y, aC as O, w as R, dX as N, ak as D, aN as j, aQ as L, bR as k, eX as A, a_ as _, a$ as F, e as M, D as B, bB as H, bC as P, P as W, eY as Y, eZ as U, bA as V, _ as K, cd as G, cc as X, S as z, Q as q, aK as Z, bz as Q, am as $, e_ as J, e$ as ee, $ as te, V as se, f0 as ne, f1 as ie, W as ae, f2 as oe, dq as re, f3 as le, f4 as ce, f5 as de, cy as he, h as ue, t as ge, E as pe, cU as me, eO as fe, f6 as ve, dl as be, c_ as xe, eP as Ce, R as Ee, v as Te, cb as Ie, ac as we, f7 as Se, ag as ye, f8 as Oe, aj as Re, f9 as Ne, ao as De, fa as je, d as Le, fb as ke, fc as Ae, fd as _e, fe as Fe, ff as Me, ad as Be, fg as He, fh as Pe, fi as We, fj as Ye, fk as Ue, fl as Ve } from "./index-Dm4QOFeS.js";
import { u as Ke } from "./useFooterContext-kGGhyXA5.js";
import { p as Ge } from "./placeholder-Dh2yl9jN.js";
import { a as Xe } from "./addChannel-BJT31S0y.js";
import { D as ze } from "./DeleteMyContentItems-DQAqUlY0.js";
import { C as qe } from "./ChannelSubscription-BdOZ_az-.js";
import { a as Ze } from "./SingleChannelSubscribeOptions-DLEkjm7X.js";
import { N as Qe } from "./NoContentAvailable-vI4BTEt8.js";
import { D as $e, b as Je } from "./DefaultAssets-Cnzbsyl9.js";
import { R as et, E as tt } from "./RailsHeader-egY5TIYn.js";
import { E as st, S as nt } from "./SelectAll-CrXkLOtX.js";
import { D as it } from "./DeleteContentWatchlist-CvDi-_xk.js";
import { s as at } from "./screenViewed-CuushHXX.js";
import { D as ot } from "./DeleteContinueWatching--kraL9w_.js";
import "./call-DwBdOmBZ.js";
import "./getFormattedCurrency-DzZnCLr-.js";
import "./extractEndPointFromDeeplinkQuery-DNVU5mzu.js";
import "./DeleteMyContentModal-Cqxspg7y.js";
const rt = s.div.withConfig({ componentId: "sc-84a50726-0" })(["padding-top:56px;padding-left:24px;"]), lt = s.ul.withConfig({ componentId: "sc-78711f20-0" })(["width:98%;overflow-y:'auto';cursor:", ";"], (e2) => e2.isDragged ? "grabbing" : "inherit"), ct = s.div.withConfig({ componentId: "sc-78711f20-2" })(["position:fixed;top:50%;left:50%;"]), dt = s.article.withConfig({ componentId: "sc-78711f20-3" })(["margin-top:12%;"]), ht = s.li.withConfig({ componentId: "sc-78711f20-4" })(["cursor:", ";"], (e2) => e2.isDragged ? "grabbing" : "inherit"), ut = s.section.withConfig({ componentId: "sc-7a5b81e2-0" })(["width:98%;"]), gt = s.article.withConfig({ componentId: "sc-7a5b81e2-2" })(["font-size:", ";line-height:", ";opacity:0.6;width:90%;"], n.subHeading, i.height24), pt = s.hr.withConfig({ componentId: "sc-7a5b81e2-3" })(["width:100%;border:0.5px solid ", ";margin:24px 0 8px 0;"], a.grey), mt = () => {
  var e2;
  const t2 = o((e3) => e3.cmsConfiguration), s2 = o((e3) => e3.cmsTranslation), n2 = r(null == (e2 = s2.data.myTv) ? void 0 : e2.myChannels, "channelsHeadingWeb"), i2 = s2.data.tvCore, { dragDropInstruction: a2, markFavouriteInstruction: d2 } = l({ translationKey: ["dragDropInstruction", "markFavouriteInstruction"], moduleKey: "accessibilityMyChannelsPage", tvCoreTranslations: i2 }), { enableChannelReordering: h2 } = t2.data.modules.mytv.myChannels || {};
  return c.jsxs(ut, { children: [c.jsx(gt, { children: n2 }), h2 && c.jsx(gt, { children: a2 }), c.jsx(gt, { children: d2 }), c.jsx(pt, { "aria-hidden": true })] });
};
function ft(e2) {
  const t2 = window.getComputedStyle(e2);
  return Math.max(parseInt(t2["margin-top"], 10), parseInt(t2["margin-bottom"], 10)) + e2.getBoundingClientRect().height;
}
function vt(e2, t2 = 0, s2 = 0) {
  e2 && (null !== t2 && null !== s2 ? e2.style.transform = "translate(".concat(s2, "px, ").concat(t2, "px)") : e2.style.removeProperty("transform"));
}
function bt(e2, t2, s2) {
  e2 && (e2.style.transition = "transform ".concat(t2, "ms").concat(s2 ? " ".concat(s2) : ""));
}
const xt = (e2) => {
  let t2 = [], s2 = null;
  const n2 = (...n3) => {
    t2 = n3, s2 || (s2 = requestAnimationFrame(() => {
      s2 = null, e2(...t2);
    }));
  };
  return n2.cancel = () => {
    s2 && cancelAnimationFrame(s2);
  }, n2;
};
function Ct(e2, t2) {
  const s2 = ["input", "textarea", "select", "option", "optgroup", "video", "audio", "button", "a"], n2 = ["button", "link", "checkbox", "radio", "switch", "tab"];
  if (!e2 || !t2) return false;
  for (; e2 !== t2; ) {
    if (e2.getAttribute("data-movable-handle")) return false;
    if (s2.includes(e2.tagName.toLowerCase())) return true;
    const t3 = e2.getAttribute("role");
    if (t3 && n2.includes(t3.toLowerCase())) return true;
    if ("label" === e2.tagName.toLowerCase() && e2.hasAttribute("for")) return true;
    e2.tagName && (e2 = e2.parentElement);
  }
  return false;
}
const Et = 200, Tt = 10, It = 10;
class wt extends d.Component {
  constructor(e2) {
    super(e2), t(this, "listRef", d.createRef()), t(this, "ghostRef", d.createRef()), t(this, "topOffsets", []), t(this, "itemTranslateOffsets", []), t(this, "initialYOffset", 0), t(this, "lastScroll", 0), t(this, "lastYOffset", 0), t(this, "lastListYOffset", 0), t(this, "dropTimeout"), t(this, "needle", -1), t(this, "afterIndex", -2), t(this, "state", { itemDragged: -1, itemDraggedOutOfBounds: -1, selectedItem: -1, initialX: 0, initialY: 0, targetX: 0, targetY: 0, targetHeight: 0, targetWidth: 0, liveText: "", scrollingSpeed: 0, scrollWindow: false }), t(this, "schdOnMouseMove"), t(this, "schdOnTouchMove"), t(this, "schdOnEnd"), t(this, "doScrolling", () => {
      const { scrollingSpeed: e3, scrollWindow: t2 } = this.state, s2 = this.listRef.current;
      window.requestAnimationFrame(() => {
        t2 ? window.scrollTo(window.pageXOffset, window.pageYOffset + 1.5 * e3) : s2.scrollTop += e3, 0 !== e3 && this.doScrolling();
      });
    }), t(this, "getChildren", () => this.listRef && this.listRef.current ? Array.from(this.listRef.current.children) : []), t(this, "calculateOffsets", () => {
      this.topOffsets = this.getChildren().map((e3) => e3.getBoundingClientRect().top), this.itemTranslateOffsets = this.getChildren().map((e3) => ft(e3));
    }), t(this, "getTargetIndex", (e3) => this.getChildren().findIndex((t2) => t2 === e3.target || t2.contains(e3.target))), t(this, "onMouseOrTouchStart", (e3) => {
      this.dropTimeout && this.state.itemDragged > -1 && (window.clearTimeout(this.dropTimeout), this.finishDrop());
      const t2 = (s2 = e3).touches && s2.touches.length || s2.changedTouches && s2.changedTouches.length;
      var s2;
      if (!t2 && 0 !== e3.button) return;
      const n2 = this.getTargetIndex(e3);
      if (-1 === n2 || this.props.disabled || this.props.values[n2] && this.props.values[n2].disabled) return void (-1 !== this.state.selectedItem && (this.setState({ selectedItem: -1 }), this.finishDrop()));
      const i2 = this.getChildren()[n2], a2 = i2.querySelector("[data-movable-handle]");
      if ((!a2 || a2.contains(e3.target)) && !Ct(e3.target, i2)) {
        if (e3.preventDefault(), this.props.beforeDrag && this.props.beforeDrag({ elements: this.getChildren(), index: n2 }), t2) {
          const e4 = { passive: false };
          i2.style.touchAction = "none", document.addEventListener("touchend", this.schdOnEnd, e4), document.addEventListener("touchmove", this.schdOnTouchMove, e4), document.addEventListener("touchcancel", this.schdOnEnd, e4);
        } else {
          document.addEventListener("mousemove", this.schdOnMouseMove), document.addEventListener("mouseup", this.schdOnEnd);
          const e4 = this.getChildren()[this.state.itemDragged];
          e4 && e4.style && (e4.style.touchAction = "");
        }
        this.onStart(i2, t2 ? e3.touches[0].clientX : e3.clientX, t2 ? e3.touches[0].clientY : e3.clientY, n2);
      }
    }), t(this, "getYOffset", () => {
      const e3 = this.listRef.current ? this.listRef.current.scrollTop : 0;
      return window.pageYOffset + e3;
    }), t(this, "onStart", (e3, t2, s2, n2) => {
      this.state.selectedItem > -1 && (this.setState({ selectedItem: -1 }), this.needle = -1);
      const i2 = e3.getBoundingClientRect(), a2 = window.getComputedStyle(e3);
      this.calculateOffsets(), this.initialYOffset = this.getYOffset(), this.lastYOffset = window.pageYOffset, this.lastListYOffset = this.listRef.current.scrollTop, this.setState({ itemDragged: n2, targetX: i2.left - parseInt(a2["margin-left"], 10), targetY: i2.top - parseInt(a2["margin-top"], 10), targetHeight: i2.height, targetWidth: i2.width, initialX: t2, initialY: s2 });
    }), t(this, "onMouseMove", (e3) => {
      e3.cancelable && e3.preventDefault(), this.onMove(e3.clientX, e3.clientY);
    }), t(this, "onTouchMove", (e3) => {
      e3.cancelable && e3.preventDefault(), this.onMove(e3.touches[0].clientX, e3.touches[0].clientY);
    }), t(this, "onWheel", (e3) => {
      this.state.itemDragged < 0 || (this.lastScroll = this.listRef.current.scrollTop += e3.deltaY, this.moveOtherItems());
    }), t(this, "onMove", (e3, t2) => {
      if (-1 === this.state.itemDragged) return null;
      vt(this.ghostRef.current, t2 - this.state.initialY, this.props.lockVertically ? 0 : e3 - this.state.initialX), this.autoScrolling(t2, t2 - this.state.initialY), this.moveOtherItems();
    }), t(this, "moveOtherItems", () => {
      const e3 = this.ghostRef.current.getBoundingClientRect(), t2 = e3.top + e3.height / 2, s2 = ft(this.getChildren()[this.state.itemDragged]), n2 = this.getYOffset();
      this.initialYOffset !== n2 && (this.topOffsets = this.topOffsets.map((e4) => e4 - (n2 - this.initialYOffset)), this.initialYOffset = n2), this.isDraggedItemOutOfBounds() && this.props.removableByMove ? this.afterIndex = this.topOffsets.length + 1 : this.afterIndex = (function(e4, t3) {
        let s3, n3 = 0, i2 = e4.length - 1;
        for (; n3 <= i2; ) {
          if (s3 = Math.floor((i2 + n3) / 2), !e4[s3 + 1] || e4[s3] <= t3 && e4[s3 + 1] >= t3) return s3;
          e4[s3] < t3 && e4[s3 + 1] < t3 ? n3 = s3 + 1 : i2 = s3 - 1;
        }
        return -1;
      })(this.topOffsets, t2), this.animateItems(-1 === this.afterIndex ? 0 : this.afterIndex, this.state.itemDragged, s2);
    }), t(this, "autoScrolling", (e3, t2) => {
      const { top: s2, bottom: n2, height: i2 } = this.listRef.current.getBoundingClientRect(), a2 = window.innerHeight || document.documentElement.clientHeight;
      if (n2 > a2 && a2 - e3 < Et && t2 > It) this.setState({ scrollingSpeed: Math.min(Math.round((Et - (a2 - e3)) / Tt), Math.round((t2 - It) / Tt)), scrollWindow: true });
      else if (s2 < 0 && e3 < Et && t2 < -10) this.setState({ scrollingSpeed: Math.max(Math.round((Et - e3) / -10), Math.round((t2 + It) / Tt)), scrollWindow: true });
      else if (this.state.scrollWindow && 0 !== this.state.scrollingSpeed && this.setState({ scrollingSpeed: 0, scrollWindow: false }), i2 + 20 < this.listRef.current.scrollHeight) {
        let i3 = 0;
        e3 - s2 < Et && t2 < -10 ? i3 = Math.max(Math.round((Et - (e3 - s2)) / -10), Math.round((t2 + It) / Tt)) : n2 - e3 < Et && t2 > It && (i3 = Math.min(Math.round((Et - (n2 - e3)) / Tt), Math.round((t2 - It) / Tt))), this.state.scrollingSpeed !== i3 && this.setState({ scrollingSpeed: i3 });
      }
    }), t(this, "animateItems", (e3, t2, s2, n2 = false) => {
      this.getChildren().forEach((i2, a2) => {
        if (bt(i2, this.props.transitionDuration), t2 === a2 && n2) {
          if (t2 === e3) return vt(i2, null);
          vt(i2, t2 < e3 ? this.itemTranslateOffsets.slice(t2 + 1, e3 + 1).reduce((e4, t3) => e4 + t3, 0) : -1 * this.itemTranslateOffsets.slice(e3, t2).reduce((e4, t3) => e4 + t3, 0));
        } else vt(i2, t2 < e3 && a2 > t2 && a2 <= e3 ? -s2 : a2 < t2 && t2 > e3 && a2 >= e3 ? s2 : null);
      });
    }), t(this, "isDraggedItemOutOfBounds", () => {
      const e3 = this.getChildren()[this.state.itemDragged].getBoundingClientRect(), t2 = this.ghostRef.current.getBoundingClientRect();
      return Math.abs(e3.left - t2.left) > t2.width ? (-1 === this.state.itemDraggedOutOfBounds && this.setState({ itemDraggedOutOfBounds: this.state.itemDragged }), true) : (this.state.itemDraggedOutOfBounds > -1 && this.setState({ itemDraggedOutOfBounds: -1 }), false);
    }), t(this, "onEnd", (e3) => {
      e3.cancelable && e3.preventDefault(), document.removeEventListener("mousemove", this.schdOnMouseMove), document.removeEventListener("touchmove", this.schdOnTouchMove), document.removeEventListener("mouseup", this.schdOnEnd), document.removeEventListener("touchup", this.schdOnEnd), document.removeEventListener("touchcancel", this.schdOnEnd);
      const t2 = this.props.removableByMove && this.isDraggedItemOutOfBounds();
      !t2 && this.props.transitionDuration > 0 && -2 !== this.afterIndex && xt(() => {
        bt(this.ghostRef.current, this.props.transitionDuration, "cubic-bezier(.2,1,.1,1)"), this.afterIndex < 1 && 0 === this.state.itemDragged ? vt(this.ghostRef.current, 0, 0) : vt(this.ghostRef.current, -(window.pageYOffset - this.lastYOffset) - (this.listRef.current.scrollTop - this.lastListYOffset) + (this.state.itemDragged < this.afterIndex ? this.itemTranslateOffsets.slice(this.state.itemDragged + 1, this.afterIndex + 1).reduce((e4, t3) => e4 + t3, 0) : -1 * this.itemTranslateOffsets.slice(this.afterIndex < 0 ? 0 : this.afterIndex, this.state.itemDragged).reduce((e4, t3) => e4 + t3, 0)), 0);
      })(), this.dropTimeout = window.setTimeout(this.finishDrop, t2 || -2 === this.afterIndex ? 0 : this.props.transitionDuration);
    }), t(this, "finishDrop", () => {
      const e3 = this.props.removableByMove && this.isDraggedItemOutOfBounds(), t2 = this.state.itemDragged, s2 = this.afterIndex > -2 && t2 !== this.afterIndex, n2 = s2 ? e3 ? -1 : Math.max(this.afterIndex, 0) : t2;
      (e3 || s2) && this.props.onChange({ oldIndex: t2, newIndex: n2, targetRect: this.ghostRef.current.getBoundingClientRect() }), this.props.afterDrag && this.props.afterDrag({ elements: this.getChildren(), oldIndex: t2, newIndex: n2 }), this.getChildren().forEach((e4) => {
        bt(e4, 0), vt(e4, null), e4.style.touchAction = "";
      }), this.setState({ itemDragged: -1, scrollingSpeed: 0 }), this.afterIndex = -2, this.lastScroll > 0 && (this.listRef.current.scrollTop = this.lastScroll, this.lastScroll = 0);
    }), t(this, "onKeyDown", (e3) => {
      const t2 = this.state.selectedItem, s2 = this.getTargetIndex(e3);
      if (!Ct(e3.target, e3.currentTarget) && -1 !== s2) {
        if (" " === e3.key && (e3.preventDefault(), t2 === s2 ? (t2 !== this.needle && (this.getChildren().forEach((e4) => {
          bt(e4, 0), vt(e4, null);
        }), this.props.onChange({ oldIndex: t2, newIndex: this.needle, targetRect: this.getChildren()[this.needle].getBoundingClientRect() }), this.getChildren()[this.needle].focus()), this.setState({ selectedItem: -1, liveText: this.props.voiceover.dropped(t2 + 1, this.needle + 1) }), this.needle = -1) : (this.setState({ selectedItem: s2, liveText: this.props.voiceover.lifted(s2 + 1) }), this.needle = s2, this.calculateOffsets())), ("ArrowDown" === e3.key || "j" === e3.key) && t2 > -1 && this.needle < this.props.values.length - 1) {
          e3.preventDefault();
          const s3 = ft(this.getChildren()[t2]);
          this.needle++, this.animateItems(this.needle, t2, s3, true), this.setState({ liveText: this.props.voiceover.moved(this.needle + 1, false) });
        }
        if (("ArrowUp" === e3.key || "k" === e3.key) && t2 > -1 && this.needle > 0) {
          e3.preventDefault();
          const s3 = ft(this.getChildren()[t2]);
          this.needle--, this.animateItems(this.needle, t2, s3, true), this.setState({ liveText: this.props.voiceover.moved(this.needle + 1, true) });
        }
        "Escape" === e3.key && t2 > -1 && (this.getChildren().forEach((e4) => {
          bt(e4, 0), vt(e4, null);
        }), this.setState({ selectedItem: -1, liveText: this.props.voiceover.canceled(t2 + 1) }), this.needle = -1), ("Tab" === e3.key || "Enter" === e3.key) && t2 > -1 && e3.preventDefault();
      }
    }), this.schdOnMouseMove = xt(this.onMouseMove), this.schdOnTouchMove = xt(this.onTouchMove), this.schdOnEnd = xt(this.onEnd);
  }
  componentDidMount() {
    this.calculateOffsets(), document.addEventListener("touchstart", this.onMouseOrTouchStart, { passive: false, capture: false }), document.addEventListener("mousedown", this.onMouseOrTouchStart);
  }
  componentDidUpdate(e2, t2) {
    t2.scrollingSpeed !== this.state.scrollingSpeed && 0 === t2.scrollingSpeed && this.doScrolling();
  }
  componentWillUnmount() {
    document.removeEventListener("touchstart", this.onMouseOrTouchStart), document.removeEventListener("mousedown", this.onMouseOrTouchStart), this.dropTimeout && window.clearTimeout(this.dropTimeout), this.schdOnMouseMove.cancel(), this.schdOnTouchMove.cancel(), this.schdOnEnd.cancel();
  }
  render() {
    const e2 = { userSelect: "none", WebkitUserSelect: "none", MozUserSelect: "none", msUserSelect: "none", boxSizing: "border-box", position: "relative" }, t2 = { ...e2, top: this.state.targetY, left: this.state.targetX, width: this.state.targetWidth, height: this.state.targetHeight, position: "fixed", marginTop: 0 };
    return d.createElement(d.Fragment, null, this.props.renderList({ children: this.props.values.map((t3, s2) => {
      const n2 = s2 === this.state.itemDragged, i2 = s2 === this.state.selectedItem, a2 = Boolean(this.props.disabled || this.props.values[s2] && "object" == typeof this.props.values[s2] && this.props.values[s2].disabled), o2 = { key: s2, tabIndex: a2 ? -1 : 0, "aria-roledescription": this.props.voiceover.item(s2 + 1), onKeyDown: this.onKeyDown, style: { ...e2, visibility: n2 ? "hidden" : void 0, zIndex: i2 ? 5e3 : 0 } };
      return this.props.renderItem({ value: t3, props: o2, index: s2, isDragged: false, isSelected: i2, isOutOfBounds: false, isDisabled: a2 });
    }), isDragged: this.state.itemDragged > -1, props: { ref: this.listRef } }), this.state.itemDragged > -1 && h.createPortal(this.props.renderItem({ value: this.props.values[this.state.itemDragged], props: { ref: this.ghostRef, style: t2, onWheel: this.onWheel }, index: this.state.itemDragged, isDragged: true, isSelected: false, isDisabled: false, isOutOfBounds: this.state.itemDraggedOutOfBounds > -1 }), this.props.container || document.body), d.createElement("div", { "aria-live": "assertive", role: "log", "aria-atomic": "true", style: { position: "absolute", width: "1px", height: "1px", margin: "-1px", border: "0px", padding: "0px", overflow: "hidden", clip: "rect(0px, 0px, 0px, 0px)", clipPath: "inset(100%)" } }, this.state.liveText));
  }
}
t(wt, "defaultProps", { transitionDuration: 300, lockVertically: false, removableByMove: false, voiceover: { item: (e2) => "You are currently at a draggable item at position ".concat(e2, ". Press space bar to lift."), lifted: (e2) => "You have lifted item at position ".concat(e2, ". Press j to move down, k to move up, space bar to drop and escape to cancel."), moved: (e2, t2) => "You have moved the lifted item ".concat(t2 ? "up" : "down", " to position ").concat(e2, ". Press j to move down, k to move up, space bar to drop and escape to cancel."), dropped: (e2, t2) => "You have dropped the item. It has moved from position ".concat(e2, " to ").concat(t2, "."), canceled: (e2) => "You have cancelled the movement. The item has returned to its starting position of ".concat(e2, ".") } });
const St = s.article.withConfig({ componentId: "sc-c4340416-0" })(["display:flex;font-size:", ";line-height:", ";padding:20px 0 12px 0;width:100%;align-items:center;.drag-icon{margin-left:15px;cursor:pointer;}"], n.heading, i.height28), yt = s.p.withConfig({ componentId: "sc-c4340416-1" })(["margin-right:5%;width:28px;opacity:0.6;"]), Ot = s.div.withConfig({ componentId: "sc-c4340416-2" })(["margin-right:5%;"]), Rt = s.p.withConfig({ componentId: "sc-c4340416-3" })(["display:flex;align-items:center;width:100%;opacity:0.6;"]), Nt = s.div.withConfig({ componentId: "sc-c4340416-4" })(["width:100%;border:0.5px solid ", ";"], a.grey), Dt = s(u).withConfig({ componentId: "sc-c4340416-5" })(["background:none;margin:0px 12px;"]), jt = s.article.withConfig({ componentId: "sc-c4340416-6" })(["cursor:pointer;"]), Lt = s(u).withConfig({ componentId: "sc-1afec51f-0" })(["background:none;.icon{width:18px;height:18px;cursor:pointer;", ";}"], (e2) => e2.ariaDisabled ? "opacity: 0.4" : ""), kt = (e2) => {
  const t2 = f(), s2 = o((e3) => e3.favourites), { isFavourite: n2, channelNumber: i2, onClickHandler: a2, disabled: r2, showFavouriteDisabledToast: l2, listItemTranslations: d2, isSelectedItem: h2 } = e2, { favoriteIconText: u2, unFavoriteIconText: E2 } = d2 || {}, { loading: T2 } = s2, I2 = "".concat(i2, "-").concat(n2 ? "" : "non-", "favorite").concat(r2 ? "-disabled" : ""), w2 = () => {
    var e3;
    r2 ? l2 && l2() : T2 || (x(false), n2 ? (e3 = { clicked_channel: i2 }, g({ ...e3, category: p.CATEGORIES.CHANNELS, event_action: m.FAV_CHANNEL_REMOVED, label_str: p.LABEL_STR.CHANNELS }), t2(C.removeFavourite([i2], n2))) : (((e4) => {
      g({ ...e4, category: p.CATEGORIES.CHANNELS, event_action: m.FAV_CHANNEL_MARKED, label_str: p.LABEL_STR.CHANNELS });
    })({ clicked_channel: i2 }), t2(C.addFavourite([i2], n2))));
  };
  return c.jsx(Lt, { buttonHandler: a2 || w2, onKeyDown: (e3) => {
    const { keyCode: t3 } = e3;
    t3 === b.ENTER && w2();
  }, ariaDisabled: r2, tabIndex: h2 ? 0 : -1, ariaLabel: n2 ? u2 : E2, ariaPressed: n2, children: c.jsx(v, { image: n2 ? "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='18px'%20height='17px'%20viewBox='0%200%2018%2017'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e1AFF1FBF-A76A-462E-A507-88D205E7170A@1x%3c/title%3e%3cdefs%3e%3cpath%20d='M13.2064903,0%20C15.6698032,0%2017.666663,1.99773962%2017.666663,4.46017266%20C17.666663,11.2685262%208.83318575,16.4654879%208.83318575,16.4654879%20C8.83318575,16.4654879%200,11.2685262%200,4.46017266%20C0,1.99773962%201.99568216,0%204.45988116,0%20C6.62253346,0%208.42503804,1.54071002%208.83348149,3.58410384%20C9.2401505,1.54071002%2011.0426593,0%2013.2064903,0%20Z'%20id='path-1'%3e%3c/path%3e%3c/defs%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-1716.000000,%20-1631.000000)'%3e%3cg%20id='Icon-/-Drag-Copy'%20transform='translate(1716.000000,%201631.000000)'%3e%3cmask%20id='mask-2'%20fill='white'%3e%3cuse%20xlink:href='%23path-1'%3e%3c/use%3e%3c/mask%3e%3cuse%20id='Clip-5'%20fill='%23FFFFFF'%20xlink:href='%23path-1'%3e%3c/use%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" : "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='18px'%20height='17px'%20viewBox='0%200%2018%2017'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e2624F63E-0650-4E43-826F-0600E6EB240A@1x%3c/title%3e%3cdefs%3e%3cpath%20d='M11.7114157,0%20C13.8958628,0%2015.666663,1.77158038%2015.666663,3.95524734%20C15.666663,9.99284376%207.83320225,14.6014701%207.83320225,14.6014701%20C7.83320225,14.6014701%200,9.99284376%200,3.95524734%20C0,1.77158038%201.76975584,0%203.95498884,0%20C5.87281254,0%207.47125996,1.36628998%207.83346451,3.17835616%20C8.1940955,1.36628998%209.79254668,0%2011.7114157,0%20Z'%20id='path-1'%3e%3c/path%3e%3c/defs%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-1800.000000,%20-1630.000000)'%3e%3cg%20id='Icon-/-Drag-Copy'%20transform='translate(1801.000000,%201631.000000)'%3e%3cmask%20id='mask-2'%20fill='white'%3e%3cuse%20xlink:href='%23path-1'%3e%3c/use%3e%3c/mask%3e%3cpath%20stroke='%23FFFFFF'%20d='M11.7114157,-0.5%20C12.9416053,-0.5%2014.055342,-0.00122321055%2014.8615686,0.805003384%20C15.6679363,1.61137105%2016.166663,2.72528379%2016.166663,3.95524734%20C16.166663,10.2069899%208.08674126,15.0324201%208.08674126,15.0324201%20C7.57965703,15.0324165%20-0.5,10.2069907%20-0.5,3.95524734%20C-0.5,2.72516061%20-0.00143797229,1.61116441%200.804886967,0.804786765%20C1.61091485,-0.00129380125%202.72447092,-0.5%203.95498884,-0.5%20C5.02543419,-0.5%206.00752066,-0.122097013%206.77570312,0.50741769%20C7.20084179,0.855812837%207.56034934,1.28135964%207.83309844,1.76253981%20C8.10550703,1.28135902%208.46483199,0.855867515%208.88987991,0.507499617%20C9.65798827,-0.122039498%2010.6403668,-0.5%2011.7114157,-0.5%20Z'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", className: "icon", testId: I2 }) });
}, At = (e2) => {
  const { data: t2, isFavourite: s2, isFavouriteEnabled: n2, isSubscribed: i2 = false, isSubscriptionEnabled: a2, isDraggable: o2 = false, showChannelSerialNumber: r2, sequenceNumber: l2, showLCN: d2, onSubscribe: h2, isVirtualFavouriteEnabled: u2, showFavouriteDisabledToast: g2, listItemTranslations: p2, isSelectedItem: m2, isSyntheticFavouriteEnabled: f2 } = e2, { subscribeIcon: x2 } = p2 || {}, { channel_number: C2, title: T2, channel_logo: I2, type: w2 } = t2, S2 = w2 === E.VIRTUAL && !u2 || w2 === E.SYNTHETIC && !f2, y2 = o2 && r2 ? l2 : C2, O2 = () => {
    h2 && h2(t2);
  };
  return c.jsxs(c.Fragment, { children: [c.jsxs(St, { children: [c.jsx(yt, { children: y2 }), c.jsx(Ot, { children: c.jsx(v, { image: I2, fallBackImage: Ge, height: "48px", width: "64px" }) }), c.jsx(Rt, { children: T2 }), a2 && !i2 && c.jsx(Dt, { buttonHandler: O2, onKeyDown: (e3) => {
    const { keyCode: t3 } = e3;
    t3 === b.ENTER && O2();
  }, ariaLabel: x2, tabIndex: m2 ? 0 : -1, children: c.jsx(jt, { children: c.jsx(v, { image: Xe, height: "10px", width: "10px" }) }) }), d2 && c.jsx(yt, { children: C2 }), n2 && c.jsx(kt, { isFavourite: s2, channelNumber: C2, disabled: S2, showFavouriteDisabledToast: () => g2(t2), listItemTranslations: p2, isSelectedItem: m2 }), o2 && c.jsx("span", { className: "drag-icon", "data-movable-handle": true, children: c.jsx(v, { image: "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20width='24px'%20height='8px'%20viewBox='0%200%2024%208'%20version='1.1'%3e%3ctitle%3e7ED9D9F1-9B36-476B-88FC-24535A17B372@1x%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%20opacity='0.600000024'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-1965.000000,%20-1737.000000)'%20fill='%23FFFFFF'%3e%3cg%20id='Icon-/-Drag'%20transform='translate(1965.000000,%201737.000000)'%3e%3crect%20id='Rectangle'%20x='0'%20y='0'%20width='24'%20height='2'/%3e%3crect%20id='Rectangle'%20x='0'%20y='6'%20width='24'%20height='2'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" }) })] }), c.jsx(Nt, { "aria-hidden": true })] });
}, _t = ({ enableSubmitButton: e2, submitReorderedChannels: t2, onCancelSubmitModal: s2, confirmText: n2, cancelText: i2 }) => c.jsx(ze, { onCancel: s2, onDelete: t2, deleteText: n2, cancelText: i2, isDeleteDisabled: !e2, updateChannelReorder: true }), Ft = ({ channels: e2, favouritesHashedList: t2, isFavouriteEnabled: s2, isSubscriptionEnabled: n2, loading: i2, isDraggable: a2, originalEpgChannels: l2, setReorderSteps: h2, reorderSteps: u2, isVirtualFavouriteEnabled: v2, isSyntheticFavouriteEnabled: b2 }) => {
  var x2, C2, M2;
  const B2 = f(), H2 = o((e3) => e3.channelsOrder), P2 = o((e3) => e3.cmsConfiguration), W2 = o((e3) => e3.cmsTranslation), Y2 = o((e3) => e3.initialConfiguration), [U2, V2] = d.useState(0), { showChannelSerialNumber: K2, showLogicalChannelNumberUntilReorder: G2, enableChannelReordering: X2 } = P2.data.modules.mytv.myChannels || {}, z2 = null == (x2 = W2.data.myContent) ? void 0 : x2.myChannels, q2 = null == (C2 = W2.data.tvCore) ? void 0 : C2.accessibilityMyChannelsPage, Z2 = null == (M2 = W2.data.tvCore) ? void 0 : M2.accessibilityCore, Q2 = { reorderFailureMessage: r(z2, "reorderFailureMessage"), reorderCancel: r(z2, "reorderCancel"), reorderConfirm: r(z2, "reorderConfirm"), virtualFavouriteDisabledMessage: r(z2, "virtualChannelFavouriteNotAllowed"), syntheticFavouriteDisabledMessage: r(z2, "syntheticChannelFavouriteNotAllowed"), channelListItemInfo: r(q2, "channelListItemInfo"), channelListItemLifted: r(q2, "channelListItemLifted"), channelListItemMovedUp: r(q2, "channelListItemMovedUp"), channelListItemMovedDown: r(q2, "channelListItemMovedDown"), channelListItemDropped: r(q2, "channelListItemDropped"), channelListItemCancelled: r(q2, "channelListItemCancelled"), channelNumberLabel: r(Z2, "channelNumber"), channelNameLabel: r(Z2, "channelName") }, $2 = { favoriteIconText: r(q2, "favourite"), unFavoriteIconText: r(q2, "unfavorite"), subscribeIcon: r(q2, "subscribeChannel") }, { data: J2, enableChannelOrderSubmit: ee2, loading: te2, changeChannelOrderError: se2 } = H2 || {}, { subscribedChannels: ne2 } = Y2 || {}, { hashedList: ie2 } = ne2 || {}, [ae2, oe2] = d.useState(e2), [re2, le2] = d.useState(false), [ce2, de2] = d.useState(null), he2 = i2 || X2 && te2, ue2 = !(!ee2 || !re2 || te2), ge2 = a2 && K2 && G2 && !(null == J2 ? void 0 : J2.length), pe2 = d.useRef(null);
  d.useEffect(() => {
    e2 && oe2(e2);
  }, [e2]), d.useEffect(() => {
    (null == J2 ? void 0 : J2.length) ? me2(T(e2)) : me2(l2);
  }, [J2]);
  const me2 = (e3) => {
    const t3 = { data: { channels: [...e3] }, isChannelListOrdered: true };
    B2(I.setEpgUpdatedChannelsContent(t3)), re2 && le2(false);
  };
  d.useEffect(() => {
    se2 && (B2(w.setHeaderInfoMessage({ message: Q2.reorderFailureMessage, isPopup: false })), B2(S.resetChannelOrderChangeError()));
  }, [se2]), d.useEffect(() => {
    const e3 = document.getElementsByTagName("html")[0];
    return e3.style.setProperty("scroll-behavior", "auto"), e3.style.setProperty("--scroll-behavior", "auto"), () => {
      e3.removeAttribute("style"), B2(S.enableSubmitButton(false));
    };
  }, []), d.useEffect(() => {
    if ((null == ae2 ? void 0 : ae2.length) && a2) {
      const t3 = !e2.every((e3, t4) => e3.channel_id === ae2[t4].channel_id);
      le2(t3);
    }
  }, [ae2]);
  const fe2 = (e3) => {
    B2(Ze.setPopupType(k.POPUP_SUBSCRIBE_OPTIONS)), B2(Ze.togglePopup(true)), de2(e3);
  }, ve2 = (e3) => {
    const t3 = (null == e3 ? void 0 : e3.type) === E.SYNTHETIC ? Q2.syntheticFavouriteDisabledMessage : Q2.virtualFavouriteDisabledMessage, s3 = { message: c.jsx(_, { title: t3, toastType: F.INFO }) };
    pe2.current = L(pe2.current, s3, true);
  }, { handleKeyDown: be2, focusedIndex: xe2 = 0 } = y({ data: ae2 }), Ce2 = (e3, t3, s3, n3) => {
    const { channel_number: i3, title: a3 } = e3 || {}, o2 = "".concat(Q2.channelNumberLabel, ": ").concat(O(i3) ? i3 : "", ", "), r2 = "".concat(t3 && K2 ? "" : o2).concat(Q2.channelNameLabel, ": ").concat(a3), l3 = t3 ? ", ".concat(j(Q2.channelListItemInfo, [s3, n3])) : "";
    return "".concat(r2).concat(l3);
  }, Ee2 = (e3, t3) => {
    if (!a2) return "";
    const { position: s3, up: n3, from: i3, to: o2 } = t3;
    switch (e3) {
      case A.LIFTED:
        return j(Q2.channelListItemLifted, [s3]);
      case A.MOVED:
        return j(n3 ? Q2.channelListItemMovedUp : Q2.channelListItemMovedDown, [s3]);
      case A.DROPPED:
        return j(Q2.channelListItemDropped, [i3, o2]);
      case A.CANCELED:
        return ((e4) => {
          var t4, s4;
          null == (t4 = document.getElementById("li-".concat(e4 - 1))) || t4.focus(), null == (s4 = document.getElementById("li-".concat(e4 - 1))) || s4.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
        })(s3), j(Q2.channelListItemCancelled, [s3]);
      default:
        return "";
    }
  };
  return d.useEffect(() => {
    var e3;
    0 != U2 && (null == (e3 = document.getElementById("li-".concat(xe2))) || e3.focus());
  }, [xe2, U2]), c.jsxs(c.Fragment, { children: [c.jsxs("div", { children: [c.jsx(wt, { transitionDuration: 0, lockVertically: true, values: ae2, onChange: ({ oldIndex: e3, newIndex: t3 }) => ((e4, t4) => {
    var s3, n3, i3;
    oe2((n3 = e4, i3 = t4, (s3 = (s3 = ae2).slice()).splice(i3 < 0 ? s3.length + i3 : i3, 0, s3.splice(n3, 1)[0]), s3)), ee2 || B2(S.enableSubmitButton(true)), h2(u2 + 1);
  })(e3, t3), voiceover: { item: () => "", lifted: (e3) => Ee2(A.LIFTED, { position: e3 }), moved: (e3, t3) => Ee2(A.MOVED, { up: t3, position: e3 }), dropped: (e3, t3) => Ee2(A.DROPPED, { from: e3, to: t3 }), canceled: (e3) => Ee2(A.CANCELED, { position: e3 }) }, renderList: ({ children: e3, props: t3, isDragged: s3 }) => c.jsx(lt, { ...t3, isDragged: s3, role: R.ROLE_LISTBOX, onKeyDown: (e4) => {
    e4.isSelected || be2(e4);
  }, children: e3 }), renderItem: ({ value: i3, index: o2, props: r2, isDragged: l3, isSelected: h3 }) => {
    const { is_adult: u3, channel_number: g2 } = i3;
    a2 || (i3.disabled = true);
    const p2 = !!t2 && O(t2[g2]);
    return e2 && !u3 && d.createElement(ht, { ...r2, isDragged: l3, id: "li-".concat(o2), key: i3.channel_number, onKeyDownCapture: (e3) => ((e4, t3, s3) => {
      0 == U2 && V2(t3.position), e4.isSelected = s3, e4.target.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    })(e3, i3, h3), role: R.ROLE_OPTION, tabIndex: o2 === xe2 ? 0 : -1, "aria-label": Ce2(i3, a2, o2 + 1, ae2.length) }, c.jsx(At, { data: i3, isFavourite: p2, isSubscribed: N.includes(i3.type) || !(!ie2 || !ie2[g2]), isFavouriteEnabled: s2, isSubscriptionEnabled: n2, isDraggable: a2, showChannelSerialNumber: K2, sequenceNumber: o2 + 1, isSelectedItem: o2 === xe2, showLCN: ge2, onSubscribe: fe2, isVirtualFavouriteEnabled: v2, showFavouriteDisabledToast: ve2, listItemTranslations: $2, isSyntheticFavouriteEnabled: b2 }));
  } }), he2 && c.jsx(ct, { children: c.jsx(D, { visible: he2 }) })] }), ee2 && c.jsx(_t, { enableSubmitButton: ue2, submitReorderedChannels: () => {
    if (!ue2) return;
    const e3 = ae2.map((e4) => e4.channel_id);
    B2(S.updateChannelsOrder(e3)), ((e4) => {
      const t3 = { ...e4, category: p.CATEGORIES.CHANNEL_REORDERING, event_action: m.REORDER_CHANNEL, label_str: p.LABEL_STR.CHANNEL_REORDERING };
      g(t3);
    })({ count_channelreordered: u2 }), h2(0), V2(U2 + 1);
  }, onCancelSubmitModal: () => {
    B2(S.enableSubmitButton(false)), oe2(e2), le2(false), V2(U2 + 1);
  }, confirmText: Q2.reorderConfirm, cancelText: Q2.reorderCancel }), ce2 && c.jsx(qe, { channelNumber: ce2.channel_number, channelIdSelected: ce2.channel_number, setChannelId: de2, channelTitle: ce2.title })] });
}, Mt = s.div.withConfig({ componentId: "sc-f93bbbf0-0" })(["display:flex;justify-content:flex-end;margin:20px 0;margin-top:-46px;@media (max-width:", "px){margin:20px 0;}"], M.desktop), Bt = s(u).withConfig({ componentId: "sc-f93bbbf0-1" })(["padding:10px 20px;display:flex;align-items:center;img{margin-right:10px;}p{line-height:", ";}@media (max-width:", "px){padding:10px;}"], i.paragraph, M.mobileLarge), Ht = s.div.withConfig({ componentId: "sc-e34bdc3-0" })(["margin-top:40px;flex-direction:column;height:120px;"]), Pt = s(u).withConfig({ componentId: "sc-e34bdc3-1" })(["margin-bottom:12px;width:55%;height:auto;text-transform:uppercase;"]), Wt = (e2) => {
  const { reorderOptions: t2, optionsFavoriteChannels: s2, optionsResetOrder: n2, closePopup: i2, setPopupType: a2, isFavouriteEnabled: o2, enableChannelReordering: r2, favouriteChannelNumberData: l2, channelsOrderData: d2 } = e2;
  return c.jsxs(B, { role: R.ROLE_REGION, ariaLabelledby: H, children: [c.jsx(P, { showBack: false, close: i2, title: t2, className: "popup-header-channels-options" }), c.jsxs(Ht, { className: "flex-center", children: [o2 && c.jsx(Pt, { className: "theme-btn", buttonHandler: () => {
    (null == l2 ? void 0 : l2.length) && a2(Y.RESET_FAVOURITE_POPUP);
  }, ariaDisabled: !(null == l2 ? void 0 : l2.length), children: c.jsx(W, { text: s2 }) }), r2 && c.jsx(Pt, { className: "theme-btn", buttonHandler: () => {
    (null == d2 ? void 0 : d2.length) && a2(Y.RESET_CHANNELS_ORDER_POPUP);
  }, ariaDisabled: !(null == d2 ? void 0 : d2.length), children: c.jsx(W, { text: n2 }) })] })] });
}, Yt = s.div.withConfig({ componentId: "sc-19f43ec7-0" })(["margin:40px auto;flex-direction:column;p{font-size:", ";line-height:", ";margin-bottom:10px;text-align:center;color:", ";}.btn{width:360px;padding:18px;transition:background 300ms ease-out;margin-top:10px;display:block;border-radius:3px;text-transform:uppercase;}.ok-btn{background:", ";&:hover{background:", ";}}.cancel-btn{background:rgba(255,255,255,0.25);}"], n.subHeading, i.height40, a.fadedBlack, a.magenta, a.hoverMagenta), Ut = (e2) => {
  const { dialogTitleResetList: t2, dialogMsgResetOrder: s2, dialogActionNo: n2, dialogActionYes: i2, closePopup: a2, onBackClick: o2, resetChannelsOrder: r2 } = e2;
  return c.jsxs(B, { role: R.ROLE_REGION, ariaLabelledby: H, children: [c.jsx(P, { showBack: true, showClose: false, onBackClick: o2, title: t2, className: "popup-header-channels-options" }), c.jsxs(Yt, { className: "flex-center", children: [c.jsx(W, { text: s2 }), c.jsx(u, { className: "btn theme-btn", text: i2, buttonHandler: r2 }), c.jsx(u, { className: "btn secondary-btn", text: n2, buttonHandler: a2 })] })] });
}, Vt = (e2) => ({ type: Y.SET_CHANNELS_OPTIONS_POPUP_TYPE, response: { popupType: e2 } }), Kt = () => ({ type: Y.RESET_POPUP_TYPE }), Gt = s.div.withConfig({ componentId: "sc-15056773-0" })(["margin:40px auto;flex-direction:column;p{font-size:", ";line-height:", ";margin-bottom:10px;text-align:center;color:", ";}.btn{width:360px;padding:18px;transition:background 300ms ease-out;margin-top:10px;display:block;border-radius:3px;text-transform:uppercase;}.ok-btn{background:", ";&:hover{background:", ";}}.cancel-btn{background:rgba(255,255,255,0.25);}"], n.subHeading, i.height40, a.fadedBlack, a.magenta, a.hoverMagenta), Xt = (e2) => {
  const { dialogTitleResetList: t2, dialogMsgResetFavorites: s2, dialogActionNo: n2, dialogActionYes: i2, closePopup: a2, onBackClick: o2, resetFavourites: r2 } = e2;
  return c.jsxs(B, { role: R.ROLE_REGION, ariaLabelledby: H, children: [c.jsx(P, { showBack: true, showClose: false, onBackClick: o2, title: t2, className: "popup-header-channels-options" }), c.jsxs(Gt, { className: "flex-center", children: [c.jsx(W, { text: s2 }), c.jsx(u, { className: "btn theme-btn", text: i2, buttonHandler: r2 }), c.jsx(u, { className: "btn secondary-btn", text: n2, buttonHandler: a2 })] })] });
}, zt = ({ isFavouriteEnabled: e2, enableChannelReordering: t2, favouriteChannelNumberData: s2, setReorderSteps: n2 }) => {
  var i2;
  const a2 = f(), l2 = o((e3) => e3.cmsTranslation), d2 = o((e3) => e3.channelsOptions), h2 = o((e3) => e3.channelsOrder), { data: u2 } = h2, { popupType: b2 } = d2, x2 = null == (i2 = l2.data.myContent) ? void 0 : i2.myChannels, E2 = { reorderOptions: r(x2, "reorderOptions"), optionsFavoriteChannels: r(x2, "optionsFavoriteChannels"), optionsResetOrder: r(x2, "optionsResetOrder"), dialogTitleResetList: r(x2, "dialogTitleResetList"), dialogMsgResetFavorites: r(x2, "dialogMsgResetFavorites"), dialogMsgResetOrder: r(x2, "dialogMsgResetOrder"), dialogActionNo: r(x2, "dialogActionNo"), dialogActionYes: r(x2, "dialogActionYes") }, { reorderOptions: T2, optionsFavoriteChannels: I2, optionsResetOrder: w2, dialogTitleResetList: y2, dialogMsgResetFavorites: O2, dialogMsgResetOrder: R2, dialogActionNo: N2, dialogActionYes: D2 } = E2, j2 = () => {
    a2(Kt());
  }, L2 = (e3) => {
    a2(Vt(e3));
  }, k2 = () => {
    L2(Y.CHANNELS_OPTIONS_POPUP);
  }, A2 = { reorderOptions: T2, optionsFavoriteChannels: I2, optionsResetOrder: w2, closePopup: j2, setPopupType: L2, isFavouriteEnabled: e2, enableChannelReordering: t2, favouriteChannelNumberData: s2, channelsOrderData: u2 }, _2 = { dialogTitleResetList: y2, dialogMsgResetOrder: R2, dialogActionNo: N2, dialogActionYes: D2, closePopup: j2, setPopupType: L2, onBackClick: k2, resetChannelsOrder: () => {
    (() => {
      const e3 = { category: p.CATEGORIES.CHANNEL_REORDERING, event_action: m.RESET_CHANNEL_ORDER, label_str: p.LABEL_STR.CHANNEL_REORDERING };
      g(e3);
    })(), n2(0), a2(S.resetChannelOrder([])), j2();
  } }, F2 = { dialogTitleResetList: y2, dialogMsgResetFavorites: O2, dialogActionNo: N2, dialogActionYes: D2, closePopup: j2, setPopupType: L2, onBackClick: k2, resetFavourites: () => {
    const e3 = { favouritesData: s2, isFavourite: true };
    a2(C.removeFavourite(e3.favouritesData, e3.isFavourite)), j2();
  } };
  return c.jsxs(c.Fragment, { children: [c.jsx(Mt, { children: c.jsxs(Bt, { buttonHandler: k2, className: "secondary-btn", children: [c.jsx(v, { image: U }), c.jsx(W, { children: T2 })] }) }), b2 && c.jsxs(V, { close: j2, isOpen: !!b2, contentClass: "channels-options-modal", children: [b2 === Y.CHANNELS_OPTIONS_POPUP && c.jsx(Wt, { ...A2 }), b2 === Y.RESET_CHANNELS_ORDER_POPUP && c.jsx(Ut, { ..._2 }), b2 === Y.RESET_FAVOURITE_POPUP && c.jsx(Xt, { ...F2 })] })] });
}, qt = () => {
  var e2;
  const t2 = f(), s2 = o((e3) => e3.initialConfiguration), n2 = o((e3) => e3.favourites), i2 = o((e3) => e3.cmsTranslation), a2 = o((e3) => e3.cmsConfiguration), l2 = o((e3) => e3.channelsOrder), h2 = a2.data.modules.epg.isFavouriteEnabled, u2 = a2.data.modules.mytv.virtualChannels, g2 = a2.data.modules.mytv.syntheticChannels, p2 = h2 && (null == u2 ? void 0 : u2.enable) && (null == u2 ? void 0 : u2.allowFavorite), m2 = h2 && (null == g2 ? void 0 : g2.enabled) && (null == g2 ? void 0 : g2.allowFavorite), v2 = a2.data.modules.transaction.channelSubscription.enable, { enableChannelReordering: b2 } = a2.data.modules.mytv.myChannels || {}, x2 = r(null == (e2 = i2.data.tvCore) ? void 0 : e2.core, "genericErrorWeb"), { data: E2, loading: T2, error: y2, addFavouriteSuccess: O2, addFavouriteError: R2, hashedList: N2 } = n2 || {}, { add_action: j2, delete_action: L2 } = O2 || {}, { epgChannels: k2, subscribedChannels: A2, isConfigurationSSR: _2 } = s2 || {}, { data: F2, error: M2, isLoading: B2 } = A2 || {}, { data: H2, error: P2, originalEpgChannels: W2, isLoading: Y2 } = k2 || {}, { httpStatusCode: U2 } = P2 || {}, { httpStatusCode: V2 } = y2 || {}, { httpStatusCode: G2 } = M2 || {}, { channels: X2 = [] } = H2 || {}, { data: z2, error: q2, loading: Z2 } = l2 || {}, { httpStatusCode: Q2 } = q2 || {}, $2 = P2 || v2 && M2 || h2 && y2 || b2 && q2, [J2, ee2] = d.useState(0), te2 = h2 && T2, se2 = Y2 || v2 && B2 || te2 && !E2 || b2 && Z2 && !z2;
  Ke(te2), d.useEffect(() => {
    v2 && M2 && t2(I.fetchSubscribedChannels());
  }, [F2]), d.useEffect(() => {
    R2 && ne2();
  }, [R2]), d.useEffect(() => {
    (j2 && j2.failed || L2 && L2.failed) && ne2();
  }, [j2, L2]), d.useEffect(() => {
    b2 && !_2 && (t2(S.resetChannelStore()), t2(S.fetchChannelsOrder())), t2(C.resetErrorState()), t2(C.fetchFavourites());
  }, []);
  const ne2 = () => {
    t2(w.setHeaderInfoMessage()), t2(C.resetAddFavourite());
  };
  return c.jsxs(c.Fragment, { children: [se2 && c.jsx(ct, { children: c.jsx(D, { visible: se2 }) }), !se2 && !$2 && !!(null == X2 ? void 0 : X2.length) && c.jsxs(c.Fragment, { children: [(b2 || h2) && c.jsx(zt, { enableChannelReordering: b2, isFavouriteEnabled: h2, favouriteChannelNumberData: E2, setReorderSteps: ee2 }), c.jsx(mt, {}), c.jsx(Ft, { channels: X2, favouritesHashedList: N2, isFavouriteEnabled: h2, isSubscriptionEnabled: v2, loading: te2, isDraggable: b2, originalEpgChannels: W2, setReorderSteps: ee2, reorderSteps: J2, isVirtualFavouriteEnabled: p2, isSyntheticFavouriteEnabled: m2 })] }), !se2 && $2 && c.jsx(dt, { children: c.jsx(K, { fontSizeDesktop: "30px", message: "".concat(V2 || U2 || Q2 || G2 || "Failed", ": ").concat(x2), retryHandler: () => {
    y2 && t2(C.fetchFavourites()), P2 && t2(I.fetchEpgChannelsContent()), q2 && t2(S.fetchChannelsOrder()), M2 && t2(I.fetchSubscribedChannels());
  } }) })] });
}, Zt = (e2) => {
  const { className: t2 = "" } = e2;
  return c.jsx(rt, { className: t2, children: c.jsx(qt, {}) });
}, Qt = s.div.withConfig({ componentId: "sc-a9d71978-0" })([".header-recording{margin-top:56px;padding:0;}.slick-slider{margin-top:", ";}.error-rail{padding:20px 0;}.arrow{margin:", ";}.screen-center{margin-top:170px;}@media (max-width:", "px){padding-top:20px;.arrow{margin:", ";}}@media (max-width:", "px){.arrow{margin:", ";}}"], G.HEADER_TO_TILES, X.WEB, M.tabletPortrait, X.TABLET, z, X.MOBILE), $t = (e2) => {
  var t2, s2, n2;
  const { type: i2, componentId: a2, retryHandler: l2 } = e2, h2 = q(), [u2, g2] = d.useState(false), [p2, m2] = d.useState(""), f2 = o((e3) => e3.recordings), v2 = o((e3) => e3.cmsTranslation), b2 = null == (t2 = v2.data.myRecording) ? void 0 : t2.recording, x2 = i2 === Z.SCHEDULED ? Z.SCHEDULED_RAIL_TITLE : "".concat(i2, "RailTitle"), C2 = { genericErrorWeb: r(null == (s2 = v2.data.tvCore) ? void 0 : s2.core, "genericErrorWeb"), railTitle: r(b2, x2), railShowMore: r(null == (n2 = v2.data.tvCore) ? void 0 : n2.core, "railShowAll") }, { railTitle: E2, railShowMore: T2, genericErrorWeb: I2 } = C2, { parsedRecordings: w2, loading: S2, error: y2 } = f2 || {}, O2 = w2[i2], R2 = O2 && O2.length || 0, N2 = d.useRef(null), D2 = "".concat(J[oe], ":").concat(E2);
  d.useEffect(() => {
    if (O2) {
      const e3 = (e4) => {
        g2(e4.flag), m2(e4.type);
      }, t3 = Q(e3, 300, { type: i2, flag: true }), s3 = Q(e3, 300, { type: i2, flag: false }), n3 = () => {
        N2.current && (ae(N2.current, ne, t3), ae(N2.current, ie, s3), ae(N2.current, "focusin", t3), ae(N2.current, "focusout", s3));
      };
      return (() => {
        N2.current && (se(N2.current, ne, t3), se(N2.current, ie, s3), se(N2.current, "focusin", t3), se(N2.current, "focusout", s3));
      })(), () => {
        n3();
      };
    }
  }, [O2]);
  const j2 = { sliderSettings: Je, infiniteScroll: false, clickHandler: (e3) => {
    var t3;
    if (!(null == (t3 = null == e3 ? void 0 : e3.cta) ? void 0 : t3.deeplink)) return;
    const s3 = re(e3 && e3.cta && e3.cta.deeplink);
    h2("/".concat(s3));
  }, type: ee.RECORDING }, L2 = { id: i2, title: E2, cta: { title: T2, deeplink: "".concat($.MY_RECORDINGS.BASE, "/").concat(i2) } };
  return c.jsxs(c.Fragment, { children: [!S2 && !!R2 && c.jsxs(B, { ref: N2, id: a2, children: [c.jsx(et, { ...L2, useDirectDeepLink: true, className: "header-recording", visible: u2 && p2 === i2, appendItemIdInRoute: false }), c.jsx($e, { assets: O2, overflowAllowed: true, ...j2, className: "asset-spacing", gridView: false, eventValue: D2 })] }), !S2 && y2 && !R2 && c.jsx(B, { className: "error-rail", children: c.jsx(tt, { children: c.jsx(K, { message: te(y2, I2), retryHandler: l2 }) }) })] });
}, Jt = s.div.withConfig({ componentId: "sc-747694fb-0" })(["margin-top:56px;"]), es = () => c.jsx(Jt, { children: c.jsx(le, {}) }), ts = (e2) => {
  var t2;
  const { className: s2 = "" } = e2 || {}, n2 = o((e3) => e3.login), i2 = o((e3) => e3.cmsTranslation), a2 = o((e3) => e3.recordings), l2 = null == (t2 = i2.data.myRecording) ? void 0 : t2.recording, { data: h2 } = n2 || {}, { is_recording_enabled: u2 } = h2 || {}, { error: g2, loading: p2 } = a2 || {}, m2 = { lblEmptyRecordingDesc: r(l2, "lblEmptyRecordingDesc"), upsaleMessage: r(l2, "upsaleMessage") }, { lblEmptyRecordingDesc: f2, upsaleMessage: v2 } = m2, b2 = () => !(!a2 || !a2.parsedRecordings), x2 = b2() && !p2;
  Ke(!x2);
  d.useEffect(() => {
    u2 && !p2 && C2();
  }, []);
  const C2 = () => {
    ce();
  };
  return c.jsxs(Qt, { className: s2, children: [u2 && c.jsxs(c.Fragment, { children: [de.map((e3, t3) => c.jsx($t, { type: e3, componentId: e3, retryHandler: C2 }, t3)), (b2() && de.map((e3) => {
    const t3 = a2.parsedRecordings[e3];
    return !(g2 || p2 || t3 && t3.length);
  })).every((e3) => true === e3) && c.jsx(B, { className: "screen-center", children: c.jsx(Qe, { noDataText: f2 }) }), p2 && c.jsx(es, {})] }), !u2 && c.jsx(B, { className: "screen-center", children: c.jsx(Qe, { noDataText: v2 }) })] });
}, ss = s.div.withConfig({ componentId: "sc-5f40bfc9-0" })(["overflow:visible;.screen-center{margin-top:170px;}.edit-btn{margin-top:20px;}.mycontent-select-all{justify-content:flex-end;> div{width:auto;}}"]), ns = s.div.withConfig({ componentId: "sc-5f40bfc9-1" })(["margin-top:61px;"]), is = (e2) => {
  const t2 = he(e2.item_type), s2 = { section: "".concat(p.CATEGORIES.WATCHLIST).concat(ue).concat(e2.item_name), sectionOrder: 1, column: 1, row: 1, contentLink: e2.item_id, contentLinkType: t2 };
  ge(s2), g({ ...e2, category: p.CATEGORIES.WATCHLIST, event_action: m.CONTENT_CLICKED, label_str: p.LABEL_STR.WATCHLIST, navigation_type: pe.WATCHLIST });
}, as = (e2) => {
  const { assets: t2, editButtonVisible: s2 } = e2, n2 = q(), i2 = f(), a2 = o((e3) => e3.contentWatchlist), { data: r2 } = a2 || {};
  return c.jsx(me, { assets: t2, hasHoverEffects: s2, inEditMode: !s2, onAssetEdit: ({ event: e3, itemIndex: t3 }) => {
    const s3 = r2 && r2[t3];
    if (s3) {
      const { target: { checked: n3 } = {} } = e3;
      s3.checked = n3, i2(ve.updateWatchlistAsset({ watchlistAsset: s3, watchlistAssetIndex: t3 }));
    }
  }, clickHandler: (e3) => {
    if (!s2 || !e3.cta.deeplink) return;
    const t3 = re(e3.cta.deeplink);
    n2("/".concat(t3));
  }, analyticsEvent: is, type: ee.WATCHLIST, gridType: fe });
}, os = () => c.jsxs(be.Fragment, { children: [c.jsx(ns, {}), c.jsx(xe, { itemCount: Ce, gridType: fe })] }), rs = (e2) => {
  var t2, s2;
  const { className: n2 = "" } = e2, i2 = f(), a2 = o((e3) => e3.contentWatchlist), l2 = o((e3) => e3.cmsTranslation), h2 = null == (t2 = l2.data.tvCore) ? void 0 : t2.core, u2 = null == (s2 = l2.data.watchlist) ? void 0 : s2.watchlistPage, g2 = r(h2, "genericErrorWeb"), p2 = r(u2, "lblAll"), m2 = r(u2, "lblEmptyWatchlistDesc"), { data: v2, error: b2, loading: x2 } = a2 || {}, C2 = v2 && v2.length || 0, [E2, T2] = d.useState(true);
  Ke(x2), d.useEffect(() => () => {
    S2();
  }, []), d.useEffect(() => {
    b2 && S2();
  }, [b2]), d.useEffect(() => {
    v2 || I2(), v2 && !v2.length && S2();
  }, [v2]);
  const I2 = () => {
    i2(ve.enableLoading()), i2(ve.fetchContentWatchlist());
  }, w2 = (e3) => {
    const { target: { checked: t3 } = {} } = e3;
    i2(ve.updateAllWatchlistAssetsChecked(t3));
  }, S2 = () => {
    T2(true), i2(ve.updateAllWatchlistAssetsChecked(false));
  }, y2 = { assets: v2, onCancelClick: S2, setEditButtonVisible: T2 };
  return c.jsxs(ss, { className: n2, children: [E2 && !x2 && C2 > 0 && c.jsx(st, { clickHandler: () => {
    T2(false);
  }, editWrapperClassName: "edit-btn", className: "secondary-btn" }), !E2 && !x2 && C2 > 0 && c.jsx(nt, { onSelectAllClick: ({ event: e3 }) => {
    w2(e3);
  }, selectAllText: p2, isSelectAllChecked: v2.every((e3) => true === e3.checked), className: "edit-btn mycontent-select-all" }), x2 && c.jsx(os, {}), v2 && C2 > 0 && !x2 && c.jsx(as, { assets: v2, editButtonVisible: E2 }), !C2 && !b2 && !x2 && c.jsx(B, { className: "screen-center", children: c.jsx(Qe, { noDataText: m2 }) }), b2 && !C2 && c.jsx(B, { className: "screen-center", children: c.jsx(K, { message: te(b2, g2), retryHandler: I2 }) }), !E2 && c.jsx(it, { ...y2 })] });
}, ls = s.div.withConfig({ componentId: "sc-d837149e-0" })(["padding:", ";padding-top:10%;margin-bottom:100px;overflow:visible;.title p{font-family:", ";text-transform:uppercase;}.fadeIn{display:block;animation:", " 0.4s;}@media (max-width:", "px){padding-top:15%;}@media (max-width:", "px){padding:", ";padding-top:20%;}@media (max-width:", "px){padding-top:30%;}"], Ee.WEB, Te.bold, Ie, M.tabletLandscape, M.tabletPortrait, Ee.TABLET_OR_MOBILE, M.mobileLarge), cs = s.div.withConfig({ componentId: "sc-36a3dcd6-0" })(["padding-top:20px;overflow:visible;.screen-center{margin-top:150px;}"]), ds = s.div.withConfig({ componentId: "sc-36a3dcd6-1" })(["overflow:visible;"]), hs = (e2) => {
  var t2, s2;
  const { className: n2 = "" } = e2, i2 = f(), a2 = q(), l2 = o((e3) => e3.contentRentals), h2 = o((e3) => e3.cmsTranslation), u2 = o((e3) => e3.cmsConfiguration), { pageSize: g2 = 20 } = u2.data.modules.subPage || {}, p2 = null == (t2 = h2.data.tvCore) ? void 0 : t2.core, m2 = null == (s2 = h2.data.transactions) ? void 0 : s2.transaction, v2 = { genericErrorWeb: r(p2, "genericErrorWeb"), noTransactionAvailable: r(m2, "noTransactionsAvailable") }, { genericErrorWeb: b2, noTransactionAvailable: x2 } = v2, { data: C2, error: E2, loading: T2, nextOffset: I2 } = l2 || {}, w2 = C2 && C2.length || 0, [S2, y2] = d.useState(we.POINT_EIGHT), [O2, N2] = d.useState(Se.INITIAL_RETRY_VALUE), [D2, j2] = d.useState(true), L2 = d.useRef(null), k2 = { page_size: g2, offset: I2 };
  Ke(T2), d.useEffect(() => {
    -1 === I2 && j2(false);
  }, [I2]), d.useEffect(() => {
    w2 || A2();
  }, []), d.useEffect(() => {
    C2 && O2 !== Se.INITIAL_RETRY_VALUE && N2(Se.INITIAL_RETRY_VALUE);
  }, [C2]), d.useEffect(() => {
    E2 && O2 < ye && (N2(O2 + 1), y2(we.TWO));
  }, [E2]);
  const A2 = (e3 = k2) => {
    i2(Oe.fetchContentRentals(e3));
  };
  return c.jsxs(cs, { className: n2, children: [T2 && c.jsx(xe, { itemCount: Ce, gridType: fe }), w2 > 0 && c.jsxs(Re, { dataLength: w2 + O2, next: A2, hasMore: D2, loader: c.jsx(c.Fragment, {}), scrollThreshold: S2, onScroll: () => {
    const e3 = De(E2, L2, S2);
    e3 && y2(e3);
  }, style: { overflow: "initial" }, children: [c.jsx(ds, { children: c.jsx(me, { assets: C2, clickHandler: (e3) => {
    const { cta: t3 } = e3 || {}, { deeplink: s3 } = t3 || {};
    if (s3) {
      const e4 = re(s3);
      a2("/".concat(e4));
    }
  }, gridType: fe }) }), c.jsx(B, { ref: L2 })] }), !w2 && !E2 && !T2 && c.jsx(B, { className: "screen-center", role: R.ROLE_ALERT, ariaLive: Ne.ASSERTIVE, children: c.jsx(Qe, { noDataText: x2 }) }), E2 && !w2 && c.jsx(B, { className: "screen-center", children: c.jsx(K, { message: te(E2, b2), retryHandler: A2 }) })] });
}, us = s.div.withConfig({ componentId: "sc-bb1385a7-0" })(["padding-top:20px;overflow:visible;.screen-center{margin-top:150px;}"]), gs = s.div.withConfig({ componentId: "sc-bb1385a7-1" })(["overflow:visible;"]), ps = (e2) => {
  var t2, s2, n2, i2;
  const { className: a2 = "" } = e2, l2 = f(), h2 = q(), u2 = o((e3) => e3.contentPurchased), g2 = o((e3) => e3.cmsTranslation), p2 = null == (s2 = null == (t2 = null == g2 ? void 0 : g2.data) ? void 0 : t2.tvCore) ? void 0 : s2.core, m2 = null == (i2 = null == (n2 = null == g2 ? void 0 : g2.data) ? void 0 : n2.transactions) ? void 0 : i2.transaction, v2 = { genericErrorWeb: r(p2, "genericErrorWeb"), noPurchaseFound: r(m2, "noPurchasesFound") }, { genericErrorWeb: b2, noPurchaseFound: x2 } = v2 || {}, { data: C2, error: E2, loading: T2 } = u2 || {}, I2 = (null == C2 ? void 0 : C2.length) || 0;
  Ke(T2), d.useEffect(() => {
    I2 || w2();
  }, []);
  const w2 = () => {
    l2(je.toggleLoading(true)), l2(je.fetchContentPurchased());
  };
  return c.jsxs(us, { className: a2, children: [T2 && c.jsx(xe, { itemCount: Ce, gridType: fe }), I2 > 0 && !T2 && c.jsx(gs, { children: c.jsx(me, { assets: C2, clickHandler: (e3) => {
    const { cta: t3 } = e3 || {}, { deeplink: s3 } = t3 || {};
    if (s3) {
      const e4 = re(s3);
      h2("/".concat(e4));
    }
  }, gridType: fe }) }), !I2 && !E2 && !T2 && c.jsx(B, { className: "screen-center", role: R.ROLE_ALERT, ariaLive: Ne.ASSERTIVE, children: c.jsx(Qe, { noDataText: x2 }) }), E2 && !I2 && c.jsx(B, { className: "screen-center", children: c.jsx(K, { message: te(E2, b2), retryHandler: w2 }) })] });
}, ms = s.div.withConfig({ componentId: "sc-ecdc33f-0" })([".screen-center{margin-top:150px;position:absolute;}.no-content{margin-top:150px;text-align:center;}.continueWatching{justify-content:flex-end;> div{width:auto;}}overflow:visible;margin-top:20px;"]), fs = (e2) => {
  const { assets: t2, editButtonVisible: s2, selectedBookmarks: n2, updateSelectedBookmarks: i2 } = e2, a2 = q(), o2 = f();
  return c.jsx(me, { assets: t2, hasHoverEffects: s2, inEditMode: !s2, onAssetEdit: ({ event: e3, itemIndex: s3 }) => {
    const a3 = t2 && t2[s3];
    if (a3) {
      const { target: { checked: t3 } = {} } = e3;
      a3.checked = t3;
      const r2 = [...n2];
      if (t3) r2.push(s3);
      else {
        const e4 = r2.indexOf(s3);
        e4 > -1 && r2.splice(e4, 1);
      }
      i2(r2), o2(Le.updateAllSelectedbookmarksData({ checked: t3, bookmarkIndex: s3 }));
    }
  }, clickHandler: (e3) => {
    if (!s2 || !e3.cta.deeplink) return;
    const t3 = re(e3.cta.deeplink);
    a2("/".concat(t3));
  }, analyticsEvent: is, type: ee.CONTINUE_WATCHING, gridType: fe });
}, vs = (e2) => {
  var t2, s2, n2, i2, a2;
  const { className: l2 = "" } = e2, h2 = f(), u2 = o((e3) => e3.allBookmarks), g2 = o((e3) => e3.deleteBookmarks), { bookmarks: p2 } = u2 || {}, { isLoading: m2 } = g2 || {}, { data: v2, error: b2, isLoading: x2 } = p2 || {}, C2 = o((e3) => e3.cmsTranslation), E2 = o((e3) => e3.cmsConfiguration), { manualRemoveBookmarks: T2 } = (null == (n2 = null == (s2 = null == (t2 = null == E2 ? void 0 : E2.data) ? void 0 : t2.modules) ? void 0 : s2.menu) ? void 0 : n2.continueWatching) || {}, I2 = null == (i2 = C2.data.continueWatching) ? void 0 : i2.page, w2 = r(null == (a2 = C2.data.tvCore) ? void 0 : a2.core, "genericErrorWeb"), S2 = r(I2, "lblEmptyContinueWatchingDesc"), y2 = r(I2, "lblAll"), O2 = v2 && v2.length || 0, [R2, N2] = d.useState(true), [D2, j2] = d.useState([]);
  Ke(x2), d.useEffect(() => (L2(), () => {
    k2();
  }), []);
  const L2 = () => {
    h2(Le.setBookmarksLoading(true)), h2(Le.fetchBookmarks());
  }, k2 = () => {
    h2(Le.updateAllSelectedbookmarksData({ checked: false })), N2(true), j2([]);
  }, A2 = { onDeleteCancel: k2, selectedBookmarks: D2 };
  return c.jsxs(ms, { className: l2, children: [T2 && R2 && O2 > 0 && c.jsx(st, { clickHandler: () => {
    N2(false);
  }, editWrapperClassName: "edit-btn", className: "secondary-btn" }), !R2 && O2 > 0 && c.jsx(nt, { onSelectAllClick: ({ event: e3 }) => {
    const { target: { checked: t3 } = {} } = e3;
    h2(Le.updateAllSelectedbookmarksData({ checked: t3 })), j2(t3 ? Array.from(Array(null == v2 ? void 0 : v2.length).keys()) : []);
  }, selectAllText: y2, isSelectAllChecked: (null == v2 ? void 0 : v2.length) === D2.length, className: "edit-btn continueWatching" }), (x2 || m2) && c.jsx(xe, { itemCount: Ce, gridType: fe }), v2 && O2 > 0 && !x2 && c.jsx(fs, { assets: v2, editButtonVisible: R2, selectedBookmarks: D2, updateSelectedBookmarks: j2 }), !O2 && !b2 && !x2 && c.jsx(B, { className: "no-content", children: c.jsx(Qe, { noDataText: S2 }) }), b2 && !O2 && !x2 && c.jsx(B, { className: "screen-center", children: c.jsx(K, { message: te(b2, w2), retryHandler: L2 }) }), !R2 && c.jsx(ot, { ...A2 })] });
}, bs = () => {
  var e2, t2, s2, n2, i2, a2, l2, h2, u2, g2;
  const p2 = f(), m2 = o((e3) => e3.myContent), v2 = o((e3) => e3.cmsConfiguration), b2 = o((e3) => e3.cmsTranslation), { activeTab: x2 } = m2 || {}, { watchlist: C2, channel: E2, recording: T2, transactions: I2, continueWatching: w2 } = (null == (t2 = null == (e2 = null == v2 ? void 0 : v2.data) ? void 0 : e2.modules) ? void 0 : t2.menu) || {}, { enable: S2 = true, order: y2 } = C2 || {}, { enable: O2 = true, order: R2 } = E2 || {}, { enable: N2 = true, order: D2 } = T2 || {}, { enable: j2 = true, order: L2 } = w2 || {}, { enable: k2 = false, rail: A2, order: _2 } = I2 || {}, { showRentalRail: F2 = true, showPurchaseRail: M2 = false } = A2 || {}, B2 = k2 && F2, H2 = k2 && M2, P2 = null == (n2 = null == (s2 = b2.data) ? void 0 : s2.tvCore) ? void 0 : n2.core, W2 = _2 + 1, Y2 = { recordingsTranslation: r(P2, "titleRecording"), channelsTranslation: r(P2, "titleChannels"), watchlistTranslation: r(P2, "titleWatchlist"), rentalsTranslation: r(null == (a2 = null == (i2 = b2.data) ? void 0 : i2.myRental) ? void 0 : a2.listing, "titleWeb"), purchasesTranslation: r(null == (h2 = null == (l2 = b2.data) ? void 0 : l2.transactions) ? void 0 : h2.myPurchases, "titleMyPurchase"), continueWatchingTranslation: r(null == (g2 = null == (u2 = b2.data) ? void 0 : u2.continueWatching) ? void 0 : g2.page, "lblContinueWatching"), titleMyContent: r(P2, "titleMyContent") }, { handleFooterEnable: U2 } = d.useContext(ke), V2 = Ye(Y2), K2 = [{ title: V2.RECORDINGS, id: V2.RECORDING_KEY, enable: N2, order: D2 }, { title: V2.WATCHLIST, id: V2.WATCHLIST_KEY, enable: S2, order: y2 }, { title: V2.CHANNEL, id: V2.CHANNEL_KEY, enable: O2, order: R2 }, { title: V2.RENTALS, id: V2.RENTALS_KEY, enable: B2, order: _2 }, { title: V2.PURCHASES, id: V2.PURCHASES_KEY, enable: H2, order: W2 }, { title: V2.CONTINUE_WATCHING, id: V2.CONTINUE_WATCHING_KEY, enable: j2, order: L2 }];
  K2.sort((e3, t3) => (null == e3 ? void 0 : e3.order) >= (null == t3 ? void 0 : t3.order) ? 1 : -1);
  const G2 = { [Ve]: Pe.WATCHLIST, [Ue]: Pe.CHANNELS };
  d.useEffect(() => {
    if (!x2) {
      const e3 = Ae(_e.MY_CONTENT_TAB), t3 = (K2 || []).some((t4) => t4.id === e3 && t4.enable);
      e3 && t3 ? p2(Fe.setActiveTab(e3)) : X2();
    }
    return () => {
      p2(ve.resetContentWatchlist()), p2(Oe.resetContentRentals()), p2(je.resetContentPurchased()), p2(Me.resetChannelSubscriptions());
    };
  }, []), d.useEffect(() => {
    var e3;
    const t3 = x2 && K2.find((e4) => e4.id === x2), s3 = null == t3 ? void 0 : t3.title;
    p2(Be.setSeoTags({ title: "".concat(Y2.titleMyContent).concat(s3 ? " - " : "").concat(s3 || "") }));
    const n3 = Ae(_e.MY_CONTENT_TAB);
    x2 && x2 !== n3 && He(_e.MY_CONTENT_TAB, x2);
    const i3 = G2[x2];
    x2 && i3 && at({ label_str: i3 });
    const a3 = null == (e3 = document.querySelector(".tab-selected")) ? void 0 : e3.offsetLeft;
    document.querySelector(".show-x-scrollbar").scrollLeft = a3;
  }, [x2]);
  const X2 = () => {
    const e3 = (K2 || []).find((e4) => {
      if (null == e4 ? void 0 : e4.enable) return e4;
    });
    p2(Fe.setActiveTab(null == e3 ? void 0 : e3.id));
  }, z2 = (e3, t3) => x2 === e3 && t3;
  return c.jsxs(ls, { children: [c.jsx(We, { data: K2, onTabClick: (e3) => {
    x2 !== e3.id && (U2 && U2(false), He(_e.MY_CONTENT_TAB, e3.id), p2(Fe.setActiveTab(e3.id)));
  }, selectedTab: x2, tabClass: "title", paragraphClass: "content-max-width", shouldAddSkipContentId: true }), z2(V2.RECORDING_KEY, N2) && c.jsx(ts, { className: "fadeIn" }), z2(V2.WATCHLIST_KEY, S2) && c.jsx(rs, { className: "fadeIn" }), z2(V2.CHANNEL_KEY, O2) && c.jsx(Zt, { className: "fadeIn" }), z2(V2.RENTALS_KEY, B2) && c.jsx(hs, { className: "fadeIn" }), z2(V2.PURCHASES_KEY, H2) && c.jsx(ps, { className: "fadeIn" }), z2(V2.CONTINUE_WATCHING_KEY, j2) && c.jsx(vs, { className: "fadeIn" })] });
};
export { bs as Component };
