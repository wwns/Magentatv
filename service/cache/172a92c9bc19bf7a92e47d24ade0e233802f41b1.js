import { u as e, N as t, a as i, b as a, r as n, c as o, j as l, d as s, R as r, e as c, S as d, s as g, E as h, f as p, g as u, t as m, h as x, i as f, k as v, l as _, m as b, H as E, n as I, o as w, Z as C, A as y, p as k, q as T, v as S, w as A, x as H, D as N, P as j, y as L, B as R, z as O, K as P, C as D, F as B, G as F, I as G, J as M, L as V, M as z, O as W, Q as Y, T as q, U, V as K, W as X, X as J, Y as Q, _ as Z, $, a0 as ee, a1 as te, a2 as ie, a3 as ae, a4 as ne, a5 as oe, a6 as le, a7 as se, a8 as re, a9 as ce, aa as de, ab as ge, ac as he, ad as pe, ae as ue, af as me, ag as xe, ah as fe, ai as ve, aj as _e, ak as be, al as Ee, am as Ie, an as we, ao as Ce } from "./index-Dm4QOFeS.js";
import { D as ye, H as ke } from "./HomeRail-BytjWXO3.js";
import { R as Te } from "./RecordingsHomeRailModal-CI3SL9gV.js";
import { u as Se } from "./useFooterContext-kGGhyXA5.js";
import "./getNumberOfRailsInRow-BLbdripa.js";
import "./RailsHeader-egY5TIYn.js";
import "./extractEndPointFromDeeplinkQuery-DNVU5mzu.js";
import "./DefaultAssets-Cnzbsyl9.js";
import "./actions-C5sFecxM.js";
import "./getSchedulesRefreshTime-ChvAJdp5.js";
import "./getUpdatedEpgOnNowSchedule-DECLNG8J.js";
import "./mapRecordingsToRail-Cx9qsTzl.js";
const Ae = e.div.withConfig({ componentId: "sc-c624ce6-0" })([""]), He = e.div.withConfig({ componentId: "sc-c624ce6-1" })(["display:flex;justify-content:center;align-items:center;min-height:calc(100vh - 161px);width:100vw;"]), Ne = e(He).withConfig({ componentId: "sc-c624ce6-2" })(["p{font-size:40px;text-align:center;}"]), je = e.div.withConfig({ componentId: "sc-c624ce6-3" })(["height:", "px;"], t), Le = e.div.withConfig({ componentId: "sc-c624ce6-4" })(["&.center-loader{display:flex;justify-content:center;align-items:center;height:100%;}&.center-screen{display:flex;justify-content:center;align-items:center;width:100%;padding:60px 0 100px;}"]), Re = (e2) => {
  const t2 = i(), { rail: r2, eventData: c2, shouldAddSkipContentId: d2 } = e2, { id: g2, is_adult: h2 } = r2 || {}, p2 = a((e3) => e3.allBookmarks), { bookmarks: u2, adultBookmarks: m2 } = p2 || {}, x2 = h2 ? m2 : u2, { data: f2, error: v2 } = x2 || {};
  n.useEffect(() => (t2(o.addRailItem(r2)), () => {
    t2(o.clearHomeRail(g2));
  }), []), n.useEffect(() => {
    _2();
  }, [f2, v2]);
  const _2 = () => {
    t2(f2 ? o.setContinueWatchingData(g2, f2) : v2 ? o.setContinueWatchingError(g2, v2) : o.setContinueWatchingData(g2, []));
  };
  return l.jsx(ye, { rail: r2, retryHandler: () => {
    t2(o.startLoadingHomeRail(g2));
    const e3 = h2 ? s.fetchAdultBookmarks() : s.fetchBookmarks();
    t2(e3);
  }, eventData: c2, appendItemIdInRoute: false, shouldAddSkipContentId: d2 });
}, Oe = e.div.withConfig({ componentId: "sc-9292dd5f-0" })(["padding:", ";@media (max-width:", "px){padding:", ";overflow-x:hidden;}@media (max-width:", "px){padding:", ";}"], r.WEB, c.tabletPortrait, r.TABLET, d, r.MOBILE), Pe = (e2) => {
  const t2 = { ...e2, category: p.CATEGORIES.HOME, event_action: u.RAILS_EXPANDED, label_str: p.LABEL_STR.HOME, navigation_type: h.RAILS };
  g(t2);
}, De = (e2) => {
  const t2 = { navigation_type: h.RAILS, ...e2, category: p.CATEGORIES.HOME, event_action: u.ITEMS_SCROLLED, label_str: p.LABEL_STR.HOME };
  g(t2);
}, Be = (e2) => {
  const t2 = { navigation_type: h.RAILS, ...e2, category: p.CATEGORIES.HOME, event_action: u.CONTENT_CLICKED, label_str: p.LABEL_STR.HOME }, { navigation_type: i2, item_type: a2, item_id: n2, deeplink: o2 } = t2 || {}, { contentLink: l2, contentLinkType: s2 } = ((e3, t3, i3, a3) => e3 === h.HIGHLIGHTS ? { contentLink: a3, contentLinkType: p.CONTENT_LINK_TYPE.PAGE } : t3 === p.ITEM_TYPE.SERIES || t3 === p.ITEM_TYPE.TV_SHOW ? { contentLink: i3, contentLinkType: p.CONTENT_LINK_TYPE.SERIES_ID } : { contentLink: i3, contentLinkType: p.CONTENT_LINK_TYPE.CONTENT_ID })(i2, a2, n2, o2), r2 = { section: "".concat(t2.navigation_type).concat(x).concat(t2.navigation_name), sectionOrder: 1, column: 1, row: 1, contentLink: l2, contentLinkType: s2 };
  m(r2), g(t2);
}, Fe = (e2) => {
  const t2 = f(v.CMS_CONFIGURATION), i2 = f(v.LOGIN);
  return (e2 || []).filter((e3) => {
    var a2, n2, o2;
    return !!_.includes(e3.template_id) && ((null == (a2 = e3.content_details) ? void 0 : a2.tag) !== b.RECORDING || !(!(null == (n2 = null == i2 ? void 0 : i2.data) ? void 0 : n2.is_recording_enabled) || !(null == (o2 = null == t2 ? void 0 : t2.data.modules.menu) ? void 0 : o2.recording.enable)));
  });
}, Ge = () => {
  const e2 = a((e3) => e3.home), t2 = a((e3) => e3.category), i2 = a((e3) => e3.recordingsHomeRailModal), { data: n2 } = e2 || {}, o2 = Fe(n2), { selectedCategory: s2 } = t2 || {}, r2 = s2 && s2.title, { showPopup: c2 } = i2 || {};
  return !!o2 && l.jsxs(Oe, { className: "home-rails-wrapper", children: [o2.map((e3, t3) => {
    const { id: i3, title: a2, template_id: n3, content_details: o3 } = e3 || {}, { end_point: s3 } = o3 || {}, c3 = { scrollEvent: De, contentEvent: Be, railExpandEvent: Pe, extraEventParams: { event_value: r2, navigation_id: i3, navigation_name: a2 } }, d2 = 0 === t3;
    return n3 === E.RAIL && s3 ? l.jsx(ke, { rail: e3, eventData: c3, shouldAddSkipContentId: d2 }, i3) : n3 === E.RAIL_CONTINUE_WATCHING ? l.jsx(Re, { rail: e3, eventData: c3, shouldAddSkipContentId: d2 }, i3) : void 0;
  }), c2 && l.jsx(Te, {})] });
}, Me = e.div.withConfig({ componentId: "sc-8df1d97d-0" })(["width:100%;position:relative;.slick-thumb{margin-left:76px;bottom:90px;position:absolute;li{display:inline-block;margin-right:15px;button{border:1px solid #a4a4a4;padding:5px;background:transparent;border-radius:6px;}}li.slick-active{button{border:1px solid ", ";padding:5px;background:", ";border-radius:10px;}}}.adjust-overlay{position:absolute;left:0;top:0;right:0;bottom:0;}.size-adjust{width:calc(100% - 2px);height:calc(100% - 2px);}@media (max-width:", "px){margin-bottom:20px;.slick-thumb{padding-left:24px;margin-left:15px;bottom:30px;}}"], I.white, I.white, c.tabletPortrait), Ve = e.section.withConfig({ componentId: "sc-8df1d97d-1" })(["position:relative;cursor:", ";background:", ";padding-top:94px;.imageHolder{height:", ";display:flex;justify-content:center;align-items:center;margin-left:20%;width:80%;.bg-overlay{background:linear-gradient(180deg,rgba(25,25,25,0) 38%,", " 97%),linear-gradient(270deg,rgba(25,25,25,0) 48%,", " 97%);z-index:", ";top:0px;}}@media (max-width:1200px){.imageHolder{height:50vw;}}@media (max-width:", "px){.imageHolder{height:58vw;}}@media (max-width:", "px){.imageHolder{height:", ";}}"], (e2) => e2.deeplink ? "pointer" : "initial", I.backgroundColor, w(80, y.WEB, "vw"), I.backgroundColor, I.backgroundColor, C.TWO, c.tabletLandscape, c.mobileLarge, w(100, y.MOBILE, "vw")), ze = e.a.withConfig({ componentId: "sc-315f6bef-0" })(["position:relative;z-index:", ";height:100%;display:block;padding:", ";.slider-content{position:relative;z-index:", ";height:100%;justify-content:flex-end;display:flex;align-items:flex-start;flex-direction:column;width:50%;}&.slide-main-container{&:focus{outline:none;border:", ";}}.empty-div{height:", ";margin-bottom:46px;}p{text-align:left;margin:0;}.cta-btn{margin-bottom:16px;min-width:129px;margin-top:18px;border-radius:4px 0 4px 0;}.details-sub-title{font-size:", ";letter-spacing:2px;line-height:", ";font-family:", ";max-height:64px;overflow:hidden;word-break:break-word;}.details-title{font-size:", ";letter-spacing:0;line-height:", ";margin-top:12px;font-family:", ";max-height:124px;overflow:hidden;word-break:break-word;margin-left:-4px;}.details-description{display:-webkit-box;font-size:", ";font-family:", ";font-weight:400;line-height:", ";overflow:hidden;margin-top:14px;max-height:94px;-webkit-box-orient:vertical;-webkit-line-clamp:3;white-space:pre-wrap;word-break:break-word;}@media (max-width:", "px){.details-sub-title{font-size:", ";line-height:", ";max-height:56px;}.details-title{font-size:", ";line-height:", ";max-height:96px;}.empty-div{height:", ";}.cta-btn{margin-bottom:16px;border-radius:4px 0 4px 0;}}@media (max-width:", "px){padding:", ";.slider-content{padding-top:120px;top:0;bottom:0;height:100%;width:78%;}p{text-align:left;}.details-sub-title{font-size:", ";line-height:", ";}.details-title{font-size:", ";line-height:", ";}.empty-div{height:78px;margin-bottom:30px;}.cta-btn{margin-bottom:16px;border-radius:4px 0 4px 0;}.details-description{font-size:", ";line-height:", ";max-height:76px;}}@media (max-width:", "px){.slider-content{bottom:15px;}.details-sub-title{line-height:", ";font-size:", ";width:60%;}.details-title{font-size:", ";line-height:", ";width:60%;}.details-description{display:none;}}"], C.THREE, r.WEB, C.THREE, (e2) => {
  var t2, i2;
  return true === (null == (t2 = e2.highlightFocusVisibility) ? void 0 : t2.isHighlightVisible) && false === (null == (i2 = e2.highlightFocusVisibility) ? void 0 : i2.isArrowClicked) ? "1px solid ".concat(I.accessibleFocusColor) : "1px transparent";
}, (e2) => e2.ctaTitle ? "92px" : "220px", k.title, T.height32, S.bold, k.FIFTY_SIX, T.SIXTY_TWO, S.regular, k.heading, S.regular, T.TWENTY_SIX, c.tabletLandscape, k.heading, T.height28, k.FORTY, T.height48, (e2) => e2.ctaTitle ? "92px" : "185px", c.tabletPortrait, r.TABLET_OR_MOBILE, k.EIGHTEEN, T.height24, k.FORTY, T.FORTY_FOUR, k.EIGHTEEN, T.TWENTY_TWO, c.mobileLarge, T.height20, k.paragraph, k.largeTitle, T.THIRTY_TW0), We = (e2) => {
  const { title: t2 = "", sub_title: i2 = "", cta: a2, description: n2 = "", index: o2, getCurrentSlideIndex: s2, highlightFocusVisibility: r2, onFocus: c2, onBlur: d2, shouldAddSkipContentId: g2 } = e2 || {}, { title: h2 = "" } = a2 || {}, p2 = !(o2 !== s2);
  return l.jsx(ze, { ctaTitle: h2, tabIndex: p2 ? 0 : null, className: "slide-main-container", role: A.ROLE_OPTION, highlightFocusVisibility: r2, onFocus: c2, onBlur: d2, id: O(g2), children: l.jsx(H, { className: "slider-content", children: l.jsxs(N, { "aria-hidden": "false", children: [l.jsx(j, { className: "details-sub-title", text: i2 }), l.jsx(L, { className: "details-title", text: t2, level: "h2" }), n2 && l.jsx(j, { className: "details-description", text: n2 }), h2 && l.jsx(R, { text: h2, className: "theme-btn cta-btn", onKeyDown: (e3) => {
    const { keyCode: t3, shiftKey: i3 } = e3;
    i3 || t3 !== P.TAB ? i3 && t3 === P.TAB && (null == e3 || e3.preventDefault(), document.querySelector(".highlights-carousel .slick-slide.slick-current.slick-active .slide-main-container").focus()) : (null == e3 || e3.preventDefault(), document.querySelector(".highlights-carousel .slick-thumb button").focus());
  }, tabIndex: p2 ? null : -1 }), l.jsx(N, { className: "empty-div" })] }) }) });
}, Ye = (e2) => {
  const { data: t2, onHighlightClick: i2, sliderSettings: a2, alwaysShowArrows: o2, onPreviousArrowHover: s2, ariaLabel: r2, role: c2, prevArrowClickHandler: d2, nextArrowClickHandler: g2, changeHighlightFocusVisibility: h2, highlightFocusVisibility: p2, translations: u2, shouldAddSkipContentId: m2 } = e2, [x2, f2] = n.useState(0), v2 = n.useRef(null), _2 = n.useRef(null), b2 = { settings: { ...a2 }, itemsLength: t2 && t2.length, alwaysShowArrows: o2, onPreviousArrowHover: s2, setGroupIndex: (e3) => {
    f2(e3);
  }, prevArrowClickHandler: d2, nextArrowClickHandler: g2, changeHighlightFocusVisibility: h2, ref: v2, translations: u2 };
  return l.jsx(Me, { className: "highlights-carousel", "data-testid": "highlights-carousel", "aria-label": r2, role: c2, ref: _2, onFocus: (e3) => {
    var t3;
    const i3 = _2.current, a3 = document.activeElement, n2 = null == (t3 = document.querySelector(".highlights-carousel")) ? void 0 : t3.contains(a3);
    i3.contains(null == e3 ? void 0 : e3.target) && n2 && v2.current.slickSliderPause();
  }, onBlur: () => {
    var e3, t3;
    const i3 = document.activeElement;
    !(null == (e3 = document.querySelector(".highlights-carousel")) ? void 0 : e3.contains(i3)) && v2.current.slickSliderAutoPlayStatus() && (null == (t3 = v2.current) || t3.slickSliderPlay());
  }, children: l.jsx(D, { ...b2, children: t2.map((e3, t3) => {
    const { id: a3, title: n2, sub_title: o3, image: s3, cta: r3, description: c3 } = e3 || {}, { deeplink: d3 } = r3 || {};
    return l.jsxs(Ve, { deeplink: d3, className: "cover-screen", onClick: () => i2(e3, t3), children: [l.jsx(We, { title: n2, sub_title: o3, cta: r3, description: c3, index: t3, getCurrentSlideIndex: x2, changeHighlightFocusVisibility: h2, highlightFocusVisibility: p2, shouldAddSkipContentId: m2 }), l.jsxs(N, { className: "imageHolder adjust-overlay cover-screen", ariaHidden: true, children: [l.jsx(N, { className: "bg-overlay adjust-overlay cover-screen" }), l.jsx(B, { image: s3, fallBackImage: F, objectFit: "cover", className: "cover-screen size-adjust", loading: "eager" })] })] }, a3);
  }) }) });
}, qe = e.div.withConfig({ componentId: "sc-4fa18d7e-0" })(["height:", ";margin-bottom:20px;.arrow{position:absolute;top:50%;transform:translateY(-50%);opacity:0;transition:opacity 0.25s ease-out;width:55px;height:170px;justify-content:center;background:rgba(30,30,30,0.8);}&:hover{.arrow{opacity:1;}}@media (max-width:1200px){height:50vw;}@media (max-width:", "px){height:58vw;.arrow{width:40px;}}@media (max-width:", "px){height:400px;}"], w(80, y.WEB, "vw"), c.tabletLandscape, c.tabletPortrait), Ue = e.section.withConfig({ componentId: "sc-4fa18d7e-1" })(["height:", "px;"], t), Ke = () => l.jsx(G, { children: l.jsxs(M, { children: [l.jsx(V, { wrapperClassName: "highlight-wrapper-shimmer-subtitle", className: "highlight-shimmer-subtitle" }), l.jsx(V, { wrapperClassName: "highlight-wrapper-shimmer-title", className: "highlight-shimmer-title" }), z.map((e2, t2) => l.jsx(V, { wrapperClassName: "description-wrapper-line", className: e2 }, t2)), l.jsx(W, { children: l.jsx(V, { wrapperClassName: "highlight-action-button-wrapper", className: "highlight-action-button" }) })] }) }), Xe = (e2) => {
  const t2 = { ...e2, event_action: u.CAMPAIGN_IMPRESSIONS, category: p.CATEGORIES.BANNER_CAMPAIGNS };
  g(t2);
}, Je = (e2) => {
  const t2 = i(), o2 = Y(), s2 = a((e3) => e3.cmsTranslation), r2 = a((e3) => e3.cmsConfiguration), c2 = a((e3) => e3.highlights), { component: { id: d2, title: m2 }, shouldAddSkipContentId: x2, onHighlightClick: f2 } = e2, { loading: v2, data: _2, error: b2 } = c2, E2 = s2.data.tvCore, I2 = q(null == E2 ? void 0 : E2.core, "genericErrorWeb"), w2 = a((e3) => e3.category), { selectedCategory: C2 } = w2, y2 = { event_value: C2 && C2.title, navigation_id: d2, navigation_type: h.HIGHLIGHTS, navigation_name: m2 }, [k2, T2] = n.useState(false), [S2, H2] = n.useState({ isHighlightVisible: false, isArrowClicked: false }), j2 = n.useRef(null), { highlightCarouselLabel: L2, carouselStop: R2, carouselPlay: O2, carouselPagination: D2 } = U({ translationKey: ["highlightCarouselLabel", "carouselStop", "carouselPlay", "carouselPagination"], tvCoreTranslations: E2 }), B2 = n.useRef(0), F2 = n.useRef(false), G2 = (e3) => {
    H2({ isHighlightVisible: false, isArrowClicked: false }), De({ scroll_type: ee(e3), ...y2 });
  }, M2 = { ...Q, autoplaySpeed: r2.data.modules.home.highlight.autoSwipeInterval, dots: !!(null == _2 ? void 0 : _2.length), infinite: k2, customPaging: (e3, t3) => l.jsx("button", { id: "pagination-".concat(e3), "aria-label": "".concat(D2, " ").concat(e3 + 1), "aria-selected": !(t3 !== e3), className: "highlight-thumb", role: A.TAB }), onSwipe: G2, dotsClick: G2, afterChange: (e3, t3) => {
    var i2, a2;
    (null == _2 ? void 0 : _2.length) !== e3 + 1 || k2 || T2(true);
    const n2 = document.activeElement;
    (document.querySelector(".highlights-carousel").contains(n2) || j2.current) && (null == (a2 = null == (i2 = null == t3 ? void 0 : t3.current) ? void 0 : i2.querySelector(".slick-slide.slick-current .slide-main-container")) || a2.focus(), j2.current = false);
    const o3 = null == _2 ? void 0 : _2[e3];
    (null == o3 ? void 0 : o3.campaignData) && Xe({ campaign_id: o3.campaignData.campaignId, campaign_name: o3.campaignData.campaignName, campaign_title: o3.title, campaign_subtitle: o3.sub_title, campaign_description: o3.description, carousel_element_sequence: e3 + 1, screen_name: null == C2 ? void 0 : C2.title });
  }, beforeChange: (e3, t3, i2) => {
    var a2, n2;
    const o3 = document.activeElement;
    document.querySelector(".highlights-carousel").contains(o3) && (j2.current = true, null == (n2 = null == (a2 = null == i2 ? void 0 : i2.current) ? void 0 : a2.querySelector(".slick-slide.slick-current .slide-main-container")) || n2.focus()), B2.current = t3;
  }, pauseOnFocus: false, pauseOnHover: true }, V2 = (e3) => {
    var t3, i2;
    const { target: a2, keyCode: n2 } = e3 || {};
    P.TAB === n2 && ((null == (t3 = null == a2 ? void 0 : a2.classList) ? void 0 : t3.contains("my-profile-btn")) || (null == (i2 = null == a2 ? void 0 : a2.classList) ? void 0 : i2.contains("header-login-btn"))) && H2({ isHighlightVisible: true, isArrowClicked: false });
  };
  n.useEffect(() => (K(window, "keydown", V2), () => {
    X(window, "keydown", V2);
  }), []), n.useEffect(() => {
    if (null == _2 ? void 0 : _2.length) {
      const e3 = _2[B2.current], t3 = !!(null == e3 ? void 0 : e3.campaignData);
      t3 !== F2.current && t3 && Xe({ campaign_id: e3.campaignData.campaignId, campaign_name: e3.campaignData.campaignName, campaign_title: e3.title, campaign_subtitle: e3.sub_title, campaign_description: e3.description, carousel_element_sequence: B2.current + 1, screen_name: null == C2 ? void 0 : C2.title }), F2.current = t3;
    }
  }, [_2]), n.useEffect(() => (d2 && t2(J.fetchComponentHighlights(d2, null == C2 ? void 0 : C2.title)), () => {
    t2(J.clearHighlights());
  }), [d2]);
  const z2 = { data: _2, onHighlightClick: (e3, t3) => {
    te("".concat(C2.title, ":").concat(ie.HIGHTLIGHTS));
    const { id: i2, title: a2, cta: n2 } = e3 || {}, { deeplink: l2 } = n2 || {};
    Be({ item_id: i2, item_name: a2, deeplink: l2, ...y2 }), e3.campaignData && ((e4) => {
      const t4 = { ...e4, event_action: u.CAMPAIGN_CLICKED, category: p.CATEGORIES.BANNER_CAMPAIGNS };
      g(t4);
    })({ campaign_id: e3.campaignData.campaignId, campaign_name: e3.campaignData.campaignName, campaign_title: e3.title, campaign_subtitle: e3.sub_title, campaign_description: e3.description, screen_name: null == C2 ? void 0 : C2.title, carousel_element_sequence: t3 + 1, label_str: e3.campaignData.ctaTitle }), f2 && f2(e3), l2 && ae({ deeplink: l2, navigate: o2 });
  }, sliderSettings: M2, alwaysShowArrows: !!((null == _2 ? void 0 : _2.length) > 1), onPreviousArrowHover: () => {
    !k2 && T2(true);
  }, nextArrowClickHandler: () => {
    H2({ isHighlightVisible: false, isArrowClicked: true });
  }, prevArrowClickHandler: () => {
    H2({ isHighlightVisible: false, isArrowClicked: true });
  }, highlightFocusVisibility: S2, changeHighlightFocusVisibility: (e3) => {
    e3 && H2((t3) => ({ ...t3, ...e3 }));
  }, translations: { carouselStop: R2, carouselPlay: O2 }, role: A.ROLE_REGION, ariaLabel: L2, shouldAddSkipContentId: x2 };
  return l.jsxs(l.Fragment, { children: [(v2 || b2 || _2 && _2.length > 0) && l.jsxs(qe, { "data-testid": "highlights-section", children: [v2 && l.jsx(Ke, {}), _2 && _2.length && l.jsx(Ye, { ...z2 }), b2 && l.jsx(N, { className: "loader", id: "highlight-error", children: l.jsx(Z, { message: $(b2, I2), retryHandler: () => {
    t2(J.fetchComponentHighlights(d2));
  } }) })] }), !v2 && !b2 && (!_2 || _2 && 0 === _2.length) && l.jsx(Ue, { "data-testid": "empty-highlight-space" })] });
}, Qe = (e2, t2, i2) => {
  e2[t2][i2] = /* @__PURE__ */ new Date(), re(le, JSON.stringify(e2));
}, Ze = { components_to_load: 0, components_loaded: 0, page_id: "", is_page_API_fails: false, offset: 0 }, $e = (e2) => {
  e2 = { ...Ze, ...e2 };
  const t2 = { ...e2, event_action: u.PAGE_LOADED, category: p.CATEGORIES.HOME };
  g(t2);
}, et = () => {
  var e2, t2, o2, s2;
  const r2 = i(), c2 = Y(), d2 = ge(), m2 = a((e3) => e3.category), f2 = a((e3) => e3.home), v2 = a((e3) => e3.cmsTranslation), _2 = a((e3) => e3.homeRail), b2 = a((e3) => e3.highlights), I2 = a((e3) => e3.securitySettings), w2 = a((e3) => e3.parentalSettings), C2 = a((e3) => e3.lockState), { hasAssetsData: y2, railsList: k2, allRailsLoaded: T2 } = _2 || {}, { data: S2, loading: A2, error: H2 } = b2, { data: L2, error: R2, loading: O2, nextOffset: P2 } = f2 || {}, D2 = L2 && L2.length || 0, { selectedCategory: B2, selectedCategoryId: F2, defaultCategoryId: G2 } = m2, M2 = (L2 || []).find((e3) => e3.template_id === E.HIGHLIGHT), V2 = Fe(L2), z2 = a((e3) => e3.login), { isLoggedIn: W2 } = z2, U2 = a((e3) => e3.cmsConfiguration), { topMenuPageSize: K2 = 10 } = U2.data.modules.home || {}, X2 = n.useRef(null), [J2, Q2] = n.useState(true), [$2, ee2] = n.useState(he.POINT_EIGHT), [te2, ie2] = n.useState(E.INITIAL_RETRY_VALUE), [ae2, ye2] = n.useState(P2), { handleFooter: ke2, isFooterEnable: Te2 } = Se(O2), Re2 = n.useRef(false), Oe2 = null == (t2 = null == (e2 = U2.data) ? void 0 : e2.modules) ? void 0 : t2.settings;
  (() => {
    var e3;
    const t3 = i(), o3 = a((e4) => e4.cmsConfiguration), l2 = a((e4) => e4.login), s3 = a((e4) => e4.category), r3 = a((e4) => e4.bannerCampaigns), c3 = a((e4) => e4.highlights), { selectedCategoryId: d3 } = s3, { endpoint: g2, polling: h2 } = (null == (e3 = null == o3 ? void 0 : o3.data) ? void 0 : e3.gdc) || {}, { campaignUrl: p2 } = g2 || {}, { intervalSeconds: u2 } = (null == h2 ? void 0 : h2.bannerCampaign) || {}, { isLoggedIn: m3 } = l2, { loading: x2, delayCampaignPolling: f3 } = r3, { data: v3 } = c3, _3 = n.useRef(null);
    n.useEffect(() => {
      if (m3 && !f3 && u2 && p2 && (!v3 || (null == v3 ? void 0 : v3.length))) return _3.current && clearInterval(_3.current), x2 || t3(ce.fetchBannerCampaigns(true)), _3.current = setInterval(() => {
        document.visibilityState === de.VISIBLE && t3(ce.fetchBannerCampaigns());
      }, 1e3 * u2), () => {
        clearInterval(_3.current);
      };
    }, [m3, d3, f3]), n.useEffect(() => {
      v3 && !(null == v3 ? void 0 : v3.length) && clearInterval(_3.current);
    }, [v3]);
  })(), n.useEffect(() => {
    r2(pe.setSeoTags(B2 ? Ee(B2, { isRootUrl: d2.pathname === Ie.HOME, isCanonicalUrl: F2 === G2 }) : {}));
  }, [d2, B2]), n.useEffect(() => {
    ke2(!O2);
  }, [Te2]), n.useEffect(() => () => {
    r2(ue.clearComponents()), Re2.current || r2(ce.clearBannerCampaigns());
  }, []), n.useEffect(() => {
    if (F2 && (Q2(true), r2(ue.clearComponents()), B2 && (!B2.is_adult || B2.is_adult && me(Oe2, I2, C2)))) {
      r2(ue.loadComponentsAction({ categoryId: F2, pageSize: K2, offset: 0, isLoggedIn: W2, selectedCategoryTitle: null == B2 ? void 0 : B2.title })), ye2(0);
      const { id: e3, title: t3 = "" } = B2;
      ((e4) => {
        const { navigation_id: t4, navigation_name: i2 } = e4, a2 = { ...e4, category: p.CATEGORIES.HOME, event_action: u.SCREEN_VIEWED, label_str: p.LABEL_STR.HOME, navigation_type: h.TOP_MENU };
        ne("".concat(t4), "".concat(a2.label_str).concat(x).concat(i2)), g(a2);
      })({ event_value: t3, navigation_id: e3, navigation_name: t3 });
    }
  }, [F2]), n.useEffect(() => {
    -1 === P2 && Q2(false);
  }, [P2]), n.useEffect(() => {
    L2 && te2 !== E.INITIAL_RETRY_VALUE && ie2(E.INITIAL_RETRY_VALUE);
  }, [L2]), n.useEffect(() => {
    R2 && te2 < xe && (ie2(te2 + 1), ee2(he.TWO));
  }, [R2]), n.useEffect(() => {
    if (L2 && !R2 && !O2 && F2) {
      if ((!A2 || !M2) && (null == k2 ? void 0 : k2.length) >= ae2 && T2) {
        const e3 = ((e4, t3) => {
          const i2 = JSON.parse(oe(le)) || {};
          if (i2 && i2[t3] && i2[t3][e4]) {
            const a2 = i2[t3][e4];
            return (/* @__PURE__ */ new Date()).getTime() - new Date(a2).getTime() > se && (i2[t3][e4] = /* @__PURE__ */ new Date(), re(le, JSON.stringify(i2)), true);
          }
          return i2[t3] || (i2[t3] = {}), Qe(i2, t3, e4), true;
        })(ae2, F2);
        if (e3) {
          let e4 = 0;
          const t3 = M2 && 0 === ae2 ? 1 : 0, i2 = L2.slice(ae2, ae2 + K2), a2 = Fe(i2), n2 = a2.map((e5) => e5.id), o3 = i2.length - (t3 + a2.length);
          if (!H2 && t3 && (e4 += 1), k2.length) {
            e4 += k2.filter((e5) => n2.includes(e5.id) && !e5.error).length;
          }
          e4 += o3, $e({ components_to_load: i2.length, components_loaded: e4, is_page_API_fails: false, page_id: F2, offset: ae2 });
        }
      }
    } else R2 && !O2 && $e({ is_page_API_fails: true, page_id: F2, offset: ae2, components_to_load: null, components_loaded: null });
  }, [L2, R2, O2, F2, A2, H2, k2, T2]), n.useEffect(() => {
    if (W2) {
      const e3 = fe({ is_adult: null == B2 ? void 0 : B2.is_adult, ratings: null, age_rating: we }, I2, w2, C2);
      if (e3.lock) {
        ve(e3, { onModalClose: () => {
          c2(Ie.HOME, { replace: true });
        } }, { redirectToHome: true, navigate: c2 });
      }
    }
  }, [C2, W2]);
  const Pe2 = () => {
    -1 !== P2 && (r2(ue.loadComponentsAction({ categoryId: F2, pageSize: K2, offset: P2, isLoggedIn: W2 })), ye2(P2));
  }, De2 = () => !!(null !== y2 && false === y2 || 0 === (null == V2 ? void 0 : V2.length) || !(null == k2 ? void 0 : k2.length) && T2), Be2 = !((null == V2 ? void 0 : V2.length) || !M2);
  return l.jsxs(Ae, { children: [!!D2 && l.jsxs(_e, { dataLength: D2 + te2, next: Pe2, hasMore: J2, loader: l.jsx(l.Fragment, {}), scrollThreshold: $2, onScroll: () => {
    ee2(Ce(R2, X2, $2));
  }, children: [M2 && l.jsx(Je, { component: M2, shouldAddSkipContentId: Be2, onHighlightClick: (e3) => {
    e3.campaignData && (Re2.current = true, r2(ce.delayCampaignPolling()));
  } }), !M2 && V2 && V2.length > 0 && l.jsx(je, {}), l.jsx(Ge, {}), l.jsx(N, { ref: X2 })] }), O2 && l.jsx(Le, { className: D2 ? "center-screen" : "center-loader", children: l.jsx(be, {}) }), R2 && !D2 && l.jsx(He, { children: l.jsx(Z, { message: q(null == (o2 = v2.data.tvCore) ? void 0 : o2.core, "genericErrorWeb"), retryHandler: () => {
    r2(ue.toggleHomeLoading(true)), Pe2();
  } }) }), !R2 && !(O2 || (O2 || 0 !== (null == L2 ? void 0 : L2.length)) && (M2 || V2) && (M2 && (A2 || 0 !== (null == S2 ? void 0 : S2.length)) || !De2())) && l.jsx(Ne, { children: l.jsx(j, { text: q(null == (s2 = v2.data.tvCore) ? void 0 : s2.core, "emptyResponse") }) })] });
};
export { et as Component };
