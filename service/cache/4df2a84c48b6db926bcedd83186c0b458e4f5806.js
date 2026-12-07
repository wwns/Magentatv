import { a as e, b as t, r as s, gp as a, ac as o, ag as n, j as r, aj as i, f as l, D as d, ao as c, gn as m, cW as g, Q as f, T as u, c4 as p, eS as j, ad as h, am as x, _ as E, $ as I } from "./index-Dm4QOFeS.js";
import { N as S } from "./NoContentAvailable-vI4BTEt8.js";
import { H as R } from "./HomeRail-BytjWXO3.js";
import { a as T, s as _, S as C, N as L } from "./styles-CSri1WRT.js";
import { S as N } from "./SubPageHeader-Cjx1cP9N.js";
import { u as b } from "./useFooterContext-kGGhyXA5.js";
import "./getNumberOfRailsInRow-BLbdripa.js";
import "./RailsHeader-egY5TIYn.js";
import "./extractEndPointFromDeeplinkQuery-DNVU5mzu.js";
import "./DefaultAssets-Cnzbsyl9.js";
import "./actions-C5sFecxM.js";
import "./getSchedulesRefreshTime-ChvAJdp5.js";
import "./getUpdatedEpgOnNowSchedule-DECLNG8J.js";
import "./mapRecordingsToRail-Cx9qsTzl.js";
import "./Back-CV99xwKH.js";
import "./SelectAll-CrXkLOtX.js";
const A = (g2) => {
  const { componentId: f2 } = g2 || {}, u2 = e(), p2 = t((e2) => e2.subComponents), j2 = t((e2) => e2.cmsConfiguration), h2 = t((e2) => e2.login), { isLoggedIn: x2 } = h2 || {}, { data: E2 = [], nextOffset: I2, error: S2 } = p2 || {}, { pageSize: _2 = 20 } = j2.data.modules.subPage || {}, C2 = E2 && E2.length || 0, [L2, N2] = s.useState(a.INITIAL_RETRY_VALUE), [b2, A2] = s.useState(true), [O2, v] = s.useState(o.POINT_EIGHT), F = s.useRef(null), P = { componentId: f2, page_size: _2, offset: I2 };
  s.useEffect(() => {
    -1 === I2 && A2(false);
  }, [I2]), s.useEffect(() => {
    E2 && L2 !== a.INITIAL_RETRY_VALUE && N2(a.INITIAL_RETRY_VALUE);
  }, [E2]), s.useEffect(() => {
    S2 && L2 < n && (N2(L2 + 1), v(o.TWO));
  }, [S2]);
  return r.jsx(r.Fragment, { children: E2 && E2.length > 0 && r.jsxs(i, { dataLength: C2 + L2, next: () => {
    -1 !== I2 && ((e2 = P) => {
      e2.isLoggedIn = x2, f2 && u2(m.fetchSubComponents(e2));
    })({ ...P, offset: I2 });
  }, hasMore: b2, loader: r.jsx(r.Fragment, {}), style: { overflow: "initial" }, scrollThreshold: O2, onScroll: () => {
    const e2 = c(S2, F, O2);
    e2 && v(e2);
  }, children: [r.jsx(T, { children: E2.map((e2) => {
    const { id: t2 } = e2 || {};
    return r.jsx(R, { rail: e2, pageCategory: l.CATEGORIES.SUBCOMPONENT }, t2);
  }) }), r.jsx(d, { ref: F })] }) });
}, O = () => {
  var a2;
  const o2 = g(), n2 = f(), i2 = e(), { id: l2 } = o2 || {}, c2 = t((e2) => e2.subComponents), R2 = t((e2) => e2.cmsTranslation), T2 = t((e2) => e2.cmsConfiguration), O2 = t((e2) => e2.homeRail), v = t((e2) => e2.adultWrapper), F = t((e2) => e2.login), { data: P } = v || {}, { title: H } = P || {}, y = u(null == (a2 = R2.data.tvCore) ? void 0 : a2.core, "genericErrorWeb"), { data: M, nextOffset: U, loading: w, error: z, parent: W, componentId: D, store_id: V, title: Y } = c2 || {}, { isLoggedIn: k } = F || {}, { railsList: B, allRailsLoaded: G } = O2 || {}, { title: Q, content_details: q } = W || {}, { auth: $ } = q || {}, J = Q || H || Y, { pageSize: K = 20 } = T2.data.modules.subPage || {}, X = M && M.length || 0, [Z, ee] = s.useState(null), [te, se] = s.useState(null);
  b(w), s.useEffect(() => () => {
    i2(m.resetInitialState());
  }, []), s.useEffect(() => {
    if (null != $) {
      se(!!$);
    }
  }, [$]), s.useEffect(() => {
    if (te && !k) {
      i2(p.togglePopup(true));
      const e2 = { onClose: oe };
      i2(p.attachMethods(e2));
    }
  }, [te, k]), s.useEffect(() => {
    (!D || D && D !== l2) && (i2(m.resetInitialState()), i2(m.setSubComponentId(l2)));
  }, [l2]), s.useEffect(() => {
    D && (j(), ae());
  }, [D]), s.useEffect(() => {
    if (B && B.length && G) {
      const e2 = B.some((e3) => e3.data && e3.data.length > 0), t2 = B.some((e3) => e3.error);
      ee(e2 || t2);
    }
  }, [B]), s.useEffect(() => {
    W && (_({ navigation_id: l2, navigation_name: J }), i2(h.setSeoTags({ title: J })));
  }, [W]), s.useEffect(() => {
    z && se(false);
  }, [z]);
  const ae = () => {
    const e2 = { componentId: D, page_size: K, offset: U, store_id: V, title: J, isLoggedIn: k };
    i2(m.fetchSubComponents(e2));
  }, oe = () => {
    n2(x.HOME);
  };
  return r.jsx(r.Fragment, { children: !(false !== te && !k) && r.jsxs(C, { children: [z && !X && r.jsxs(r.Fragment, { children: [r.jsx(N, { title: J }), r.jsx(d, { className: "loader", children: r.jsx(E, { message: I(z, y), retryHandler: () => {
    D && (i2(m.toggleLoading()), ae());
  } }) })] }), !z && r.jsxs(r.Fragment, { children: [r.jsx(N, { title: J }), (M && M.length > 0 || w) && r.jsx(A, { componentId: D }), (!w && !z && !X || null !== Z && false === Z) && r.jsx(r.Fragment, { children: r.jsx(L, { className: "loader", children: r.jsx(S, {}) }) })] })] }) });
};
export { O as Component };
