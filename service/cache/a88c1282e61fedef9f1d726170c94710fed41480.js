import { u as e, R as a, e as i, S as s, cc as t, Z as n, n as r, cd as o, eL as d, p as l, q as c, j as m, eM as g, D as p, L as h, eN as x, b as f, F as u, c5 as I, cg as j, y as b, P as w, c_ as T, eO as E, eP as v, a as _, ab as L, T as N, r as B, eQ as R, ac as A, eR as O, ag as P, aj as S, cU as C, _ as H, $ as M, ao as z, cW as W, cM as k, eS as y, ch as D, ad as F } from "./index-Dm4QOFeS.js";
import { B as U } from "./Back-CV99xwKH.js";
const Y = e.div.withConfig({ componentId: "sc-e5aa18a4-0" })(["padding:", ";overflow:visible;@media (max-width:", "px){padding:", ";}@media (max-width:", "px){padding:", ";}"], a.WEB, i.tabletPortrait, a.TABLET, s, a.MOBILE), G = e.div.withConfig({ componentId: "sc-9bae504f-0" })(["position:relative;margin:", ";.blur-bg{width:100%;&::before{background:url(", ") no-repeat;background-size:cover;content:'';position:absolute;top:0;right:0;bottom:0;left:0;filter:blur(60px);z-index:", ";}}@media (max-width:", "px){margin:", ";}@media (max-width:", "px){margin:", ";}.grid-image-load{position:relative;background:", ";border-radius:", ";display:inline-block;overflow:hidden;width:", ";height:", ";flex-shrink:0;@media (max-width:", "px){width:", ";height:", ";}@media (max-width:", "px){width:", ";height:", ";}}"], t.WEB, (e2) => e2.backgroundImg, n.MINUS_ONE, i.tabletPortrait, t.TABLET, s, t.MOBILE, r.backgroundColor, o.BORDER_RADIUS, d.DESKTOP_WIDTH, d.DESKTOP_HEIGHT, i.tabletPortrait, d.TABLET_WIDTH, d.TABLET_HEIGHT, i.mobileLarge, d.MOBILE_WIDTH, d.MOBILE_HEIGHT), V = e.div.withConfig({ componentId: "sc-9bae504f-1" })(["width:100%;.spacing{padding-top:9.44vw;}.arrow-img{padding:", ";margin-bottom:20px;}@media (max-width:", "px){.arrow-img{padding:", ";}}@media (max-width:", "px){.arrow-img{padding:", ";}}@media (max-width:", "px){.spacing{padding-top:15.44vw;}}@media (max-width:", "px){.spacing{padding-top:29.44vw;}}"], a.WEB, i.tabletPortrait, a.TABLET, s, a.MOBILE, i.tabletLandscape, i.mobile499), K = e.div.withConfig({ componentId: "sc-9bae504f-2" })(["display:flex;padding:", ";.grid-image{position:absolute;top:0;left:0;width:100%;height:100%;object-fit:initial;}@media (max-width:", "px){flex-direction:column;align-items:center;padding:", ";}@media (max-width:", "px){padding:", ";}"], a.WEB, i.tabletPortrait, a.TABLET, s, a.MOBILE), X = e.div.withConfig({ componentId: "sc-9bae504f-3" })(["display:flex;justify-content:flex-end;flex-direction:column;margin-left:32px;text-transform:capitalize;.person-name{font-size:", ";line-height:", ";font-weight:400;}.role-name{font-size:", ";line-height:", ";opacity:0.6;}@media (max-width:", "px){margin-left:0;text-align:center;.person-name{font-size:", ";line-height:", ";margin-top:24px;}.role-name{font-size:", ";line-height:", ";margin-top:16px;}}@media (max-width:", "px){.person-name{font-size:", ";line-height:", ";}}"], l.FIFTY_SIX, c.SIXTY_TWO, l.heading, c.height28, i.tabletPortrait, l.FORTY, c.height40, l.subHeading, c.height24, i.mobileLarge, l.largeTitle, c.height28), Z = () => m.jsxs(g, { children: [m.jsx(p, { className: "grid-image-load", children: m.jsx(h, { ...x }) }), m.jsxs(X, { children: [m.jsx(h, { className: "person-title", wrapperClassName: "margin-person-title" }), m.jsx(h, { className: "person-sub-title" })] })] }), q = () => {
  const e2 = f((e3) => e3.person), a2 = f((e3) => e3.personRelatedItems), { loading: i2 } = a2, { data: s2 } = e2 || {}, { image_url: t2, person_name: n2, role_name: r2 } = s2 || {};
  return m.jsx(G, { backgroundImg: t2, children: m.jsx(p, { className: "blur-bg", children: m.jsxs(V, { children: [m.jsx(p, { className: "spacing" }), m.jsx(p, { className: "arrow-img", children: m.jsx(U, { children: m.jsx(u, { image: I }) }) }), m.jsxs(K, { children: [i2 && m.jsx(Z, {}), !i2 && m.jsxs(m.Fragment, { children: [m.jsx(p, { className: "grid-image-load", children: m.jsx(u, { image: t2, fallBackImage: j, className: "grid-image", altText: n2 }) }), m.jsxs(X, { children: [n2 && m.jsx(b, { level: "h1", text: n2, className: "person-name" }), r2 && m.jsx(w, { text: r2, className: "role-name" })] })] })] })] }) }) });
}, Q = e.div.withConfig({ componentId: "sc-30e77011-0" })(["overflow:visible;"]), $ = e.div.withConfig({ componentId: "sc-30e77011-1" })(["margin-top:31px;position:relative;overflow:visible;"]), J = e.div.withConfig({ componentId: "sc-30e77011-2" })(["margin-top:56px;.no-data{font-size:30px;}"]), ee = () => m.jsx($, { children: m.jsx(T, { itemCount: v, gridType: E }) }), ae = (e2) => {
  var a2, i2;
  const { person_id: s2, isAdult: t2 } = e2 || {}, n2 = _(), r2 = L(), o2 = f((e3) => e3.personRelatedItems), d2 = f((e3) => e3.cmsTranslation), l2 = N(null == (a2 = d2.data.tvCore) ? void 0 : a2.core, "genericErrorWeb"), c2 = N(null == (i2 = d2.data.tvCore) ? void 0 : i2.core, "emptyResponse"), { data: g2, has_more_items: h2 = false, error: x2 = null, loading: u2 = null } = o2, I2 = g2 && g2.length || 0, [j2, b2] = B.useState(R.INITIAL_RETRY_VALUE), [w2, T2] = B.useState(A.POINT_EIGHT), [v2, W2] = B.useState(0), k2 = B.useRef(null), y2 = { person_id: s2, size: R.SIZE, offset: v2, isAdult: t2, isExtendedMode: true };
  B.useEffect(() => (s2 && D2(), () => {
    n2(O.resetRelatedItems());
  }), [s2, r2.search]), B.useEffect(() => {
    x2 && j2 < P && (b2(j2 + 1), T2(A.TWO));
  }, [x2]), B.useEffect(() => {
    h2 && D2();
  }, [v2]), B.useEffect(() => {
    g2 && j2 !== R.INITIAL_RETRY_VALUE && b2(R.INITIAL_RETRY_VALUE);
  }, [g2]);
  const D2 = () => {
    n2(O.fetchPersonRelatedItems(y2));
  };
  return m.jsxs(m.Fragment, { children: [u2 && m.jsx(ee, {}), g2 && m.jsxs(S, { dataLength: I2 + j2, next: () => {
    x2 ? D2() : W2(v2 + y2.size);
  }, hasMore: h2, loader: m.jsx(m.Fragment, {}), scrollThreshold: w2, onScroll: () => {
    T2(z(x2, k2, w2));
  }, className: "infinite-scroll-tile-overflow", children: [m.jsx(Q, { children: m.jsx($, { children: m.jsx(C, { assets: g2, gridType: E }) }) }), m.jsx(p, { ref: k2 })] }), !I2 && !x2 && !u2 && m.jsx(J, { className: "screen-center", children: m.jsx(p, { className: "no-data", children: c2 }) }), x2 && !I2 && m.jsx(J, { className: "screen-center", children: m.jsx(H, { message: M(x2, l2), retryHandler: () => {
    n2(O.enableLoading()), D2();
  } }) })] });
}, ie = () => {
  const e2 = W(), a2 = _(), i2 = e2 && e2.id, s2 = L(), { search: t2 } = s2 || {}, n2 = k(t2), { adult: r2 } = n2 || {}, o2 = "true" === r2, d2 = f((e3) => e3.person), { data: l2 } = d2 || {};
  return B.useEffect(() => {
    y();
  }, []), B.useEffect(() => (i2 && a2(D.updatePersonId(i2)), () => {
    a2(D.resetPerson());
  }), [i2]), B.useEffect(() => {
    l2 && a2(F.setSeoTags({ title: l2.person_name }));
  }, [l2]), m.jsxs(Y, { children: [m.jsx(q, {}), i2 && m.jsx(ae, { person_id: i2, isAdult: o2 })] });
};
export { ie as Component };
