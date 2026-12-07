System.register(["./index-legacy-Bf7P5a3V.js", "./DeleteMyContentItems-legacy-BAanyRO5.js", "./DeleteMyContentModal-legacy-B-Zc9a2N.js"], function(e, t) {
  "use strict";
  var s, n, a, l, o, c, i, r, T, d, C, L, g, u;
  return { setters: [(e2) => {
    s = e2.s, n = e2.f, a = e2.g, l = e2.fn, o = e2.a, c = e2.b, i = e2.T, r = e2.r, T = e2.f6, d = e2.cS, C = e2.aH, L = e2.j;
  }, (e2) => {
    g = e2.D;
  }, (e2) => {
    u = e2.D;
  }], execute: function() {
    e("D", (e2) => {
      var _a;
      const { onCancelClick: t2, setEditButtonVisible: S, assets: A, onSubpageWatchListDeleteSuccess: D, setDeleteContentLoader: I } = e2, E = o(), b = c((e3) => e3.contentWatchlist), f = c((e3) => e3.cmsTranslation), { deleteApiResponse: _, deleteApiError: h } = b || {}, { delete_action: m } = _ || {}, p = (_a = f.data.watchlist) == null ? void 0 : _a.watchlistPage, W = i(p, "lblCancel"), P = i(p, "lblDelete"), H = i(p, "promptMessage"), N = i(p, "removePromptNo"), x = i(p, "removePromptYes"), [y, R] = r.useState(false), [k, j] = r.useState([]);
      r.useEffect(() => {
        if (A) {
          const e3 = ((e4) => {
            const t3 = [];
            return e4.map((e5) => {
              true === e5.checked && t3.push(l(e5));
            }), t3;
          })(A);
          j(e3);
        }
        return () => {
          E(T.resetDeleteResponse());
        };
      }, [A]), r.useEffect(() => {
        var e3;
        _ && (e3 = { unpin_count: k.length }, s({ ...e3, category: n.CATEGORIES.WATCHLIST, event_action: a.UNPIN_WATCHLIST_COMPLETED, label_str: n.LABEL_STR.WATCHLIST }), null === m ? D && D() : D && E(d.updateAllSelectedAssetsData({ checked: false })), S(true));
      }, [_]), r.useEffect(() => {
        m && (E(T.updateAllWatchlistAssetsChecked(false)), v({ isLoadingSubPage: false, isDeleteContentLoader: false }), M());
      }, [m]), r.useEffect(() => {
        h && (M(), E(T.resetDeleteResponse()), S(true), t2 && t2(), v({ isLoadingSubPage: false, isDeleteContentLoader: false }));
      }, [h]);
      const v = (e3) => {
        if (D) {
          const { isLoadingSubPage: t3, isDeleteContentLoader: s2 } = e3 || {};
          E(d.setLoadingSubPage(t3)), I && I(s2);
        }
      }, M = () => {
        E(C.setHeaderInfoMessage());
      }, O = () => {
        R(false);
      }, B = { showModal: y, onOkClick: () => {
        k.length && (D ? v({ isLoadingSubPage: true, isDeleteContentLoader: true }) : E(T.enableLoading()), E(T.deleteContentWatchlist(k)), O());
      }, onCancelClick: O, className: "myContent-delete-modal", translations: { message: H, labelOkText: x, labelCancelText: N } };
      return L.jsxs(L.Fragment, { children: [L.jsx(g, { className: "fadeInFlex", onCancel: () => {
        s({ category: n.CATEGORIES.WATCHLIST, event_action: a.UNPIN_WATCHLIST_CANCELLED, label_str: n.LABEL_STR.WATCHLIST }), t2 && t2();
      }, onDelete: () => {
        k.length && (s({ category: n.CATEGORIES.WATCHLIST, event_action: a.UNPIN_WATCHLIST_INITIATED, label_str: n.LABEL_STR.WATCHLIST }), R(true));
      }, deleteText: P, cancelText: W, isDeleteDisabled: !k.length }), L.jsx(u, { ...B })] });
    });
  } };
});
