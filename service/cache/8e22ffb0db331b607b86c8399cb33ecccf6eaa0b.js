System.register(["./index-legacy-Bf7P5a3V.js", "./NoContentAvailable-legacy-6-aeDWxR.js", "./HomeRail-legacy-B4ya7cHX.js", "./styles-legacy-DSN2dpLY.js", "./SubPageHeader-legacy-CtIK3g6U.js", "./useFooterContext-legacy-DjL8pAhB.js", "./getNumberOfRailsInRow-legacy-BHUBOdVJ.js", "./RailsHeader-legacy-DP-pfZke.js", "./extractEndPointFromDeeplinkQuery-legacy-CLgflZvo.js", "./DefaultAssets-legacy-ZdKvkbBx.js", "./actions-legacy-Ce3PK6qb.js", "./getSchedulesRefreshTime-legacy-_c0pu2Yq.js", "./getUpdatedEpgOnNowSchedule-legacy-BED-QyqC.js", "./mapRecordingsToRail-legacy-DEzexr96.js", "./Back-legacy-B1T2czT3.js", "./SelectAll-legacy-VzUZRLRb.js"], function(e, t) {
  "use strict";
  var s, n, a, l, o, r, c, i, g, u, d, f, m, j, h, p, x, E, I, S, y, R, T, _, C, L, N, b, A;
  return { setters: [(e2) => {
    s = e2.a, n = e2.b, a = e2.r, l = e2.gp, o = e2.ac, r = e2.ag, c = e2.j, i = e2.aj, g = e2.f, u = e2.D, d = e2.ao, f = e2.gn, m = e2.cW, j = e2.Q, h = e2.T, p = e2.c4, x = e2.eS, E = e2.ad, I = e2.am, S = e2._, y = e2.$;
  }, (e2) => {
    R = e2.N;
  }, (e2) => {
    T = e2.H;
  }, (e2) => {
    _ = e2.a, C = e2.s, L = e2.S, N = e2.N;
  }, (e2) => {
    b = e2.S;
  }, (e2) => {
    A = e2.u;
  }, null, null, null, null, null, null, null, null, null, null], execute: function() {
    const t2 = (e2) => {
      const { componentId: t3 } = e2 || {}, m2 = s(), j2 = n((e3) => e3.subComponents), h2 = n((e3) => e3.cmsConfiguration), p2 = n((e3) => e3.login), { isLoggedIn: x2 } = p2 || {}, { data: E2 = [], nextOffset: I2, error: S2 } = j2 || {}, { pageSize: y2 = 20 } = h2.data.modules.subPage || {}, R2 = E2 && E2.length || 0, [C2, L2] = a.useState(l.INITIAL_RETRY_VALUE), [N2, b2] = a.useState(true), [A2, O] = a.useState(o.POINT_EIGHT), F = a.useRef(null), P = { componentId: t3, page_size: y2, offset: I2 };
      return a.useEffect(() => {
        -1 === I2 && b2(false);
      }, [I2]), a.useEffect(() => {
        E2 && C2 !== l.INITIAL_RETRY_VALUE && L2(l.INITIAL_RETRY_VALUE);
      }, [E2]), a.useEffect(() => {
        S2 && C2 < r && (L2(C2 + 1), O(o.TWO));
      }, [S2]), c.jsx(c.Fragment, { children: E2 && E2.length > 0 && c.jsxs(i, { dataLength: R2 + C2, next: () => {
        -1 !== I2 && ((e3 = P) => {
          e3.isLoggedIn = x2, t3 && m2(f.fetchSubComponents(e3));
        })({ ...P, offset: I2 });
      }, hasMore: N2, loader: c.jsx(c.Fragment, {}), style: { overflow: "initial" }, scrollThreshold: A2, onScroll: () => {
        const e3 = d(S2, F, A2);
        e3 && O(e3);
      }, children: [c.jsx(_, { children: E2.map((e3) => {
        const { id: t4 } = e3 || {};
        return c.jsx(T, { rail: e3, pageCategory: g.CATEGORIES.SUBCOMPONENT }, t4);
      }) }), c.jsx(u, { ref: F })] }) });
    };
    e("Component", () => {
      var _a;
      const e2 = m(), l2 = j(), o2 = s(), { id: r2 } = e2 || {}, i2 = n((e3) => e3.subComponents), g2 = n((e3) => e3.cmsTranslation), d2 = n((e3) => e3.cmsConfiguration), T2 = n((e3) => e3.homeRail), _2 = n((e3) => e3.adultWrapper), O = n((e3) => e3.login), { data: F } = _2 || {}, { title: P } = F || {}, v = h((_a = g2.data.tvCore) == null ? void 0 : _a.core, "genericErrorWeb"), { data: H, nextOffset: M, loading: U, error: w, parent: z, componentId: W, store_id: D, title: V } = i2 || {}, { isLoggedIn: Y } = O || {}, { railsList: k, allRailsLoaded: B } = T2 || {}, { title: G, content_details: Q } = z || {}, { auth: q } = Q || {}, $ = G || P || V, { pageSize: J = 20 } = d2.data.modules.subPage || {}, K = H && H.length || 0, [X, Z] = a.useState(null), [ee, te] = a.useState(null);
      A(U), a.useEffect(() => () => {
        o2(f.resetInitialState());
      }, []), a.useEffect(() => {
        null != q && te(!!q);
      }, [q]), a.useEffect(() => {
        if (ee && !Y) {
          o2(p.togglePopup(true));
          const e3 = { onClose: ne };
          o2(p.attachMethods(e3));
        }
      }, [ee, Y]), a.useEffect(() => {
        (!W || W && W !== r2) && (o2(f.resetInitialState()), o2(f.setSubComponentId(r2)));
      }, [r2]), a.useEffect(() => {
        W && (x(), se());
      }, [W]), a.useEffect(() => {
        if (k && k.length && B) {
          const e3 = k.some((e4) => e4.data && e4.data.length > 0), t3 = k.some((e4) => e4.error);
          Z(e3 || t3);
        }
      }, [k]), a.useEffect(() => {
        z && (C({ navigation_id: r2, navigation_name: $ }), o2(E.setSeoTags({ title: $ })));
      }, [z]), a.useEffect(() => {
        w && te(false);
      }, [w]);
      const se = () => {
        const e3 = { componentId: W, page_size: J, offset: M, store_id: D, title: $, isLoggedIn: Y };
        o2(f.fetchSubComponents(e3));
      }, ne = () => {
        l2(I.HOME);
      };
      return c.jsx(c.Fragment, { children: !(false !== ee && !Y) && c.jsxs(L, { children: [w && !K && c.jsxs(c.Fragment, { children: [c.jsx(b, { title: $ }), c.jsx(u, { className: "loader", children: c.jsx(S, { message: y(w, v), retryHandler: () => {
        W && (o2(f.toggleLoading()), se());
      } }) })] }), !w && c.jsxs(c.Fragment, { children: [c.jsx(b, { title: $ }), (H && H.length > 0 || U) && c.jsx(t2, { componentId: W }), (!U && !w && !K || null !== X && false === X) && c.jsx(c.Fragment, { children: c.jsx(N, { className: "loader", children: c.jsx(R, {}) }) })] })] }) });
    });
  } };
});
