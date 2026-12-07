System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var s, i, o, r, a, n, l, c, d, A, h, g, E, w, T, u, I, m, b, S, f, p, k, B, N, v, y, _, M, x, O, C, R, L, D, H, j, P, U, G, F, Q, X, V, Z;
  return { setters: [(e2) => {
    s = e2.u, i = e2.gs, o = e2.e, r = e2.cd, a = e2.Z, n = e2.r, l = e2.ap, c = e2.eE, d = e2.ci, A = e2.j, h = e2.ar, g = e2.C, E = e2.m, w = e2.n, T = e2.Q, u = e2.A, I = e2.b, m = e2.b8, b = e2.cR, S = e2.T, f = e2.ix, p = e2.a1, k = e2.ai, B = e2.U, N = e2.gt, v = e2.w, y = e2.F, _ = e2.cn, M = e2.iy, x = e2.iz, O = e2.iA, C = e2.co, R = e2.iB, L = e2.P, D = e2.D, H = e2.iC, j = e2.ah, P = e2.iD, U = e2.a3, G = e2.K, F = e2.c8, Q = e2.iE, X = e2.gr, V = e2.bd, Z = e2.iF;
  }], execute: function() {
    const t2 = s.div.withConfig({ componentId: "sc-5c4d60e5-0" })([""]), q = { dots: false, arrows: false, infinite: false, speed: 500, slidesToShow: i.ITEMS_IN_WEB, slidesToScroll: i.ITEMS_IN_WEB, accessibility: false, responsive: [{ breakpoint: o.tabletPortrait, settings: { arrows: false, slidesToShow: i.ITEMS_IN_TABLET, slidesToScroll: i.ITEMS_IN_TABLET } }, { breakpoint: o.mobileLarge, settings: { arrows: false, slidesToShow: i.ITEMS_IN_MOBILE, slidesToScroll: i.ITEMS_IN_MOBILE } }] }, z = s.div.withConfig({ componentId: "sc-fd3e6b41-0" })([".slick-list{overflow:", ";}.slick-slide > div{width:100%;}.slick-track{transition:transform 300ms ease-out 100ms;}&.slider-hovered{.slick-slide{transform:none;transition:transform 300ms ease-out 100ms;}}.slick-slide{padding-right:", ";transition:transform 300ms ease-out 100ms;&.slick-active:hover{transform:none;z-index:", ";~ .slick-slide{transform:none;transition:transform 300ms ease-out 100ms;}}}"], (e2) => e2.overflowAllowed ? "visible" : "hidden", (e2) => e2.showPortrait ? "0.6vw" : r.TILE_GAP, a.THREE), W = (e2, s2) => {
      const { assets: i2, sliderSettings: o2 = q, hasHoverEffects: r2 = true, className: a2, arrowsHeight: w2 = l.ONE_SIXTY_NINE, infiniteScroll: T2 = false, fetchMoreHandler: u2, children: I2, sliderTranslate: m2, overflowAllowed: b2, scrolledEvent: S2, isHoverActiveOnSlide: f2, gridView: p2, tag: k2, showPortrait: B2 } = e2 || {}, [N2, v2] = n.useState((o2 == null ? void 0 : o2.initialSlide) || 0), [y2, _2] = n.useState(false), [M2, x2] = n.useState(false), { ifRight: O2, ifNotRight: C2 } = m2 || {}, [R2, L2] = n.useState(null), D2 = n.useRef(null), [H2] = c(), j2 = n.useRef(null), P2 = { settings: { ...q, ...o2, slidesToShow: o2.slidesToShow || q.slidesToShow, slidesToScroll: o2.slidesToScroll || q.slidesToScroll, useTransform: k2 !== E.ON_NOW }, arrowsHeight: R2 || w2, infiniteScroll: T2, rightArrowHandler: u2, itemsLength: i2 && i2.length, setGroupIndex: (e3) => {
        v2(e3);
      }, scrolledEvent: S2, currentAssetRowRef: D2, isRailSlider: true, showPortrait: B2 };
      return n.useEffect(() => {
        const e3 = setTimeout(() => {
          var _a, _b, _c;
          L2((_c = (_b = (_a = D2.current) == null ? void 0 : _a.querySelector(".slick-list")) == null ? void 0 : _b.firstElementChild) == null ? void 0 : _c.clientHeight), clearTimeout(e3);
        }, 100);
        return () => {
          clearTimeout(e3);
        };
      }, [H2]), n.useImperativeHandle(s2, () => ({ enlarge(e3) {
        const t3 = ((e4, t4, s4) => ({ shiftLeft: e4 + s4 - 1 === t4, shiftRight: e4 === t4 }))(N2, e3, d(P2.settings)), { shiftLeft: s3, shiftRight: i3 } = t3;
        x2(i3), _2(s3);
      }, changeNextSlide() {
        j2.current.slickSliderNext();
      }, changePrevSlide() {
        j2.current.slickSliderPrev();
      } })), A.jsx(A.Fragment, { children: i2 && A.jsx(t2, { className: a2, ref: D2, children: A.jsx(z, { isBrowser: h.isBrowser, assetShiftRight: M2, assetShiftLeft: y2, hasHoverEffects: r2, translateRight: O2, notTranslateRight: C2, overflowAllowed: b2, isHoverActiveOnSlide: f2, className: f2 ? "slider-hovered" : null, gridView: p2, showPortrait: B2, children: A.jsx(g, { ...P2, ref: j2, children: I2 }) }) }) });
    }, Y = e("A", n.forwardRef(W)), J = s.a.withConfig({ componentId: "sc-cd7091db-0" })(["cursor:pointer;display:block;width:100%;.asset-tile-details{min-height:", ";}.assetTitle{margin-top:0;overflow:hidden;@media (max-width:", "px){margin-top:", ";}color:", ";text-overflow:ellipsis;white-space:nowrap;font:", ";}.visibile{opacity:1;}&:not(.edit-mode):hover .asset-img{transform:scale(", ",", ");border-radius:", ";box-shadow:0 0 0 ", " ", ",0 0 0 calc(", " + ", ") ", ";border:none;}"], r.TITLE_MIN_HEIGHT, o.tabletPortrait, r.IMAGE_TO_TITLE_RAIL_MARGIN, r.TITLE_COLOR, r.TITLE_FONT, r.HOVER_SCALE_X, r.HOVER_SCALE_Y, r.BORDER_RADIUS, r.HOVER_OUTLINE_GAP, w.backgroundColor, r.HOVER_OUTLINE_GAP, r.HOVER_OUTLINE_WIDTH, w.white), K = s.div.withConfig({ componentId: "sc-cd7091db-1" })(["position:relative;padding-bottom:", "%;height:0;overflow:hidden;background:", ";border-radius:", ";margin-bottom:", ";box-sizing:border-box;border:none;transform-origin:center center;transition:", ";.item-img,.fallback-asset-img{display:block;}.item-img{position:absolute;inset:0;width:100%;height:100%;border-radius:", ";", " object-fit:", ";", "}.fallback-asset-img{position:absolute;inset:0;width:100%;height:100%;border-radius:", ";}@media (max-width:", "px){margin-bottom:0;}"], (e2) => 100 * e2.aspectRatio, w.backgroundColor, r.BORDER_RADIUS, r.IMAGE_TO_TITLE, r.HOVER_TRANSITION, r.BORDER_RADIUS, (e2) => e2.isLocked ? "visibility: hidden;" : "", (e2) => e2.isObjectFitContain ? "contain" : e2.isObjectFitCover ? "cover" : "initial", (e2) => e2.isObjectFitContain ? `padding: ${l.FOUTY_FOUR} ${l.SIXTY_EIGHT};` : "", r.BORDER_RADIUS, o.tabletPortrait), $ = "channel_number", ee = (e2, t3) => {
      var _a;
      const s2 = T(), { asset: i2, index: o2, hasHoverEffects: r2 = true, onClickHandler: a2, onMouseOverClick: l2, type: c2, showBookmark: d2, inEditMode: h2 = false, onAssetEdit: g2 = () => {
      }, className: E2 = "asset", assetType: F2, railType: Q2, beforeClicked: X2, extraEventParams: V2 = {}, analyticsEvent: Z2, handleSlideOnMouseOver: q2, handleSlideOnMouseLeave: z2, onAssetUnlock: W2 = false, lockStateHandler: Y2, tag: ee2, aspectRatio: te2 = u.WEB, eventValue: se2, assetsLength: ie2, focusedAssetIndex: oe2, referenceId: re2 } = e2 || {}, { name: ae, image_url: ne, id: le, program_id: ce, is_adult: de, adult: Ae, start_time: he, end_time: ge, checked: Ee = false, cta: we, isCustomTile: Te, showPortrait: ue } = i2 || {}, { deeplink: Ie } = we || {}, me = I((e3) => e3.securitySettings), be = I((e3) => e3.parentalSettings), Se = I((e3) => e3.initialConfiguration), fe = I((e3) => e3.lockState), { precision: pe } = Se || {}, { completed: ke, totalDuration: Be, passeddDuration: Ne } = m({ assetId: le || ce, isAdult: b(de || Ae), isAsset: true }), ve = I((e3) => e3.cmsTranslation), ye = ve.data.tvCore, _e = (_a = ve.data.player) == null ? void 0 : _a.player, Me = S(_e, "nowOnTv"), [xe, Oe] = n.useState(false), Ce = () => Te ? { lock: false, type: "" } : j({ ...i2, is_adult: b(de || Ae) }, me, be, fe, F2), [Re, Le] = n.useState(Ce()), De = f({ startTime: he, endTime: ge, precision: pe });
      n.useEffect(() => {
        const e3 = Ce();
        Le(e3);
      }, [fe, i2, me, be]), n.useEffect(() => {
        W2 && je();
      }, [W2]);
      const He = () => {
        const e3 = {};
        re2 && (e3.refUsecaseId = re2);
        const t4 = P(Ie, e3);
        Ie && U({ deeplink: t4, navigate: s2 });
      }, je = (e3) => {
        if (e3 && e3.stopPropagation(), !h2) {
          if (se2 && p(se2), X2 && X2(i2, o2), Z2) {
            const { id: e4, content_type: t4, name: s3, show_type: o3, type: r3 } = i2;
            Z2({ item_id: e4, item_name: s3, item_type: void 0 !== t4 ? t4 : r3, show_type: o3, ...V2 });
          }
          if (Re.lock) return Y2 && Y2(false), void Pe();
          a2 ? a2(i2) : He();
        }
      }, Pe = (e3) => {
        e3 && e3.stopPropagation(), k(Re, { successCall: Ue });
      }, Ue = () => {
        a2 ? a2(i2) : He();
      }, Ge = o2 + 1, { buttonWithIndex: Fe, lockedContentText: Qe } = B({ translationKey: ["buttonWithIndex", "lockedContentText"], formatValues: { buttonWithIndex: [Ge, ie2] }, tvCoreTranslations: ye }), Xe = `title-${le || o2}`, Ve = (i2 == null ? void 0 : i2.show_type) === N ? Me : "", Ze = !ue && !!ae && !Re.lock, qe = [ae, Ve, Re.lock ? Qe : null, Fe].filter(Boolean).join(" ");
      return A.jsx(A.Fragment, { children: i2 && A.jsxs(J, { className: `${E2} asset-item-${o2}${h2 ? " edit-mode" : ""}`, onMouseOver: () => {
        q2 && q2(o2), r2 && !h2 && (l2 && l2(), Oe(true));
      }, onMouseLeave: () => {
        z2 && z2(o2), r2 && !h2 && Oe(false);
      }, isVisible: xe, onClick: je, tabIndex: oe2 ? oe2 === o2 ? 0 : -1 : 0 === o2 ? 0 : -1, onKeyDown: (e3) => {
        const { keyCode: t4 } = e3;
        t4 === G.ENTER && je(e3);
      }, ref: t3, role: v.ROLE_LINK, ...Ze ? { "aria-labelledby": Xe } : { "aria-label": qe }, children: [A.jsxs(K, { isLocked: Re.lock, isObjectFitCover: i2.hasOwnProperty($), isObjectFitContain: i2.channelLogoThumbnailUsed, className: "asset-img", aspectRatio: ue ? u.PORTRAIT : te2, children: [A.jsx(y, { image: ne, fallBackImage: ue ? "data:image/png;base64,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" : _, className: "item-img", fallBackClassName: "fallback-asset-img" }), h2 && A.jsx(M, { className: "fadeIn", asset: i2, onAssetEdit: ({ assetData: e3, event: t4 }) => {
        g2({ assetData: e3, event: t4 });
      }, isAssetChecked: Ee, ariaLabelledBy: Xe }), !Re.lock && A.jsx(x, { type: c2, title: ae, asset: i2, isVisible: xe, railType: Q2, tag: ee2, assetType: F2, showPortrait: ue, showOverlayText: false }), Re.lock && A.jsx(O, { title: ae, asset: i2, isVisible: xe, unlockAsset: Pe, ariaLabel: Qe }), !Re.lock && (!!(d2 && ke > 0) || (() => {
        const { complete: e3 } = De || {};
        return !!(e3 && e3 > 0 && e3 < 100);
      })()) && A.jsx(C, { completed: `${ke || (De == null ? void 0 : De.complete)}%`, backgroundColor: w.magenta, position: "absolute", background: w.black, ariaLabel: R({ bookmarkPercentage: ke, bookmarkTotalDuration: Be, bookmarkPassedDuration: Ne, liveContentProgressPercentage: De, tvCoreTranslations: ye }), progressBarClass: "asset-progress-bar" })] }), A.jsx(L, { className: "sr-only", ariaDescribedby: "onnow-rail-title", children: `${Ve} ${Fe}` }), !ue && ae && !Re.lock && A.jsxs(D, { className: "asset-tile-details", id: Xe, children: [A.jsx(L, { text: ae, className: "assetTitle visibile" }), A.jsx(H, { belowTileLayout: true, title: ae, asset: i2, type: c2, railType: Q2, tag: ee2, assetType: F2 })] })] }) });
    }, te = e("c", n.forwardRef(ee)), se = s.div.withConfig({ componentId: "sc-eae8d306-0" })(["width:100%;"]), ie = e("u", ({ data: e2, ref: t3, slidesToShow: s2 }) => {
      const i2 = n.useRef([]), o2 = n.useRef(0), [r2, a2] = n.useState(0), l2 = e2 == null ? void 0 : e2.length;
      return { assetsListRef: i2, assetFocusedIndex: r2, handleKeyDownRail: (e3) => {
        var _a, _b;
        const { keyCode: r3, repeat: n2 } = e3;
        r3 === G.ARROW_LEFT ? (F(e3), !n2 && o2.current > 0 && (o2.current -= 1, (o2.current + 1) % s2 === 0 && ((_a = t3 == null ? void 0 : t3.current) == null ? void 0 : _a.changePrevSlide()), a2(o2.current), setTimeout(() => {
          var _a2;
          (_a2 = i2 == null ? void 0 : i2.current[o2.current]) == null ? void 0 : _a2.focus();
        }, 100))) : r3 === G.ARROW_RIGHT && (F(e3), !n2 && o2.current < l2 - 1 && (o2.current += 1, o2.current % s2 === 0 && ((_b = t3 == null ? void 0 : t3.current) == null ? void 0 : _b.changeNextSlide()), a2(o2.current), setTimeout(() => {
          var _a2;
          (_a2 = i2 == null ? void 0 : i2.current[o2.current]) == null ? void 0 : _a2.focus();
        }, 100)));
      } };
    }), oe = e("a", (e2, t3) => {
      const s2 = n.useRef(0);
      return n.useCallback((...i2) => {
        const o2 = (/* @__PURE__ */ new Date()).getTime();
        o2 - s2.current >= t3 && (s2.current = o2, e2(...i2));
      }, [e2, t3]);
    }), re = (e("b", { arrows: true, slidesToShow: i.ITEMS_IN_WEB, slidesToScroll: i.ITEMS_IN_WEB, accessibility: false, responsive: [{ breakpoint: o.tabletPortrait, settings: { arrows: true, slidesToShow: i.ITEMS_IN_TABLET, slidesToScroll: i.ITEMS_IN_TABLET } }, { breakpoint: o.mobileLarge, settings: { arrows: true, slidesToShow: i.ITEMS_IN_MOBILE, slidesToScroll: i.ITEMS_IN_MOBILE } }] }), e("r", { arrows: true, slidesToShow: Q.ITEMS_IN_WEB, slidesToScroll: Q.ITEMS_IN_WEB, accessibility: false, responsive: [{ breakpoint: o.tabletPortrait, settings: { arrows: true, slidesToShow: Q.ITEMS_IN_TABLET, slidesToScroll: Q.ITEMS_IN_TABLET } }, { breakpoint: o.mobileLarge, settings: { arrows: true, slidesToShow: Q.ITEMS_IN_MOBILE, slidesToScroll: Q.ITEMS_IN_MOBILE } }] }), { arrows: true, slidesToShow: X.ITEMS_IN_WEB, slidesToScroll: X.ITEMS_IN_WEB, accessibility: false, responsive: [{ breakpoint: o.tabletPortrait, settings: { arrows: true, slidesToShow: X.ITEMS_IN_TABLET, slidesToScroll: X.ITEMS_IN_TABLET } }, { breakpoint: o.mobileLarge, settings: { arrows: true, slidesToShow: X.ITEMS_IN_MOBILE, slidesToScroll: X.ITEMS_IN_MOBILE } }] });
    e("D", (e2) => {
      const { assets: t3, hasHoverEffects: s2, sliderSettings: i2, infiniteScroll: o2, fetchMoreHandler: r2, clickHandler: a2, inEditMode: l2, onAssetEdit: c2 = () => {
      }, className: h2, showBookmark: g2 = true, type: E2, overflowAllowed: w2, railType: T2, scrolledEvent: u2, beforeAssetClicked: I2, extraEventParams: m2, analyticsEvent: b2, assetType: S2, gridView: f2 = true, tag: p2, eventValue: k2, referenceId: B2, showPortrait: N2 } = e2, v2 = n.useRef(null), [y2, _2] = n.useState(false), M2 = t3.length, { assetsListRef: x2, assetFocusedIndex: O2, handleKeyDownRail: C2 } = ie({ data: t3, ref: v2, slidesToShow: d(i2) }), R2 = oe(C2, 100), L2 = () => {
        _2(false);
      };
      return A.jsx(se, { onKeyDown: R2, children: A.jsx(Y, { ref: v2, assets: t3, hasHoverEffects: s2, sliderSettings: N2 ? re : i2, infiniteScroll: o2, fetchMoreHandler: r2, overflowAllowed: w2, scrolledEvent: u2, isHoverActiveOnSlide: y2, gridView: f2, tag: p2, showPortrait: N2, children: t3.map((e3, t4) => {
        const i3 = `${e3.id || e3.__key__ || V()}-${t4}}`;
        return A.jsx(te, { assetsRef: v2, index: t4, asset: Z({ asset: e3, assetType: S2, showPortrait: N2 }), className: h2, type: E2, assetType: S2, railType: T2, hasHoverEffects: s2, onClickHandler: a2, inEditMode: l2, showBookmark: g2, beforeClicked: I2, extraEventParams: m2, analyticsEvent: b2, handleSlideOnMouseOver: () => {
          _2(true);
        }, handleSlideOnMouseLeave: L2, onAssetEdit: (e4) => (({ assetData: e5, event: t5 }, s3) => {
          c2({ assetData: e5, event: t5, itemIndex: s3 });
        })(e4, t4), tag: p2, eventValue: k2, ref: (e4) => x2.current[t4] = e4, assetsLength: M2, focusedAssetIndex: O2, referenceId: B2 }, i3);
      }) }) });
    });
  } };
});
