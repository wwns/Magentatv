import { u as e, gs as s, e as t, cd as a, Z as o, r as i, ap as r, eE as l, ci as n, j as c, ar as d, C as A, m as h, n as u, Q as g, A as E, b as w, b8 as T, cR as I, T as m, ix as b, a1 as S, ai as f, U as p, gt as v, w as k, F as B, cn as N, iy as y, iz as _, iA as M, co as x, iB as O, P as C, D as R, iC as L, ah as D, iD as H, a3 as j, K as P, c8 as U, iE as G, gr as F, bd as Q, iF as X } from "./index-Dm4QOFeS.js";
const V = e.div.withConfig({ componentId: "sc-5c4d60e5-0" })([""]), Z = { dots: false, arrows: false, infinite: false, speed: 500, slidesToShow: s.ITEMS_IN_WEB, slidesToScroll: s.ITEMS_IN_WEB, accessibility: false, responsive: [{ breakpoint: t.tabletPortrait, settings: { arrows: false, slidesToShow: s.ITEMS_IN_TABLET, slidesToScroll: s.ITEMS_IN_TABLET } }, { breakpoint: t.mobileLarge, settings: { arrows: false, slidesToShow: s.ITEMS_IN_MOBILE, slidesToScroll: s.ITEMS_IN_MOBILE } }] }, q = e.div.withConfig({ componentId: "sc-fd3e6b41-0" })([".slick-list{overflow:", ";}.slick-slide > div{width:100%;}.slick-track{transition:transform 300ms ease-out 100ms;}&.slider-hovered{.slick-slide{transform:none;transition:transform 300ms ease-out 100ms;}}.slick-slide{padding-right:", ";transition:transform 300ms ease-out 100ms;&.slick-active:hover{transform:none;z-index:", ";~ .slick-slide{transform:none;transition:transform 300ms ease-out 100ms;}}}"], (e2) => e2.overflowAllowed ? "visible" : "hidden", (e2) => e2.showPortrait ? "0.6vw" : a.TILE_GAP, o.THREE), z = (e2, s2) => {
  const { assets: t2, sliderSettings: a2 = Z, hasHoverEffects: o2 = true, className: u2, arrowsHeight: g2 = r.ONE_SIXTY_NINE, infiniteScroll: E2 = false, fetchMoreHandler: w2, children: T2, sliderTranslate: I2, overflowAllowed: m2, scrolledEvent: b2, isHoverActiveOnSlide: S2, gridView: f2, tag: p2, showPortrait: v2 } = e2 || {}, [k2, B2] = i.useState((null == a2 ? void 0 : a2.initialSlide) || 0), [N2, y2] = i.useState(false), [_2, M2] = i.useState(false), { ifRight: x2, ifNotRight: O2 } = I2 || {}, [C2, R2] = i.useState(null), L2 = i.useRef(null), [D2] = l(), H2 = i.useRef(null), j2 = { settings: { ...Z, ...a2, slidesToShow: a2.slidesToShow || Z.slidesToShow, slidesToScroll: a2.slidesToScroll || Z.slidesToScroll, useTransform: p2 !== h.ON_NOW }, arrowsHeight: C2 || g2, infiniteScroll: E2, rightArrowHandler: w2, itemsLength: t2 && t2.length, setGroupIndex: (e3) => {
    B2(e3);
  }, scrolledEvent: b2, currentAssetRowRef: L2, isRailSlider: true, showPortrait: v2 };
  return i.useEffect(() => {
    const e3 = setTimeout(() => {
      var s3, t3, a3;
      R2(null == (a3 = null == (t3 = null == (s3 = L2.current) ? void 0 : s3.querySelector(".slick-list")) ? void 0 : t3.firstElementChild) ? void 0 : a3.clientHeight), clearTimeout(e3);
    }, 100);
    return () => {
      clearTimeout(e3);
    };
  }, [D2]), i.useImperativeHandle(s2, () => ({ enlarge(e3) {
    const s3 = ((e4, s4, t4) => ({ shiftLeft: e4 + t4 - 1 === s4, shiftRight: e4 === s4 }))(k2, e3, n(j2.settings)), { shiftLeft: t3, shiftRight: a3 } = s3;
    M2(a3), y2(t3);
  }, changeNextSlide() {
    H2.current.slickSliderNext();
  }, changePrevSlide() {
    H2.current.slickSliderPrev();
  } })), c.jsx(c.Fragment, { children: t2 && c.jsx(V, { className: u2, ref: L2, children: c.jsx(q, { isBrowser: d.isBrowser, assetShiftRight: _2, assetShiftLeft: N2, hasHoverEffects: o2, translateRight: x2, notTranslateRight: O2, overflowAllowed: m2, isHoverActiveOnSlide: S2, className: S2 ? "slider-hovered" : null, gridView: f2, showPortrait: v2, children: c.jsx(A, { ...j2, ref: H2, children: T2 }) }) }) });
}, W = i.forwardRef(z), Y = e.a.withConfig({ componentId: "sc-cd7091db-0" })(["cursor:pointer;display:block;width:100%;.asset-tile-details{min-height:", ";}.assetTitle{margin-top:0;overflow:hidden;@media (max-width:", "px){margin-top:", ";}color:", ";text-overflow:ellipsis;white-space:nowrap;font:", ";}.visibile{opacity:1;}&:not(.edit-mode):hover .asset-img{transform:scale(", ",", ");border-radius:", ";box-shadow:0 0 0 ", " ", ",0 0 0 calc(", " + ", ") ", ";border:none;}"], a.TITLE_MIN_HEIGHT, t.tabletPortrait, a.IMAGE_TO_TITLE_RAIL_MARGIN, a.TITLE_COLOR, a.TITLE_FONT, a.HOVER_SCALE_X, a.HOVER_SCALE_Y, a.BORDER_RADIUS, a.HOVER_OUTLINE_GAP, u.backgroundColor, a.HOVER_OUTLINE_GAP, a.HOVER_OUTLINE_WIDTH, u.white), J = e.div.withConfig({ componentId: "sc-cd7091db-1" })(["position:relative;padding-bottom:", "%;height:0;overflow:hidden;background:", ";border-radius:", ";margin-bottom:", ";box-sizing:border-box;border:none;transform-origin:center center;transition:", ";.item-img,.fallback-asset-img{display:block;}.item-img{position:absolute;inset:0;width:100%;height:100%;border-radius:", ";", " object-fit:", ";", "}.fallback-asset-img{position:absolute;inset:0;width:100%;height:100%;border-radius:", ";}@media (max-width:", "px){margin-bottom:0;}"], (e2) => 100 * e2.aspectRatio, u.backgroundColor, a.BORDER_RADIUS, a.IMAGE_TO_TITLE, a.HOVER_TRANSITION, a.BORDER_RADIUS, (e2) => e2.isLocked ? "visibility: hidden;" : "", (e2) => e2.isObjectFitContain ? "contain" : e2.isObjectFitCover ? "cover" : "initial", (e2) => e2.isObjectFitContain ? "padding: ".concat(r.FOUTY_FOUR, " ").concat(r.SIXTY_EIGHT, ";") : "", a.BORDER_RADIUS, t.tabletPortrait), K = "channel_number", $ = (e2, s2) => {
  var t2;
  const a2 = g(), { asset: o2, index: r2, hasHoverEffects: l2 = true, onClickHandler: n2, onMouseOverClick: d2, type: A2, showBookmark: h2, inEditMode: U2 = false, onAssetEdit: G2 = () => {
  }, className: F2 = "asset", assetType: Q2, railType: X2, beforeClicked: V2, extraEventParams: Z2 = {}, analyticsEvent: q2, handleSlideOnMouseOver: z2, handleSlideOnMouseLeave: W2, onAssetUnlock: $2 = false, lockStateHandler: ee2, tag: se2, aspectRatio: te2 = E.WEB, eventValue: ae2, assetsLength: oe2, focusedAssetIndex: ie2, referenceId: re2 } = e2 || {}, { name: le2, image_url: ne, id: ce, program_id: de, is_adult: Ae, adult: he, start_time: ue, end_time: ge, checked: Ee = false, cta: we, isCustomTile: Te, showPortrait: Ie } = o2 || {}, { deeplink: me } = we || {}, be = w((e3) => e3.securitySettings), Se = w((e3) => e3.parentalSettings), fe = w((e3) => e3.initialConfiguration), pe = w((e3) => e3.lockState), { precision: ve } = fe || {}, { completed: ke, totalDuration: Be, passeddDuration: Ne } = T({ assetId: ce || de, isAdult: I(Ae || he), isAsset: true }), ye = w((e3) => e3.cmsTranslation), _e = ye.data.tvCore, Me = null == (t2 = ye.data.player) ? void 0 : t2.player, xe = m(Me, "nowOnTv"), [Oe, Ce] = i.useState(false), Re = () => Te ? { lock: false, type: "" } : D({ ...o2, is_adult: I(Ae || he) }, be, Se, pe, Q2), [Le, De] = i.useState(Re()), He = b({ startTime: ue, endTime: ge, precision: ve });
  i.useEffect(() => {
    const e3 = Re();
    De(e3);
  }, [pe, o2, be, Se]), i.useEffect(() => {
    $2 && Pe();
  }, [$2]);
  const je = () => {
    const e3 = {};
    re2 && (e3.refUsecaseId = re2);
    const s3 = H(me, e3);
    me && j({ deeplink: s3, navigate: a2 });
  }, Pe = (e3) => {
    if (e3 && e3.stopPropagation(), !U2) {
      if (ae2 && S(ae2), V2 && V2(o2, r2), q2) {
        const { id: e4, content_type: s3, name: t3, show_type: a3, type: i2 } = o2;
        q2({ item_id: e4, item_name: t3, item_type: void 0 !== s3 ? s3 : i2, show_type: a3, ...Z2 });
      }
      if (Le.lock) return ee2 && ee2(false), void Ue();
      n2 ? n2(o2) : je();
    }
  }, Ue = (e3) => {
    e3 && e3.stopPropagation();
    f(Le, { successCall: Ge });
  }, Ge = () => {
    n2 ? n2(o2) : je();
  }, Fe = r2 + 1, { buttonWithIndex: Qe, lockedContentText: Xe } = p({ translationKey: ["buttonWithIndex", "lockedContentText"], formatValues: { buttonWithIndex: [Fe, oe2] }, tvCoreTranslations: _e }), Ve = "title-".concat(ce || r2), Ze = (null == o2 ? void 0 : o2.show_type) === v ? xe : "", qe = !Ie && !!le2 && !Le.lock, ze = [le2, Ze, Le.lock ? Xe : null, Qe].filter(Boolean).join(" ");
  return c.jsx(c.Fragment, { children: o2 && c.jsxs(Y, { className: "".concat(F2, " asset-item-").concat(r2).concat(U2 ? " edit-mode" : ""), onMouseOver: () => {
    z2 && z2(r2), l2 && !U2 && (d2 && d2(), Ce(true));
  }, onMouseLeave: () => {
    W2 && W2(r2), l2 && !U2 && Ce(false);
  }, isVisible: Oe, onClick: Pe, tabIndex: ie2 ? ie2 === r2 ? 0 : -1 : 0 === r2 ? 0 : -1, onKeyDown: (e3) => {
    const { keyCode: s3 } = e3;
    s3 === P.ENTER && Pe(e3);
  }, ref: s2, role: k.ROLE_LINK, ...qe ? { "aria-labelledby": Ve } : { "aria-label": ze }, children: [c.jsxs(J, { isLocked: Le.lock, isObjectFitCover: o2.hasOwnProperty(K), isObjectFitContain: o2.channelLogoThumbnailUsed, className: "asset-img", aspectRatio: Ie ? E.PORTRAIT : te2, children: [c.jsx(B, { image: ne, fallBackImage: Ie ? "data:image/png;base64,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" : N, className: "item-img", fallBackClassName: "fallback-asset-img" }), U2 && c.jsx(y, { className: "fadeIn", asset: o2, onAssetEdit: ({ assetData: e3, event: s3 }) => {
    G2({ assetData: e3, event: s3 });
  }, isAssetChecked: Ee, ariaLabelledBy: Ve }), !Le.lock && c.jsx(_, { type: A2, title: le2, asset: o2, isVisible: Oe, railType: X2, tag: se2, assetType: Q2, showPortrait: Ie, showOverlayText: false }), Le.lock && c.jsx(M, { title: le2, asset: o2, isVisible: Oe, unlockAsset: Ue, ariaLabel: Xe }), !Le.lock && (!!(h2 && ke > 0) || (() => {
    const { complete: e3 } = He || {};
    return !!(e3 && e3 > 0 && e3 < 100);
  })()) && c.jsx(x, { completed: "".concat(ke || (null == He ? void 0 : He.complete), "%"), backgroundColor: u.magenta, position: "absolute", background: u.black, ariaLabel: O({ bookmarkPercentage: ke, bookmarkTotalDuration: Be, bookmarkPassedDuration: Ne, liveContentProgressPercentage: He, tvCoreTranslations: _e }), progressBarClass: "asset-progress-bar" })] }), c.jsx(C, { className: "sr-only", ariaDescribedby: "onnow-rail-title", children: "".concat(Ze, " ").concat(Qe) }), !Ie && le2 && !Le.lock && c.jsxs(R, { className: "asset-tile-details", id: Ve, children: [c.jsx(C, { text: le2, className: "assetTitle visibile" }), c.jsx(L, { belowTileLayout: true, title: le2, asset: o2, type: A2, railType: X2, tag: se2, assetType: Q2 })] })] }) });
}, ee = i.forwardRef($), se = e.div.withConfig({ componentId: "sc-eae8d306-0" })(["width:100%;"]), te = ({ data: e2, ref: s2, slidesToShow: t2 }) => {
  const a2 = i.useRef([]), o2 = i.useRef(0), [r2, l2] = i.useState(0), n2 = null == e2 ? void 0 : e2.length;
  return { assetsListRef: a2, assetFocusedIndex: r2, handleKeyDownRail: (e3) => {
    var i2, r3;
    const { keyCode: c2, repeat: d2 } = e3;
    c2 === P.ARROW_LEFT ? (U(e3), !d2 && o2.current > 0 && (o2.current -= 1, (o2.current + 1) % t2 === 0 && (null == (i2 = null == s2 ? void 0 : s2.current) || i2.changePrevSlide()), l2(o2.current), setTimeout(() => {
      var e4;
      null == (e4 = null == a2 ? void 0 : a2.current[o2.current]) || e4.focus();
    }, 100))) : c2 === P.ARROW_RIGHT && (U(e3), !d2 && o2.current < n2 - 1 && (o2.current += 1, o2.current % t2 === 0 && (null == (r3 = null == s2 ? void 0 : s2.current) || r3.changeNextSlide()), l2(o2.current), setTimeout(() => {
      var e4;
      null == (e4 = null == a2 ? void 0 : a2.current[o2.current]) || e4.focus();
    }, 100)));
  } };
}, ae = (e2, s2) => {
  const t2 = i.useRef(0);
  return i.useCallback((...a2) => {
    const o2 = (/* @__PURE__ */ new Date()).getTime();
    o2 - t2.current >= s2 && (t2.current = o2, e2(...a2));
  }, [e2, s2]);
}, oe = { arrows: true, slidesToShow: s.ITEMS_IN_WEB, slidesToScroll: s.ITEMS_IN_WEB, accessibility: false, responsive: [{ breakpoint: t.tabletPortrait, settings: { arrows: true, slidesToShow: s.ITEMS_IN_TABLET, slidesToScroll: s.ITEMS_IN_TABLET } }, { breakpoint: t.mobileLarge, settings: { arrows: true, slidesToShow: s.ITEMS_IN_MOBILE, slidesToScroll: s.ITEMS_IN_MOBILE } }] }, ie = { arrows: true, slidesToShow: G.ITEMS_IN_WEB, slidesToScroll: G.ITEMS_IN_WEB, accessibility: false, responsive: [{ breakpoint: t.tabletPortrait, settings: { arrows: true, slidesToShow: G.ITEMS_IN_TABLET, slidesToScroll: G.ITEMS_IN_TABLET } }, { breakpoint: t.mobileLarge, settings: { arrows: true, slidesToShow: G.ITEMS_IN_MOBILE, slidesToScroll: G.ITEMS_IN_MOBILE } }] }, re = { arrows: true, slidesToShow: F.ITEMS_IN_WEB, slidesToScroll: F.ITEMS_IN_WEB, accessibility: false, responsive: [{ breakpoint: t.tabletPortrait, settings: { arrows: true, slidesToShow: F.ITEMS_IN_TABLET, slidesToScroll: F.ITEMS_IN_TABLET } }, { breakpoint: t.mobileLarge, settings: { arrows: true, slidesToShow: F.ITEMS_IN_MOBILE, slidesToScroll: F.ITEMS_IN_MOBILE } }] }, le = (e2) => {
  const { assets: s2, hasHoverEffects: t2, sliderSettings: a2, infiniteScroll: o2, fetchMoreHandler: r2, clickHandler: l2, inEditMode: d2, onAssetEdit: A2 = () => {
  }, className: h2, showBookmark: u2 = true, type: g2, overflowAllowed: E2, railType: w2, scrolledEvent: T2, beforeAssetClicked: I2, extraEventParams: m2, analyticsEvent: b2, assetType: S2, gridView: f2 = true, tag: p2, eventValue: v2, referenceId: k2, showPortrait: B2 } = e2, N2 = i.useRef(null), [y2, _2] = i.useState(false), M2 = s2.length, { assetsListRef: x2, assetFocusedIndex: O2, handleKeyDownRail: C2 } = te({ data: s2, ref: N2, slidesToShow: n(a2) }), R2 = ae(C2, 100), L2 = () => {
    _2(false);
  };
  return c.jsx(se, { onKeyDown: R2, children: c.jsx(W, { ref: N2, assets: s2, hasHoverEffects: t2, sliderSettings: B2 ? re : a2, infiniteScroll: o2, fetchMoreHandler: r2, overflowAllowed: E2, scrolledEvent: T2, isHoverActiveOnSlide: y2, gridView: f2, tag: p2, showPortrait: B2, children: s2.map((e3, s3) => {
    const a3 = "".concat(e3.id || e3.__key__ || Q(), "-").concat(s3, "}");
    return c.jsx(ee, { assetsRef: N2, index: s3, asset: X({ asset: e3, assetType: S2, showPortrait: B2 }), className: h2, type: g2, assetType: S2, railType: w2, hasHoverEffects: t2, onClickHandler: l2, inEditMode: d2, showBookmark: u2, beforeClicked: I2, extraEventParams: m2, analyticsEvent: b2, handleSlideOnMouseOver: () => {
      _2(true);
    }, handleSlideOnMouseLeave: L2, onAssetEdit: (e4) => (({ assetData: e5, event: s4 }, t3) => {
      A2({ assetData: e5, event: s4, itemIndex: t3 });
    })(e4, s3), tag: p2, eventValue: v2, ref: (e4) => x2.current[s3] = e4, assetsLength: M2, focusedAssetIndex: O2, referenceId: k2 }, a3);
  }) }) });
};
export { W as A, le as D, ae as a, oe as b, ee as c, ie as r, te as u };
