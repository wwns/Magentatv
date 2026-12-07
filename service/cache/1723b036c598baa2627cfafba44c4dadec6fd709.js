System.register(["./index-legacy-Bf7P5a3V.js", "./SubPageHeader-legacy-CtIK3g6U.js", "./contentClicked-legacy-D097TODg.js", "./NoContentAvailable-legacy-6-aeDWxR.js", "./useFooterContext-legacy-DjL8pAhB.js", "./extractEndPointFromDeeplinkQuery-legacy-CLgflZvo.js", "./Back-legacy-B1T2czT3.js", "./SelectAll-legacy-VzUZRLRb.js"], function(e, t) {
  "use strict";
  var a, s, n, i, c, r, l, o, d, g, u, f, x, j, h, S, E, m, p, b, P, T, v, _, I, y, N, L, A, C, k, R;
  return { setters: [(e2) => {
    a = e2.cW, s = e2.r, n = e2.cT, i = e2.ac, c = e2.a, r = e2.b, l = e2.ab, o = e2.T, d = e2.ax, g = e2.cX, u = e2.ad, f = e2.cS, x = e2.cY, j = e2.ag, h = e2.j, S = e2.aj, E = e2.cU, m = e2.cV, p = e2.D, b = e2.ak, P = e2._, T = e2.cZ, v = e2.ao;
  }, (e2) => {
    _ = e2.S;
  }, (e2) => {
    I = e2.s, y = e2.G, N = e2.a, L = e2.c, A = e2.b;
  }, (e2) => {
    C = e2.N;
  }, (e2) => {
    k = e2.u;
  }, (e2) => {
    R = e2.e;
  }, null, null], execute: function() {
    e("Component", () => {
      var _a;
      const e2 = a(), [t2, O] = s.useState(true), [z, F] = s.useState(n.INITIAL_RETRY_VALUE), [H, U] = s.useState(i.POINT_EIGHT), V = c(), W = r((e3) => e3.subPage), Y = r((e3) => e3.cmsTranslation), B = r((e3) => e3.cmsConfiguration), D = r((e3) => e3.adultWrapper), G = r((e3) => e3.initialConfiguration), M = l(), { search: Q } = M, $ = R(Q);
      let { id: q, endPoint: w } = W || {};
      const { data: X } = D, { title: Z } = X || {}, { error: J, loading: K, data: ee, title: te } = W || {}, ae = o((_a = Y.data.tvCore) == null ? void 0 : _a.core, "genericErrorWeb"), { next_offset: se = 0, assets: ne } = ee || {}, ie = ne && ne.length || 0, ce = s.useRef(null), { pageSize: re = 20 } = B.data.modules.subPage || {}, le = d(T) || "", [oe, de] = s.useState(te), { epgChannels: ge } = G || {};
      k(K), s.useEffect(() => {
        q && I({ navigation_id: q, navigation_name: oe }), !q && ue();
      }, [q]), s.useEffect(() => {
        !w && fe();
      }, [w]), s.useEffect(() => {
        var _a2;
        if (!oe) {
          let e3;
          q && (e3 = g(q, (_a2 = ge == null ? void 0 : ge.data) == null ? void 0 : _a2.channels));
          const t3 = te || e3 || Z || le || "";
          t3 && (V(u.setSeoTags({ title: t3 })), de(t3));
        }
      }, [te, Z, q]), s.useEffect(() => {
        var _a2;
        if (-1 !== se && q && $) V(f.fetchSubPageArchive({ endPoint: $, pageSize: re, nextOffset: se, id: q, title: oe }));
        else {
          const e3 = x((_a2 = Y == null ? void 0 : Y.data) == null ? void 0 : _a2.tvCore);
          V(f.apiError(e3));
        }
        return () => {
          V(f.clearSubPage());
        };
      }, []), s.useEffect(() => {
        -1 === se && O(false);
      }, [se]), s.useEffect(() => {
        J && z < j && (F(z + 1), U(i.TWO));
      }, [J]), s.useEffect(() => {
        ee && z !== n.INITIAL_RETRY_VALUE && (F(n.INITIAL_RETRY_VALUE), U(i.POINT_EIGHT));
      }, [ee]);
      const ue = () => {
        q = e2 == null ? void 0 : e2.id, q && V(f.updateSelectedId(q));
      }, fe = () => {
        w = $, w && V(f.setSubPageEndPoint(w));
      }, xe = () => {
        $ && (V(f.setLoadingSubPage()), V(f.fetchSubPageArchive({ endPoint: $, pageSize: re, nextOffset: se, id: q, title: oe })));
      }, je = () => {
        A({ navigation_id: q, navigation_name: oe });
      }, he = { analyticsEvent: L, extraEventParams: { navigation_id: q, navigation_name: oe } };
      return h.jsxs(h.Fragment, { children: [!!ie && h.jsxs(y, { children: [h.jsx(_, { title: oe, itemsLength: ie, beforeBack: je }), h.jsxs(S, { dataLength: ie + z, next: xe, hasMore: t2, loader: h.jsx(h.Fragment, {}), scrollThreshold: H, onScroll: () => {
        U(v(J, ce, H));
      }, className: "hide-scrollbar infinite-scroll-tile-overflow", children: [h.jsx(N, { children: h.jsx(E, { assets: ne, ...he, gridType: m }) }), h.jsx(p, { ref: ce })] })] }), K && h.jsx(p, { className: "loader", children: h.jsx(b, { visible: K }) }), J && !ie && !K && h.jsxs(y, { children: [h.jsx(_, { title: oe, itemsLength: ie, beforeBack: je }), h.jsx(p, { className: "screen-center top-spacing", children: h.jsx(P, { fontSizeDesktop: "30px", message: (() => {
        const { httpStatusCode: e3 } = J;
        return e3 ? `${e3}: ${ae}` : ae;
      })(), retryHandler: xe }) })] }), !ie && !J && !K && h.jsxs(y, { children: [h.jsx(_, { title: oe, itemsLength: ie }), h.jsx(C, { className: "screen-center top-spacing" })] })] });
    });
  } };
});
