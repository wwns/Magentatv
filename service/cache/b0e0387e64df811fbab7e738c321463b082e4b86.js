import { cW as e, r as a, cT as s, ac as t, a as n, b as i, ab as r, T as o, ax as c, cX as l, ad as d, cS as f, cY as u, ag as g, j as m, aj as x, cU as j, cV as p, D as h, ak as v, _ as S, cZ as E, ao as b } from "./index-Dm4QOFeS.js";
import { S as P } from "./SubPageHeader-Cjx1cP9N.js";
import { s as T, G as _, a as I, c as N, b as L } from "./contentClicked-C-Z1KJXM.js";
import { N as A } from "./NoContentAvailable-vI4BTEt8.js";
import { u as C } from "./useFooterContext-kGGhyXA5.js";
import { e as k } from "./extractEndPointFromDeeplinkQuery-DNVU5mzu.js";
import "./Back-CV99xwKH.js";
import "./SelectAll-CrXkLOtX.js";
const R = () => {
  var R2;
  const O = e(), [y, z] = a.useState(true), [F, H] = a.useState(s.INITIAL_RETRY_VALUE), [U, V] = a.useState(t.POINT_EIGHT), W = n(), Y = i((e2) => e2.subPage), B = i((e2) => e2.cmsTranslation), D = i((e2) => e2.cmsConfiguration), G = i((e2) => e2.adultWrapper), M = i((e2) => e2.initialConfiguration), Q = r(), { search: q } = Q, w = k(q);
  let { id: X, endPoint: Z } = Y || {};
  const { data: J } = G, { title: K } = J || {}, { error: $, loading: ee, data: ae, title: se } = Y || {}, te = o(null == (R2 = B.data.tvCore) ? void 0 : R2.core, "genericErrorWeb"), { next_offset: ne = 0, assets: ie } = ae || {}, re = ie && ie.length || 0, oe = a.useRef(null), { pageSize: ce = 20 } = D.data.modules.subPage || {}, le = c(E) || "", [de, fe] = a.useState(se), { epgChannels: ue } = M || {};
  C(ee), a.useEffect(() => {
    X && T({ navigation_id: X, navigation_name: de }), !X && ge();
  }, [X]), a.useEffect(() => {
    !Z && me();
  }, [Z]), a.useEffect(() => {
    var e2;
    if (!de) {
      let a2;
      X && (a2 = l(X, null == (e2 = null == ue ? void 0 : ue.data) ? void 0 : e2.channels));
      const s2 = se || a2 || K || le || "";
      s2 && (W(d.setSeoTags({ title: s2 })), fe(s2));
    }
  }, [se, K, X]), a.useEffect(() => {
    var e2;
    if (-1 !== ne && X && w) W(f.fetchSubPageArchive({ endPoint: w, pageSize: ce, nextOffset: ne, id: X, title: de }));
    else {
      const a2 = u(null == (e2 = null == B ? void 0 : B.data) ? void 0 : e2.tvCore);
      W(f.apiError(a2));
    }
    return () => {
      W(f.clearSubPage());
    };
  }, []), a.useEffect(() => {
    -1 === ne && z(false);
  }, [ne]), a.useEffect(() => {
    $ && F < g && (H(F + 1), V(t.TWO));
  }, [$]), a.useEffect(() => {
    ae && F !== s.INITIAL_RETRY_VALUE && (H(s.INITIAL_RETRY_VALUE), V(t.POINT_EIGHT));
  }, [ae]);
  const ge = () => {
    X = null == O ? void 0 : O.id, X && W(f.updateSelectedId(X));
  }, me = () => {
    Z = w, Z && W(f.setSubPageEndPoint(Z));
  }, xe = () => {
    w && (W(f.setLoadingSubPage()), W(f.fetchSubPageArchive({ endPoint: w, pageSize: ce, nextOffset: ne, id: X, title: de })));
  }, je = () => {
    L({ navigation_id: X, navigation_name: de });
  }, pe = { analyticsEvent: N, extraEventParams: { navigation_id: X, navigation_name: de } };
  return m.jsxs(m.Fragment, { children: [!!re && m.jsxs(_, { children: [m.jsx(P, { title: de, itemsLength: re, beforeBack: je }), m.jsxs(x, { dataLength: re + F, next: xe, hasMore: y, loader: m.jsx(m.Fragment, {}), scrollThreshold: U, onScroll: () => {
    V(b($, oe, U));
  }, className: "hide-scrollbar infinite-scroll-tile-overflow", children: [m.jsx(I, { children: m.jsx(j, { assets: ie, ...pe, gridType: p }) }), m.jsx(h, { ref: oe })] })] }), ee && m.jsx(h, { className: "loader", children: m.jsx(v, { visible: ee }) }), $ && !re && !ee && m.jsxs(_, { children: [m.jsx(P, { title: de, itemsLength: re, beforeBack: je }), m.jsx(h, { className: "screen-center top-spacing", children: m.jsx(S, { fontSizeDesktop: "30px", message: (() => {
    const { httpStatusCode: e2 } = $;
    return e2 ? "".concat(e2, ": ").concat(te) : te;
  })(), retryHandler: xe }) })] }), !re && !$ && !ee && m.jsxs(_, { children: [m.jsx(P, { title: de, itemsLength: re }), m.jsx(A, { className: "screen-center top-spacing" })] })] });
};
export { R as Component };
