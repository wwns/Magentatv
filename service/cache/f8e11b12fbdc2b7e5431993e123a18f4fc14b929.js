System.register(["./index-legacy-Bf7P5a3V.js", "./NoContentAvailable-legacy-6-aeDWxR.js", "./SubPageHeader-legacy-CtIK3g6U.js", "./styles-legacy-DSN2dpLY.js", "./HomeRail-legacy-B4ya7cHX.js", "./Back-legacy-B1T2czT3.js", "./SelectAll-legacy-VzUZRLRb.js", "./getNumberOfRailsInRow-legacy-BHUBOdVJ.js", "./RailsHeader-legacy-DP-pfZke.js", "./extractEndPointFromDeeplinkQuery-legacy-CLgflZvo.js", "./DefaultAssets-legacy-ZdKvkbBx.js", "./actions-legacy-Ce3PK6qb.js", "./getSchedulesRefreshTime-legacy-_c0pu2Yq.js", "./getUpdatedEpgOnNowSchedule-legacy-BED-QyqC.js", "./mapRecordingsToRail-legacy-DEzexr96.js"], function(e, t) {
  "use strict";
  var n, a, s, l, o, c, r, i, d, g, u, f, h, x, j, m, p, S, y, E, C, b, O, _, R, N, T, I;
  return { setters: [(e2) => {
    n = e2.a, a = e2.b, s = e2.T, l = e2.r, o = e2.ax, c = e2.ac, r = e2.eV, i = e2.gn, d = e2.d0, g = e2.d1, u = e2.c$, f = e2.ad, h = e2.j, x = e2.D, j = e2.ak, m = e2._, p = e2.aj, S = e2.f, y = e2.go, E = e2.cZ, C = e2.ao;
  }, (e2) => {
    b = e2.N;
  }, (e2) => {
    O = e2.S;
  }, (e2) => {
    _ = e2.s, R = e2.S, N = e2.a, T = e2.N;
  }, (e2) => {
    I = e2.H;
  }, null, null, null, null, null, null, null, null, null, null], execute: function() {
    e("Component", () => {
      var _a, _b;
      const e2 = n(), t2 = d.ARCHIVE, v = a((e3) => e3.subComponents), L = a((e3) => e3.cmsTranslation), M = a((e3) => e3.initialConfiguration), w = a((e3) => e3.login), A = a((e3) => e3.homeRail), H = a((e3) => e3.componentMetadata), { epgChannels: $, subscribedChannels: P } = M || {}, { data: F, error: k, isLoading: B } = $ || {}, { channels: D } = F || {}, { data: U, error: W, isLoading: G } = P || {}, { channels: V } = U || {}, { isLoggedIn: Q } = w || {}, Z = { genericErrorWeb: s((_a = L.data.tvCore) == null ? void 0 : _a.core, "genericErrorWeb"), showMoreText: s((_b = L.data.home) == null ? void 0 : _b.topMenu, "showMore") }, { genericErrorWeb: q, showMoreText: z } = Z, { data: J, loading: K, error: X, componentId: Y = null, title: ee = null } = v || {}, { railsList: te, allRailsLoaded: ne } = A || {}, ae = J && J.length || 0, { data: se } = H || {}, { title: le } = se || {}, [oe, ce] = l.useState(null), re = Q ? W : k, ie = !!(Q ? G : B), de = o(y) || null, ge = o(E) || null, ue = ee || le || ge || "", [fe, he] = l.useState(true), [xe, je] = l.useState(c.POINT_EIGHT), [me, pe] = l.useState({ data: [], nextOffset: 7 }), Se = l.useRef(null), [ye, Ee] = l.useState(null);
      l.useEffect(() => {
        Ee(Q && (V == null ? void 0 : V.length) ? r(V) : D);
      }, [Q, D, V]), l.useEffect(() => {
        if (J == null ? void 0 : J.length) {
          const e3 = { data: J.slice(0, 7), nextOffset: J.length >= 7 ? 7 : -1 };
          pe(e3);
        }
      }, [J]), l.useEffect(() => (Y || e2(i.setSubComponentId(t2)), _({ navigation_id: Y, navigation_name: ee }), () => {
        e2(i.resetInitialState());
      }), []), l.useEffect(() => {
        Q && W && e2(g.fetchSubscribedChannels());
      }, [Q]), l.useEffect(() => {
        !ee && de && e2(u.fetchComponentMetadata({ id: de, isLoggedIn: Q }));
      }, [ee, de, Q]), l.useEffect(() => {
        Y && ye && Ce();
      }, [Y, ye, re]), l.useEffect(() => {
        if (te && te.length && ne) {
          const e3 = te.some((e4) => e4.data && e4.data.length > 0), t3 = te.some((e4) => e4.error);
          ce(e3 || t3);
        }
      }, [te]), l.useEffect(() => {
        -1 === me.nextOffset && he(false);
      }, [me, me.nextOffset]), l.useEffect(() => {
        (J || se || ee) && e2(f.setSeoTags({ title: ue }));
      }, [J, se]);
      const Ce = () => {
        const t3 = ((e3) => {
          let t4 = [];
          return e3 && (t4 = e3.filter((e4) => e4.is_catchup_enabled)), t4;
        })(ye), n2 = ((e3, t4) => {
          const n3 = { next_offset: -1, components: [] }, a2 = [];
          return e3.forEach((e4) => {
            const n4 = ((e5, t5) => {
              const { station_id: n5, title: a3 } = e5;
              return { id: n5, template_id: "SUB_RAIL", title: a3, cta: { title: t5, deeplink: `magiotv://subpage/catchup/${n5}?title=${a3}&model_type=Program&end_point=epg/station/${n5}/catchups` }, content_details: { end_point: `epg/station/${n5}/catchups` } };
            })(e4, t4);
            a2.push(n4);
          }), n3.components = a2, n3;
        })(t3, z);
        e2(i.setArchiveRailsSubComponents(n2));
      };
      return h.jsxs(R, { children: [ie && h.jsx(x, { className: "loader", children: h.jsx(j, {}) }), !ie && re && !ae && h.jsxs(h.Fragment, { children: [h.jsx(O, { title: ee }), h.jsx(x, { className: "loader", children: h.jsx(m, { message: (() => {
        const { httpStatusCode: e3 = "" } = re || {};
        return e3 ? `${e3}: ${q}` : q;
      })(), retryHandler: () => {
        Y && (e2(i.toggleLoading()), e2(Q ? g.fetchSubscribedChannels() : g.fetchEpgChannelsContent()));
      } }) })] }), !ie && !re && h.jsxs(h.Fragment, { children: [h.jsx(O, { title: ue }), me.data && me.data.length > 0 && h.jsxs(p, { dataLength: me.data.length, next: () => {
        if (-1 !== (me == null ? void 0 : me.nextOffset)) {
          const e3 = J.slice(me == null ? void 0 : me.nextOffset, (me == null ? void 0 : me.nextOffset) + 7), t3 = me.data.concat(e3), n2 = { data: t3, nextOffset: t3.length >= J.length ? -1 : (me == null ? void 0 : me.nextOffset) + 7 };
          pe(n2);
        }
      }, hasMore: fe, loader: h.jsx(h.Fragment, {}), style: { overflow: "initial" }, scrollThreshold: xe, onScroll: () => {
        const e3 = C(X, Se, xe);
        e3 && je(e3);
      }, children: [h.jsx(N, { children: me.data.map((e3) => {
        const { id: t3 } = e3 || {};
        return h.jsx(I, { rail: e3, pageCategory: S.CATEGORIES.SUBCOMPONENT }, t3);
      }) }), h.jsx(x, { ref: Se })] }), (!K && !X && !ae || null !== oe && false === oe) && h.jsx(h.Fragment, { children: h.jsx(T, { className: "loader", children: h.jsx(b, {}) }) })] })] });
    });
  } };
});
