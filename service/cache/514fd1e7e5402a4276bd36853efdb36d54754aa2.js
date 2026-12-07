System.register(["./index-legacy-Bf7P5a3V.js", "./HomeRail-legacy-B4ya7cHX.js", "./RecordingsHomeRailModal-legacy-DtKYhTVc.js", "./useFooterContext-legacy-DjL8pAhB.js", "./getNumberOfRailsInRow-legacy-BHUBOdVJ.js", "./RailsHeader-legacy-DP-pfZke.js", "./extractEndPointFromDeeplinkQuery-legacy-CLgflZvo.js", "./DefaultAssets-legacy-ZdKvkbBx.js", "./actions-legacy-Ce3PK6qb.js", "./getSchedulesRefreshTime-legacy-_c0pu2Yq.js", "./getUpdatedEpgOnNowSchedule-legacy-BED-QyqC.js", "./mapRecordingsToRail-legacy-DEzexr96.js"], function(e, t) {
  "use strict";
  var i, a, n, o, l, s, r, c, d, g, h, p, m, u, x, f, _, b, E, y, I, C, w, v, k, T, S, A, H, N, j, L, R, O, P, D, B, F, G, M, V, z, W, Y, $, q, U, K, X, J, Q, Z, ee, te, ie, ae, ne, oe, le, se, re, ce, de, ge, he, pe, me, ue, xe, fe, _e, be, Ee, ye, Ie, Ce, we, ve, ke, Te, Se, Ae, He;
  return { setters: [(e2) => {
    i = e2.u, a = e2.N, n = e2.a, o = e2.b, l = e2.r, s = e2.c, r = e2.j, c = e2.d, d = e2.R, g = e2.e, h = e2.S, p = e2.s, m = e2.E, u = e2.f, x = e2.g, f = e2.t, _ = e2.h, b = e2.i, E = e2.k, y = e2.l, I = e2.m, C = e2.H, w = e2.n, v = e2.o, k = e2.Z, T = e2.A, S = e2.p, A = e2.q, H = e2.v, N = e2.w, j = e2.x, L = e2.D, R = e2.P, O = e2.y, P = e2.B, D = e2.z, B = e2.K, F = e2.C, G = e2.F, M = e2.G, V = e2.I, z = e2.J, W = e2.L, Y = e2.M, $ = e2.O, q = e2.Q, U = e2.T, K = e2.U, X = e2.V, J = e2.W, Q = e2.X, Z = e2.Y, ee = e2._, te = e2.$, ie = e2.a0, ae = e2.a1, ne = e2.a2, oe = e2.a3, le = e2.a4, se = e2.a5, re = e2.a6, ce = e2.a7, de = e2.a8, ge = e2.a9, he = e2.aa, pe = e2.ab, me = e2.ac, ue = e2.ad, xe = e2.ae, fe = e2.af, _e = e2.ag, be = e2.ah, Ee = e2.ai, ye = e2.aj, Ie = e2.ak, Ce = e2.al, we = e2.am, ve = e2.an, ke = e2.ao;
  }, (e2) => {
    Te = e2.D, Se = e2.H;
  }, (e2) => {
    Ae = e2.R;
  }, (e2) => {
    He = e2.u;
  }, null, null, null, null, null, null, null, null], execute: function() {
    const t2 = i.div.withConfig({ componentId: "sc-c624ce6-0" })([""]), Ne = i.div.withConfig({ componentId: "sc-c624ce6-1" })(["display:flex;justify-content:center;align-items:center;min-height:calc(100vh - 161px);width:100vw;"]), je = i(Ne).withConfig({ componentId: "sc-c624ce6-2" })(["p{font-size:40px;text-align:center;}"]), Le = i.div.withConfig({ componentId: "sc-c624ce6-3" })(["height:", "px;"], a), Re = i.div.withConfig({ componentId: "sc-c624ce6-4" })(["&.center-loader{display:flex;justify-content:center;align-items:center;height:100%;}&.center-screen{display:flex;justify-content:center;align-items:center;width:100%;padding:60px 0 100px;}"]), Oe = (e2) => {
      const t3 = n(), { rail: i2, eventData: a2, shouldAddSkipContentId: d2 } = e2, { id: g2, is_adult: h2 } = i2 || {}, p2 = o((e3) => e3.allBookmarks), { bookmarks: m2, adultBookmarks: u2 } = p2 || {}, x2 = h2 ? u2 : m2, { data: f2, error: _2 } = x2 || {};
      l.useEffect(() => (t3(s.addRailItem(i2)), () => {
        t3(s.clearHomeRail(g2));
      }), []), l.useEffect(() => {
        b2();
      }, [f2, _2]);
      const b2 = () => {
        t3(f2 ? s.setContinueWatchingData(g2, f2) : _2 ? s.setContinueWatchingError(g2, _2) : s.setContinueWatchingData(g2, []));
      };
      return r.jsx(Te, { rail: i2, retryHandler: () => {
        t3(s.startLoadingHomeRail(g2));
        const e3 = h2 ? c.fetchAdultBookmarks() : c.fetchBookmarks();
        t3(e3);
      }, eventData: a2, appendItemIdInRoute: false, shouldAddSkipContentId: d2 });
    }, Pe = i.div.withConfig({ componentId: "sc-9292dd5f-0" })(["padding:", ";@media (max-width:", "px){padding:", ";overflow-x:hidden;}@media (max-width:", "px){padding:", ";}"], d.WEB, g.tabletPortrait, d.TABLET, h, d.MOBILE), De = (e2) => {
      const t3 = { ...e2, category: u.CATEGORIES.HOME, event_action: x.RAILS_EXPANDED, label_str: u.LABEL_STR.HOME, navigation_type: m.RAILS };
      p(t3);
    }, Be = (e2) => {
      const t3 = { navigation_type: m.RAILS, ...e2, category: u.CATEGORIES.HOME, event_action: x.ITEMS_SCROLLED, label_str: u.LABEL_STR.HOME };
      p(t3);
    }, Fe = (e2) => {
      const t3 = { navigation_type: m.RAILS, ...e2, category: u.CATEGORIES.HOME, event_action: x.CONTENT_CLICKED, label_str: u.LABEL_STR.HOME }, { navigation_type: i2, item_type: a2, item_id: n2, deeplink: o2 } = t3 || {}, { contentLink: l2, contentLinkType: s2 } = ((e3, t4, i3, a3) => e3 === m.HIGHLIGHTS ? { contentLink: a3, contentLinkType: u.CONTENT_LINK_TYPE.PAGE } : t4 === u.ITEM_TYPE.SERIES || t4 === u.ITEM_TYPE.TV_SHOW ? { contentLink: i3, contentLinkType: u.CONTENT_LINK_TYPE.SERIES_ID } : { contentLink: i3, contentLinkType: u.CONTENT_LINK_TYPE.CONTENT_ID })(i2, a2, n2, o2), r2 = { section: `${t3.navigation_type}${_}${t3.navigation_name}`, sectionOrder: 1, column: 1, row: 1, contentLink: l2, contentLinkType: s2 };
      f(r2), p(t3);
    }, Ge = (e2) => {
      const t3 = b(E.CMS_CONFIGURATION), i2 = b(E.LOGIN);
      return (e2 || []).filter((e3) => {
        var _a, _b, _c;
        return !(!y.includes(e3.template_id) || ((_a = e3.content_details) == null ? void 0 : _a.tag) === I.RECORDING && (!((_b = i2 == null ? void 0 : i2.data) == null ? void 0 : _b.is_recording_enabled) || !((_c = t3 == null ? void 0 : t3.data.modules.menu) == null ? void 0 : _c.recording.enable)));
      });
    }, Me = () => {
      const e2 = o((e3) => e3.home), t3 = o((e3) => e3.category), i2 = o((e3) => e3.recordingsHomeRailModal), { data: a2 } = e2 || {}, n2 = Ge(a2), { selectedCategory: l2 } = t3 || {}, s2 = l2 && l2.title, { showPopup: c2 } = i2 || {};
      return !!n2 && r.jsxs(Pe, { className: "home-rails-wrapper", children: [n2.map((e3, t4) => {
        const { id: i3, title: a3, template_id: n3, content_details: o2 } = e3 || {}, { end_point: l3 } = o2 || {}, c3 = { scrollEvent: Be, contentEvent: Fe, railExpandEvent: De, extraEventParams: { event_value: s2, navigation_id: i3, navigation_name: a3 } }, d2 = 0 === t4;
        return n3 === C.RAIL && l3 ? r.jsx(Se, { rail: e3, eventData: c3, shouldAddSkipContentId: d2 }, i3) : n3 === C.RAIL_CONTINUE_WATCHING ? r.jsx(Oe, { rail: e3, eventData: c3, shouldAddSkipContentId: d2 }, i3) : void 0;
      }), c2 && r.jsx(Ae, {})] });
    }, Ve = i.div.withConfig({ componentId: "sc-8df1d97d-0" })(["width:100%;position:relative;.slick-thumb{margin-left:76px;bottom:90px;position:absolute;li{display:inline-block;margin-right:15px;button{border:1px solid #a4a4a4;padding:5px;background:transparent;border-radius:6px;}}li.slick-active{button{border:1px solid ", ";padding:5px;background:", ";border-radius:10px;}}}.adjust-overlay{position:absolute;left:0;top:0;right:0;bottom:0;}.size-adjust{width:calc(100% - 2px);height:calc(100% - 2px);}@media (max-width:", "px){margin-bottom:20px;.slick-thumb{padding-left:24px;margin-left:15px;bottom:30px;}}"], w.white, w.white, g.tabletPortrait), ze = i.section.withConfig({ componentId: "sc-8df1d97d-1" })(["position:relative;cursor:", ";background:", ";padding-top:94px;.imageHolder{height:", ";display:flex;justify-content:center;align-items:center;margin-left:20%;width:80%;.bg-overlay{background:linear-gradient(180deg,rgba(25,25,25,0) 38%,", " 97%),linear-gradient(270deg,rgba(25,25,25,0) 48%,", " 97%);z-index:", ";top:0px;}}@media (max-width:1200px){.imageHolder{height:50vw;}}@media (max-width:", "px){.imageHolder{height:58vw;}}@media (max-width:", "px){.imageHolder{height:", ";}}"], (e2) => e2.deeplink ? "pointer" : "initial", w.backgroundColor, v(80, T.WEB, "vw"), w.backgroundColor, w.backgroundColor, k.TWO, g.tabletLandscape, g.mobileLarge, v(100, T.MOBILE, "vw")), We = i.a.withConfig({ componentId: "sc-315f6bef-0" })(["position:relative;z-index:", ";height:100%;display:block;padding:", ";.slider-content{position:relative;z-index:", ";height:100%;justify-content:flex-end;display:flex;align-items:flex-start;flex-direction:column;width:50%;}&.slide-main-container{&:focus{outline:none;border:", ";}}.empty-div{height:", ";margin-bottom:46px;}p{text-align:left;margin:0;}.cta-btn{margin-bottom:16px;min-width:129px;margin-top:18px;border-radius:4px 0 4px 0;}.details-sub-title{font-size:", ";letter-spacing:2px;line-height:", ";font-family:", ";max-height:64px;overflow:hidden;word-break:break-word;}.details-title{font-size:", ";letter-spacing:0;line-height:", ";margin-top:12px;font-family:", ";max-height:124px;overflow:hidden;word-break:break-word;margin-left:-4px;}.details-description{display:-webkit-box;font-size:", ";font-family:", ";font-weight:400;line-height:", ";overflow:hidden;margin-top:14px;max-height:94px;-webkit-box-orient:vertical;-webkit-line-clamp:3;white-space:pre-wrap;word-break:break-word;}@media (max-width:", "px){.details-sub-title{font-size:", ";line-height:", ";max-height:56px;}.details-title{font-size:", ";line-height:", ";max-height:96px;}.empty-div{height:", ";}.cta-btn{margin-bottom:16px;border-radius:4px 0 4px 0;}}@media (max-width:", "px){padding:", ";.slider-content{padding-top:120px;top:0;bottom:0;height:100%;width:78%;}p{text-align:left;}.details-sub-title{font-size:", ";line-height:", ";}.details-title{font-size:", ";line-height:", ";}.empty-div{height:78px;margin-bottom:30px;}.cta-btn{margin-bottom:16px;border-radius:4px 0 4px 0;}.details-description{font-size:", ";line-height:", ";max-height:76px;}}@media (max-width:", "px){.slider-content{bottom:15px;}.details-sub-title{line-height:", ";font-size:", ";width:60%;}.details-title{font-size:", ";line-height:", ";width:60%;}.details-description{display:none;}}"], k.THREE, d.WEB, k.THREE, (e2) => {
      var _a, _b;
      return true === ((_a = e2.highlightFocusVisibility) == null ? void 0 : _a.isHighlightVisible) && false === ((_b = e2.highlightFocusVisibility) == null ? void 0 : _b.isArrowClicked) ? `1px solid ${w.accessibleFocusColor}` : "1px transparent";
    }, (e2) => e2.ctaTitle ? "92px" : "220px", S.title, A.height32, H.bold, S.FIFTY_SIX, A.SIXTY_TWO, H.regular, S.heading, H.regular, A.TWENTY_SIX, g.tabletLandscape, S.heading, A.height28, S.FORTY, A.height48, (e2) => e2.ctaTitle ? "92px" : "185px", g.tabletPortrait, d.TABLET_OR_MOBILE, S.EIGHTEEN, A.height24, S.FORTY, A.FORTY_FOUR, S.EIGHTEEN, A.TWENTY_TWO, g.mobileLarge, A.height20, S.paragraph, S.largeTitle, A.THIRTY_TW0), Ye = (e2) => {
      const { title: t3 = "", sub_title: i2 = "", cta: a2, description: n2 = "", index: o2, getCurrentSlideIndex: l2, highlightFocusVisibility: s2, onFocus: c2, onBlur: d2, shouldAddSkipContentId: g2 } = e2 || {}, { title: h2 = "" } = a2 || {}, p2 = !(o2 !== l2);
      return r.jsx(We, { ctaTitle: h2, tabIndex: p2 ? 0 : null, className: "slide-main-container", role: N.ROLE_OPTION, highlightFocusVisibility: s2, onFocus: c2, onBlur: d2, id: D(g2), children: r.jsx(j, { className: "slider-content", children: r.jsxs(L, { "aria-hidden": "false", children: [r.jsx(R, { className: "details-sub-title", text: i2 }), r.jsx(O, { className: "details-title", text: t3, level: "h2" }), n2 && r.jsx(R, { className: "details-description", text: n2 }), h2 && r.jsx(P, { text: h2, className: "theme-btn cta-btn", onKeyDown: (e3) => {
        const { keyCode: t4, shiftKey: i3 } = e3;
        i3 || t4 !== B.TAB ? i3 && t4 === B.TAB && (e3 == null ? void 0 : e3.preventDefault(), document.querySelector(".highlights-carousel .slick-slide.slick-current.slick-active .slide-main-container").focus()) : (e3 == null ? void 0 : e3.preventDefault(), document.querySelector(".highlights-carousel .slick-thumb button").focus());
      }, tabIndex: p2 ? null : -1 }), r.jsx(L, { className: "empty-div" })] }) }) });
    }, $e = (e2) => {
      const { data: t3, onHighlightClick: i2, sliderSettings: a2, alwaysShowArrows: n2, onPreviousArrowHover: o2, ariaLabel: s2, role: c2, prevArrowClickHandler: d2, nextArrowClickHandler: g2, changeHighlightFocusVisibility: h2, highlightFocusVisibility: p2, translations: m2, shouldAddSkipContentId: u2 } = e2, [x2, f2] = l.useState(0), _2 = l.useRef(null), b2 = l.useRef(null), E2 = { settings: { ...a2 }, itemsLength: t3 && t3.length, alwaysShowArrows: n2, onPreviousArrowHover: o2, setGroupIndex: (e3) => {
        f2(e3);
      }, prevArrowClickHandler: d2, nextArrowClickHandler: g2, changeHighlightFocusVisibility: h2, ref: _2, translations: m2 };
      return r.jsx(Ve, { className: "highlights-carousel", "data-testid": "highlights-carousel", "aria-label": s2, role: c2, ref: b2, onFocus: (e3) => {
        var _a;
        const t4 = b2.current, i3 = document.activeElement, a3 = (_a = document.querySelector(".highlights-carousel")) == null ? void 0 : _a.contains(i3);
        t4.contains(e3 == null ? void 0 : e3.target) && a3 && _2.current.slickSliderPause();
      }, onBlur: () => {
        var _a, _b;
        const e3 = document.activeElement, t4 = (_a = document.querySelector(".highlights-carousel")) == null ? void 0 : _a.contains(e3);
        !t4 && _2.current.slickSliderAutoPlayStatus() && ((_b = _2.current) == null ? void 0 : _b.slickSliderPlay());
      }, children: r.jsx(F, { ...E2, children: t3.map((e3, t4) => {
        const { id: a3, title: n3, sub_title: o3, image: l2, cta: s3, description: c3 } = e3 || {}, { deeplink: d3 } = s3 || {};
        return r.jsxs(ze, { deeplink: d3, className: "cover-screen", onClick: () => i2(e3, t4), children: [r.jsx(Ye, { title: n3, sub_title: o3, cta: s3, description: c3, index: t4, getCurrentSlideIndex: x2, changeHighlightFocusVisibility: h2, highlightFocusVisibility: p2, shouldAddSkipContentId: u2 }), r.jsxs(L, { className: "imageHolder adjust-overlay cover-screen", ariaHidden: true, children: [r.jsx(L, { className: "bg-overlay adjust-overlay cover-screen" }), r.jsx(G, { image: l2, fallBackImage: M, objectFit: "cover", className: "cover-screen size-adjust", loading: "eager" })] })] }, a3);
      }) }) });
    }, qe = i.div.withConfig({ componentId: "sc-4fa18d7e-0" })(["height:", ";margin-bottom:20px;.arrow{position:absolute;top:50%;transform:translateY(-50%);opacity:0;transition:opacity 0.25s ease-out;width:55px;height:170px;justify-content:center;background:rgba(30,30,30,0.8);}&:hover{.arrow{opacity:1;}}@media (max-width:1200px){height:50vw;}@media (max-width:", "px){height:58vw;.arrow{width:40px;}}@media (max-width:", "px){height:400px;}"], v(80, T.WEB, "vw"), g.tabletLandscape, g.tabletPortrait), Ue = i.section.withConfig({ componentId: "sc-4fa18d7e-1" })(["height:", "px;"], a), Ke = () => r.jsx(V, { children: r.jsxs(z, { children: [r.jsx(W, { wrapperClassName: "highlight-wrapper-shimmer-subtitle", className: "highlight-shimmer-subtitle" }), r.jsx(W, { wrapperClassName: "highlight-wrapper-shimmer-title", className: "highlight-shimmer-title" }), Y.map((e2, t3) => r.jsx(W, { wrapperClassName: "description-wrapper-line", className: e2 }, t3)), r.jsx($, { children: r.jsx(W, { wrapperClassName: "highlight-action-button-wrapper", className: "highlight-action-button" }) })] }) }), Xe = (e2) => {
      const t3 = { ...e2, event_action: x.CAMPAIGN_IMPRESSIONS, category: u.CATEGORIES.BANNER_CAMPAIGNS };
      p(t3);
    }, Je = (e2) => {
      const t3 = n(), i2 = q(), a2 = o((e3) => e3.cmsTranslation), s2 = o((e3) => e3.cmsConfiguration), c2 = o((e3) => e3.highlights), { component: { id: d2, title: g2 }, shouldAddSkipContentId: h2, onHighlightClick: f2 } = e2, { loading: _2, data: b2, error: E2 } = c2, y2 = a2.data.tvCore, I2 = U(y2 == null ? void 0 : y2.core, "genericErrorWeb"), C2 = o((e3) => e3.category), { selectedCategory: w2 } = C2, v2 = { event_value: w2 && w2.title, navigation_id: d2, navigation_type: m.HIGHLIGHTS, navigation_name: g2 }, [k2, T2] = l.useState(false), [S2, A2] = l.useState({ isHighlightVisible: false, isArrowClicked: false }), H2 = l.useRef(null), { highlightCarouselLabel: j2, carouselStop: R2, carouselPlay: O2, carouselPagination: P2 } = K({ translationKey: ["highlightCarouselLabel", "carouselStop", "carouselPlay", "carouselPagination"], tvCoreTranslations: y2 }), D2 = l.useRef(0), F2 = l.useRef(false), G2 = (e3) => {
        A2({ isHighlightVisible: false, isArrowClicked: false }), Be({ scroll_type: ie(e3), ...v2 });
      }, M2 = { ...Z, autoplaySpeed: s2.data.modules.home.highlight.autoSwipeInterval, dots: !!(b2 == null ? void 0 : b2.length), infinite: k2, customPaging: (e3, t4) => r.jsx("button", { id: `pagination-${e3}`, "aria-label": `${P2} ${e3 + 1}`, "aria-selected": !(t4 !== e3), className: "highlight-thumb", role: N.TAB }), onSwipe: G2, dotsClick: G2, afterChange: (e3, t4) => {
        var _a, _b;
        (b2 == null ? void 0 : b2.length) !== e3 + 1 || k2 || T2(true);
        const i3 = document.activeElement;
        (document.querySelector(".highlights-carousel").contains(i3) || H2.current) && ((_b = (_a = t4 == null ? void 0 : t4.current) == null ? void 0 : _a.querySelector(".slick-slide.slick-current .slide-main-container")) == null ? void 0 : _b.focus(), H2.current = false);
        const a3 = b2 == null ? void 0 : b2[e3];
        (a3 == null ? void 0 : a3.campaignData) && Xe({ campaign_id: a3.campaignData.campaignId, campaign_name: a3.campaignData.campaignName, campaign_title: a3.title, campaign_subtitle: a3.sub_title, campaign_description: a3.description, carousel_element_sequence: e3 + 1, screen_name: w2 == null ? void 0 : w2.title });
      }, beforeChange: (e3, t4, i3) => {
        var _a, _b;
        const a3 = document.activeElement;
        document.querySelector(".highlights-carousel").contains(a3) && (H2.current = true, (_b = (_a = i3 == null ? void 0 : i3.current) == null ? void 0 : _a.querySelector(".slick-slide.slick-current .slide-main-container")) == null ? void 0 : _b.focus()), D2.current = t4;
      }, pauseOnFocus: false, pauseOnHover: true }, V2 = (e3) => {
        var _a, _b;
        const { target: t4, keyCode: i3 } = e3 || {};
        B.TAB === i3 && (((_a = t4 == null ? void 0 : t4.classList) == null ? void 0 : _a.contains("my-profile-btn")) || ((_b = t4 == null ? void 0 : t4.classList) == null ? void 0 : _b.contains("header-login-btn"))) && A2({ isHighlightVisible: true, isArrowClicked: false });
      };
      l.useEffect(() => (X(window, "keydown", V2), () => {
        J(window, "keydown", V2);
      }), []), l.useEffect(() => {
        if (b2 == null ? void 0 : b2.length) {
          const e3 = b2[D2.current], t4 = !!(e3 == null ? void 0 : e3.campaignData);
          t4 !== F2.current && t4 && Xe({ campaign_id: e3.campaignData.campaignId, campaign_name: e3.campaignData.campaignName, campaign_title: e3.title, campaign_subtitle: e3.sub_title, campaign_description: e3.description, carousel_element_sequence: D2.current + 1, screen_name: w2 == null ? void 0 : w2.title }), F2.current = t4;
        }
      }, [b2]), l.useEffect(() => (d2 && t3(Q.fetchComponentHighlights(d2, w2 == null ? void 0 : w2.title)), () => {
        t3(Q.clearHighlights());
      }), [d2]);
      const z2 = { data: b2, onHighlightClick: (e3, t4) => {
        ae(`${w2.title}:${ne.HIGHTLIGHTS}`);
        const { id: a3, title: n2, cta: o2 } = e3 || {}, { deeplink: l2 } = o2 || {};
        Fe({ item_id: a3, item_name: n2, deeplink: l2, ...v2 }), e3.campaignData && ((e4) => {
          const t5 = { ...e4, event_action: x.CAMPAIGN_CLICKED, category: u.CATEGORIES.BANNER_CAMPAIGNS };
          p(t5);
        })({ campaign_id: e3.campaignData.campaignId, campaign_name: e3.campaignData.campaignName, campaign_title: e3.title, campaign_subtitle: e3.sub_title, campaign_description: e3.description, screen_name: w2 == null ? void 0 : w2.title, carousel_element_sequence: t4 + 1, label_str: e3.campaignData.ctaTitle }), f2 && f2(e3), l2 && oe({ deeplink: l2, navigate: i2 });
      }, sliderSettings: M2, alwaysShowArrows: !!((b2 == null ? void 0 : b2.length) > 1), onPreviousArrowHover: () => {
        !k2 && T2(true);
      }, nextArrowClickHandler: () => {
        A2({ isHighlightVisible: false, isArrowClicked: true });
      }, prevArrowClickHandler: () => {
        A2({ isHighlightVisible: false, isArrowClicked: true });
      }, highlightFocusVisibility: S2, changeHighlightFocusVisibility: (e3) => {
        e3 && A2((t4) => ({ ...t4, ...e3 }));
      }, translations: { carouselStop: R2, carouselPlay: O2 }, role: N.ROLE_REGION, ariaLabel: j2, shouldAddSkipContentId: h2 };
      return r.jsxs(r.Fragment, { children: [(_2 || E2 || b2 && b2.length > 0) && r.jsxs(qe, { "data-testid": "highlights-section", children: [_2 && r.jsx(Ke, {}), b2 && b2.length && r.jsx($e, { ...z2 }), E2 && r.jsx(L, { className: "loader", id: "highlight-error", children: r.jsx(ee, { message: te(E2, I2), retryHandler: () => {
        t3(Q.fetchComponentHighlights(d2));
      } }) })] }), !_2 && !E2 && (!b2 || b2 && 0 === b2.length) && r.jsx(Ue, { "data-testid": "empty-highlight-space" })] });
    }, Qe = (e2, t3, i2) => {
      e2[t3][i2] = /* @__PURE__ */ new Date(), de(re, JSON.stringify(e2));
    }, Ze = { components_to_load: 0, components_loaded: 0, page_id: "", is_page_API_fails: false, offset: 0 }, et = (e2) => {
      e2 = { ...Ze, ...e2 };
      const t3 = { ...e2, event_action: x.PAGE_LOADED, category: u.CATEGORIES.HOME };
      p(t3);
    };
    e("Component", () => {
      var _a, _b, _c, _d;
      const e2 = n(), i2 = q(), a2 = pe(), s2 = o((e3) => e3.category), c2 = o((e3) => e3.home), d2 = o((e3) => e3.cmsTranslation), g2 = o((e3) => e3.homeRail), h2 = o((e3) => e3.highlights), f2 = o((e3) => e3.securitySettings), b2 = o((e3) => e3.parentalSettings), E2 = o((e3) => e3.lockState), { hasAssetsData: y2, railsList: I2, allRailsLoaded: w2 } = g2 || {}, { data: v2, loading: k2, error: T2 } = h2, { data: S2, error: A2, loading: H2, nextOffset: N2 } = c2 || {}, j2 = S2 && S2.length || 0, { selectedCategory: O2, selectedCategoryId: P2, defaultCategoryId: D2 } = s2, B2 = (S2 || []).find((e3) => e3.template_id === C.HIGHLIGHT), F2 = Ge(S2), G2 = o((e3) => e3.login), { isLoggedIn: M2 } = G2, V2 = o((e3) => e3.cmsConfiguration), { topMenuPageSize: z2 = 10 } = V2.data.modules.home || {}, W2 = l.useRef(null), [Y2, $2] = l.useState(true), [K2, X2] = l.useState(me.POINT_EIGHT), [J2, Q2] = l.useState(C.INITIAL_RETRY_VALUE), [Z2, te2] = l.useState(N2), { handleFooter: ie2, isFooterEnable: ae2 } = He(H2), ne2 = l.useRef(false), oe2 = (_b = (_a = V2.data) == null ? void 0 : _a.modules) == null ? void 0 : _b.settings;
      (() => {
        var _a2;
        const e3 = n(), t3 = o((e4) => e4.cmsConfiguration), i3 = o((e4) => e4.login), a3 = o((e4) => e4.category), s3 = o((e4) => e4.bannerCampaigns), r2 = o((e4) => e4.highlights), { selectedCategoryId: c3 } = a3, { endpoint: d3, polling: g3 } = ((_a2 = t3 == null ? void 0 : t3.data) == null ? void 0 : _a2.gdc) || {}, { campaignUrl: h3 } = d3 || {}, { intervalSeconds: p2 } = (g3 == null ? void 0 : g3.bannerCampaign) || {}, { isLoggedIn: m2 } = i3, { loading: u2, delayCampaignPolling: x2 } = s3, { data: f3 } = r2, _2 = l.useRef(null);
        l.useEffect(() => {
          if (m2 && !x2 && p2 && h3 && (!f3 || (f3 == null ? void 0 : f3.length))) return _2.current && clearInterval(_2.current), u2 || e3(ge.fetchBannerCampaigns(true)), _2.current = setInterval(() => {
            document.visibilityState === he.VISIBLE && e3(ge.fetchBannerCampaigns());
          }, 1e3 * p2), () => {
            clearInterval(_2.current);
          };
        }, [m2, c3, x2]), l.useEffect(() => {
          f3 && !(f3 == null ? void 0 : f3.length) && clearInterval(_2.current);
        }, [f3]);
      })(), l.useEffect(() => {
        e2(ue.setSeoTags(O2 ? Ce(O2, { isRootUrl: a2.pathname === we.HOME, isCanonicalUrl: P2 === D2 }) : {}));
      }, [a2, O2]), l.useEffect(() => {
        ie2(!H2);
      }, [ae2]), l.useEffect(() => () => {
        e2(xe.clearComponents()), ne2.current || e2(ge.clearBannerCampaigns());
      }, []), l.useEffect(() => {
        if (P2 && ($2(true), e2(xe.clearComponents()), O2 && (!O2.is_adult || O2.is_adult && fe(oe2, f2, E2)))) {
          e2(xe.loadComponentsAction({ categoryId: P2, pageSize: z2, offset: 0, isLoggedIn: M2, selectedCategoryTitle: O2 == null ? void 0 : O2.title })), te2(0);
          const { id: t3, title: i3 = "" } = O2;
          ((e3) => {
            const { navigation_id: t4, navigation_name: i4 } = e3, a3 = { ...e3, category: u.CATEGORIES.HOME, event_action: x.SCREEN_VIEWED, label_str: u.LABEL_STR.HOME, navigation_type: m.TOP_MENU };
            le(`${t4}`, `${a3.label_str}${_}${i4}`), p(a3);
          })({ event_value: i3, navigation_id: t3, navigation_name: i3 });
        }
      }, [P2]), l.useEffect(() => {
        -1 === N2 && $2(false);
      }, [N2]), l.useEffect(() => {
        S2 && J2 !== C.INITIAL_RETRY_VALUE && Q2(C.INITIAL_RETRY_VALUE);
      }, [S2]), l.useEffect(() => {
        A2 && J2 < _e && (Q2(J2 + 1), X2(me.TWO));
      }, [A2]), l.useEffect(() => {
        if (S2 && !A2 && !H2 && P2) {
          if ((!k2 || !B2) && (I2 == null ? void 0 : I2.length) >= Z2 && w2) {
            const e3 = ((e4, t3) => {
              const i3 = JSON.parse(se(re)) || {};
              if (i3 && i3[t3] && i3[t3][e4]) {
                const a3 = i3[t3][e4];
                return (/* @__PURE__ */ new Date()).getTime() - new Date(a3).getTime() > ce && (i3[t3][e4] = /* @__PURE__ */ new Date(), de(re, JSON.stringify(i3)), true);
              }
              return i3[t3] || (i3[t3] = {}), Qe(i3, t3, e4), true;
            })(Z2, P2);
            if (e3) {
              let e4 = 0;
              const t3 = B2 && 0 === Z2 ? 1 : 0, i3 = S2.slice(Z2, Z2 + z2), a3 = Ge(i3), n2 = a3.map((e5) => e5.id), o2 = i3.length - (t3 + a3.length);
              !T2 && t3 && (e4 += 1), I2.length && (e4 += I2.filter((e5) => n2.includes(e5.id) && !e5.error).length), e4 += o2, et({ components_to_load: i3.length, components_loaded: e4, is_page_API_fails: false, page_id: P2, offset: Z2 });
            }
          }
        } else A2 && !H2 && et({ is_page_API_fails: true, page_id: P2, offset: Z2, components_to_load: null, components_loaded: null });
      }, [S2, A2, H2, P2, k2, T2, I2, w2]), l.useEffect(() => {
        if (M2) {
          const e3 = be({ is_adult: O2 == null ? void 0 : O2.is_adult, ratings: null, age_rating: ve }, f2, b2, E2);
          e3.lock && Ee(e3, { onModalClose: () => {
            i2(we.HOME, { replace: true });
          } }, { redirectToHome: true, navigate: i2 });
        }
      }, [E2, M2]);
      const Te2 = () => {
        -1 !== N2 && (e2(xe.loadComponentsAction({ categoryId: P2, pageSize: z2, offset: N2, isLoggedIn: M2 })), te2(N2));
      }, Se2 = () => !!(null !== y2 && false === y2 || 0 === (F2 == null ? void 0 : F2.length) || !(I2 == null ? void 0 : I2.length) && w2), Ae2 = !((F2 == null ? void 0 : F2.length) || !B2);
      return r.jsxs(t2, { children: [!!j2 && r.jsxs(ye, { dataLength: j2 + J2, next: Te2, hasMore: Y2, loader: r.jsx(r.Fragment, {}), scrollThreshold: K2, onScroll: () => {
        X2(ke(A2, W2, K2));
      }, children: [B2 && r.jsx(Je, { component: B2, shouldAddSkipContentId: Ae2, onHighlightClick: (t3) => {
        t3.campaignData && (ne2.current = true, e2(ge.delayCampaignPolling()));
      } }), !B2 && F2 && F2.length > 0 && r.jsx(Le, {}), r.jsx(Me, {}), r.jsx(L, { ref: W2 })] }), H2 && r.jsx(Re, { className: j2 ? "center-screen" : "center-loader", children: r.jsx(Ie, {}) }), A2 && !j2 && r.jsx(Ne, { children: r.jsx(ee, { message: U((_c = d2.data.tvCore) == null ? void 0 : _c.core, "genericErrorWeb"), retryHandler: () => {
        e2(xe.toggleHomeLoading(true)), Te2();
      } }) }), !A2 && !(H2 || (H2 || 0 !== (S2 == null ? void 0 : S2.length)) && (B2 || F2) && (B2 && (k2 || 0 !== (v2 == null ? void 0 : v2.length)) || !Se2())) && r.jsx(je, { children: r.jsx(R, { text: U((_d = d2.data.tvCore) == null ? void 0 : _d.core, "emptyResponse") }) })] });
    });
  } };
});
