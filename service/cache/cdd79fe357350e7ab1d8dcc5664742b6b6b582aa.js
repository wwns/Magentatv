import { a as e, b as t, T as s, r as a, ax as n, ac as o, eV as l, gn as r, d0 as i, d1 as c, c$ as d, ad as f, j as u, D as m, ak as g, _ as h, aj as p, f as x, go as j, cZ as S, ao as E } from "./index-Dm4QOFeS.js";
import { N as b } from "./NoContentAvailable-vI4BTEt8.js";
import { S as C } from "./SubPageHeader-Cjx1cP9N.js";
import { s as v, S as O, a as _, N as R } from "./styles-CSri1WRT.js";
import { H as N } from "./HomeRail-BytjWXO3.js";
import "./Back-CV99xwKH.js";
import "./SelectAll-CrXkLOtX.js";
import "./getNumberOfRailsInRow-BLbdripa.js";
import "./RailsHeader-egY5TIYn.js";
import "./extractEndPointFromDeeplinkQuery-DNVU5mzu.js";
import "./DefaultAssets-Cnzbsyl9.js";
import "./actions-C5sFecxM.js";
import "./getSchedulesRefreshTime-ChvAJdp5.js";
import "./getUpdatedEpgOnNowSchedule-DECLNG8J.js";
import "./mapRecordingsToRail-Cx9qsTzl.js";
const T = () => {
  var T2, I;
  const L = e(), M = i.ARCHIVE, w = t((e2) => e2.subComponents), y = t((e2) => e2.cmsTranslation), A = t((e2) => e2.initialConfiguration), H = t((e2) => e2.login), P = t((e2) => e2.homeRail), F = t((e2) => e2.componentMetadata), { epgChannels: k, subscribedChannels: B } = A || {}, { data: D, error: U, isLoading: W } = k || {}, { channels: G } = D || {}, { data: V, error: Q, isLoading: Z } = B || {}, { channels: $ } = V || {}, { isLoggedIn: q } = H || {}, z = { genericErrorWeb: s(null == (T2 = y.data.tvCore) ? void 0 : T2.core, "genericErrorWeb"), showMoreText: s(null == (I = y.data.home) ? void 0 : I.topMenu, "showMore") }, { genericErrorWeb: J, showMoreText: K } = z, { data: X, loading: Y, error: ee, componentId: te = null, title: se = null } = w || {}, { railsList: ae, allRailsLoaded: ne } = P || {}, oe = X && X.length || 0, { data: le } = F || {}, { title: re } = le || {}, [ie, ce] = a.useState(null), de = q ? Q : U, fe = !!(q ? Z : W), ue = n(j) || null, me = n(S) || null, ge = se || re || me || "", [he, pe] = a.useState(true), [xe, je] = a.useState(o.POINT_EIGHT), [Se, Ee] = a.useState({ data: [], nextOffset: 7 }), be = a.useRef(null), [Ce, ve] = a.useState(null);
  a.useEffect(() => {
    q && (null == $ ? void 0 : $.length) ? ve(l($)) : ve(G);
  }, [q, G, $]), a.useEffect(() => {
    if (null == X ? void 0 : X.length) {
      const e2 = { data: X.slice(0, 7), nextOffset: X.length >= 7 ? 7 : -1 };
      Ee(e2);
    }
  }, [X]), a.useEffect(() => (te || L(r.setSubComponentId(M)), v({ navigation_id: te, navigation_name: se }), () => {
    L(r.resetInitialState());
  }), []), a.useEffect(() => {
    q && Q && L(c.fetchSubscribedChannels());
  }, [q]), a.useEffect(() => {
    !se && ue && L(d.fetchComponentMetadata({ id: ue, isLoggedIn: q }));
  }, [se, ue, q]), a.useEffect(() => {
    te && Ce && Oe();
  }, [te, Ce, de]), a.useEffect(() => {
    if (ae && ae.length && ne) {
      const e2 = ae.some((e3) => e3.data && e3.data.length > 0), t2 = ae.some((e3) => e3.error);
      ce(e2 || t2);
    }
  }, [ae]), a.useEffect(() => {
    -1 === Se.nextOffset && pe(false);
  }, [Se, Se.nextOffset]), a.useEffect(() => {
    (X || le || se) && L(f.setSeoTags({ title: ge }));
  }, [X, le]);
  const Oe = () => {
    const e2 = ((e3) => {
      let t3 = [];
      return e3 && (t3 = e3.filter((e4) => e4.is_catchup_enabled)), t3;
    })(Ce), t2 = ((e3, t3) => {
      const s2 = { next_offset: -1, components: [] }, a2 = [];
      return e3.forEach((e4) => {
        const s3 = ((e5, t4) => {
          const { station_id: s4, title: a3 } = e5;
          return { id: s4, template_id: "SUB_RAIL", title: a3, cta: { title: t4, deeplink: "magiotv://subpage/catchup/".concat(s4, "?title=").concat(a3, "&model_type=Program&end_point=epg/station/").concat(s4, "/catchups") }, content_details: { end_point: "epg/station/".concat(s4, "/catchups") } };
        })(e4, t3);
        a2.push(s3);
      }), s2.components = a2, s2;
    })(e2, K);
    L(r.setArchiveRailsSubComponents(t2));
  };
  return u.jsxs(O, { children: [fe && u.jsx(m, { className: "loader", children: u.jsx(g, {}) }), !fe && de && !oe && u.jsxs(u.Fragment, { children: [u.jsx(C, { title: se }), u.jsx(m, { className: "loader", children: u.jsx(h, { message: (() => {
    const { httpStatusCode: e2 = "" } = de || {};
    return e2 ? "".concat(e2, ": ").concat(J) : J;
  })(), retryHandler: () => {
    te && (L(r.toggleLoading()), L(q ? c.fetchSubscribedChannels() : c.fetchEpgChannelsContent()));
  } }) })] }), !fe && !de && u.jsxs(u.Fragment, { children: [u.jsx(C, { title: ge }), Se.data && Se.data.length > 0 && u.jsxs(p, { dataLength: Se.data.length, next: () => {
    if (-1 !== (null == Se ? void 0 : Se.nextOffset)) {
      const e2 = X.slice(null == Se ? void 0 : Se.nextOffset, (null == Se ? void 0 : Se.nextOffset) + 7), t2 = Se.data.concat(e2), s2 = { data: t2, nextOffset: t2.length >= X.length ? -1 : (null == Se ? void 0 : Se.nextOffset) + 7 };
      Ee(s2);
    }
  }, hasMore: he, loader: u.jsx(u.Fragment, {}), style: { overflow: "initial" }, scrollThreshold: xe, onScroll: () => {
    const e2 = E(ee, be, xe);
    e2 && je(e2);
  }, children: [u.jsx(_, { children: Se.data.map((e2) => {
    const { id: t2 } = e2 || {};
    return u.jsx(N, { rail: e2, pageCategory: x.CATEGORIES.SUBCOMPONENT }, t2);
  }) }), u.jsx(m, { ref: be })] }), (!Y && !ee && !oe || null !== ie && false === ie) && u.jsx(u.Fragment, { children: u.jsx(R, { className: "loader", children: u.jsx(b, {}) }) })] })] });
};
export { T as Component };
