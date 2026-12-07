System.register(["./index-legacy-Bf7P5a3V.js", "./SubPageHeader-legacy-CtIK3g6U.js", "./contentClicked-legacy-D097TODg.js", "./NoContentAvailable-legacy-6-aeDWxR.js", "./useFooterContext-legacy-DjL8pAhB.js", "./DeleteContinueWatching-legacy-BIqtM2eW.js", "./Back-legacy-B1T2czT3.js", "./SelectAll-legacy-VzUZRLRb.js", "./DeleteMyContentItems-legacy-BAanyRO5.js", "./DeleteMyContentModal-legacy-B-Zc9a2N.js"], function(e, t) {
  "use strict";
  var a, s, n, l, i, c, o, r, d, g, u, k, h, m, b, j, y, x, A, S, f, p, C, v, E, B, D;
  return { setters: [(e2) => {
    a = e2.a, s = e2.ab, n = e2.b, l = e2.cM, i = e2.cR, c = e2.T, o = e2.r, r = e2.cS, d = e2.ad, g = e2.cT, u = e2.d, k = e2.j, h = e2.cU, m = e2.cV, b = e2.H, j = e2.D, y = e2.ak, x = e2._;
  }, (e2) => {
    A = e2.S;
  }, (e2) => {
    S = e2.s, f = e2.G, p = e2.a, C = e2.c, v = e2.b;
  }, (e2) => {
    E = e2.N;
  }, (e2) => {
    B = e2.u;
  }, (e2) => {
    D = e2.D;
  }, null, null, null, null], execute: function() {
    e("Component", () => {
      var _a, _b, _c, _d, _e, _f, _g;
      const e2 = a(), t2 = s(), T = n((e3) => e3.subPage), N = n((e3) => e3.cmsTranslation), _ = n((e3) => e3.allBookmarks), W = n((e3) => e3.deleteBookmarks), { isLoading: P } = W || {}, I = n((e3) => e3.cmsConfiguration), { manualRemoveBookmarks: M } = ((_c = (_b = (_a = I == null ? void 0 : I.data) == null ? void 0 : _a.modules) == null ? void 0 : _b.menu) == null ? void 0 : _c.continueWatching) || {}, { bookmarks: L, adultBookmarks: H } = _ || {}, { search: R } = t2, G = l(R) || {}, U = i(G.is_adult), O = U ? H : L, { data: V, error: F, isLoading: $ } = O || {}, q = g.SUBPAGE_CONTINUE_WATCHING, { error: z, loading: Q, data: w, id: J } = T, K = { continueWatchingTitle: c((_d = N.data.detail) == null ? void 0 : _d.detailPage, "continueWatching"), retryMessage: c((_e = N.data.tvCore) == null ? void 0 : _e.core, "genericErrorWeb"), selectAll: c((_g = (_f = N.data) == null ? void 0 : _f.continueWatching) == null ? void 0 : _g.page, "lblAll") }, { continueWatchingTitle: X, retryMessage: Y, selectAll: Z } = K, { assets: ee = [], title: te = X } = w || {}, ae = ee && ee.length || 0, [se, ne] = o.useState(true), [le, ie] = o.useState([]);
      B(Q), o.useEffect(() => (S({ navigation_id: J, navigation_name: te }), () => {
        e2(r.clearSubPage()), de();
      }), []), o.useEffect(() => {
        ce();
      }, [V, F]), o.useEffect(() => {
        e2(d.setSeoTags({ title: (w == null ? void 0 : w.title) || X }));
      }, [w]);
      const ce = () => {
        V ? e2(r.loadContinueWatchingSubPage(q, V)) : F && e2(r.errorContinueWatchingSubPage(F));
      }, oe = () => {
        v({ navigation_id: J, navigation_name: te });
      }, re = { analyticsEvent: C, extraEventParams: { navigation_id: J, navigation_name: te } }, de = () => {
        ne(true), ie([]), e2(u.updateAllSelectedbookmarksData({ checked: false, isAdult: U }));
      }, ge = { onDeleteCancel: de, selectedBookmarks: le }, ue = { selectAll: Z };
      return k.jsxs(k.Fragment, { children: [!!ae && k.jsxs(f, { "data-testid": "subpageData", children: [k.jsx(A, { title: te, itemsLength: ae, beforeBack: oe, enableEditMode: M, isEditBtnVisible: se, setEditButtonVisibility: () => {
        ne(false);
      }, onSelectAllClick: ({ event: t3 }) => {
        const { target: { checked: a2 } = {} } = t3;
        e2(u.updateAllSelectedbookmarksData({ checked: a2, isAdult: U })), ie(a2 ? Array.from(Array(V == null ? void 0 : V.length).keys()) : []);
      }, isSelectAllChecked: (V == null ? void 0 : V.length) === (le == null ? void 0 : le.length), translations: ue }), k.jsx(p, { children: k.jsx(h, { assets: ee, ...re, railType: b.RAIL_CONTINUE_WATCHING, gridType: m, hasHoverEffects: se, inEditMode: !se, onAssetEdit: ({ event: t3, itemIndex: a2 }) => {
        const s2 = ee && ee[a2];
        if (s2) {
          const { target: { checked: n2 } = {} } = t3;
          s2.checked = n2;
          const l2 = [...le];
          if (n2) l2.push(a2);
          else {
            const e3 = l2.indexOf(a2);
            e3 > -1 && l2.splice(e3, 1);
          }
          ie(l2), e2(u.updateAllSelectedbookmarksData({ checked: n2, bookmarkIndex: a2, isAdult: U }));
        }
      } }) })] }), (Q || P || $) && k.jsx(j, { className: "loader-center-absolute", testId: "subpageDataLoading", children: k.jsx(y, { visible: true }) }), z && !ae && !Q && k.jsxs(f, { "data-testid": "subpageDataError", children: [k.jsx(A, { title: te, itemsLength: ae, beforeBack: oe }), k.jsx(j, { className: "screen-center top-spacing", children: k.jsx(x, { fontSizeDesktop: "30px", message: (() => {
        const { httpStatusCode: e3 } = z || {};
        return e3 ? `${e3}: ${Y}` : Y;
      })(), retryHandler: () => {
        e2(r.setLoadingSubPage());
        const t3 = U ? u.fetchAdultBookmarks() : u.fetchBookmarks();
        e2(t3);
      } }) })] }), !ae && !z && !Q && k.jsxs(f, { "data-testid": "subpageRetry", children: [k.jsx(A, { title: te, itemsLength: ae }), k.jsx(E, { className: "screen-center top-spacing" })] }), !se && k.jsx(D, { ...ge })] });
    });
  } };
});
