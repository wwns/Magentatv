import { s as e, f as t, g as s, fn as a, a as n, b as l, T as o, r as c, f6 as i, cS as r, aH as d, j as T } from "./index-Dm4QOFeS.js";
import { D as C } from "./DeleteMyContentItems-DQAqUlY0.js";
import { D as L } from "./DeleteMyContentModal-Cqxspg7y.js";
const S = (S2) => {
  var g;
  const { onCancelClick: u, setEditButtonVisible: A, assets: D, onSubpageWatchListDeleteSuccess: I, setDeleteContentLoader: m } = S2, E = n(), p = l((e2) => e2.contentWatchlist), f = l((e2) => e2.cmsTranslation), { deleteApiResponse: b, deleteApiError: _ } = p || {}, { delete_action: h } = b || {}, W = null == (g = f.data.watchlist) ? void 0 : g.watchlistPage, P = o(W, "lblCancel"), H = o(W, "lblDelete"), N = o(W, "promptMessage"), x = o(W, "removePromptNo"), R = o(W, "removePromptYes"), [k, v] = c.useState(false), [j, M] = c.useState([]);
  c.useEffect(() => {
    if (D) {
      const e2 = ((e3) => {
        const t2 = [];
        return e3.map((e4) => {
          true === e4.checked && t2.push(a(e4));
        }), t2;
      })(D);
      M(e2);
    }
    return () => {
      E(i.resetDeleteResponse());
    };
  }, [D]), c.useEffect(() => {
    var a2;
    b && (a2 = { unpin_count: j.length }, e({ ...a2, category: t.CATEGORIES.WATCHLIST, event_action: s.UNPIN_WATCHLIST_COMPLETED, label_str: t.LABEL_STR.WATCHLIST }), null === h ? I && I() : I && E(r.updateAllSelectedAssetsData({ checked: false })), A(true));
  }, [b]), c.useEffect(() => {
    h && (E(i.updateAllWatchlistAssetsChecked(false)), y({ isLoadingSubPage: false, isDeleteContentLoader: false }), O());
  }, [h]), c.useEffect(() => {
    _ && (O(), E(i.resetDeleteResponse()), A(true), u && u(), y({ isLoadingSubPage: false, isDeleteContentLoader: false }));
  }, [_]);
  const y = (e2) => {
    if (I) {
      const { isLoadingSubPage: t2, isDeleteContentLoader: s2 } = e2 || {};
      E(r.setLoadingSubPage(t2)), m && m(s2);
    }
  }, O = () => {
    E(d.setHeaderInfoMessage());
  }, B = () => {
    v(false);
  }, w = { showModal: k, onOkClick: () => {
    j.length && (I ? y({ isLoadingSubPage: true, isDeleteContentLoader: true }) : E(i.enableLoading()), E(i.deleteContentWatchlist(j)), B());
  }, onCancelClick: B, className: "myContent-delete-modal", translations: { message: N, labelOkText: R, labelCancelText: x } };
  return T.jsxs(T.Fragment, { children: [T.jsx(C, { className: "fadeInFlex", onCancel: () => {
    e({ category: t.CATEGORIES.WATCHLIST, event_action: s.UNPIN_WATCHLIST_CANCELLED, label_str: t.LABEL_STR.WATCHLIST }), u && u();
  }, onDelete: () => {
    j.length && (e({ category: t.CATEGORIES.WATCHLIST, event_action: s.UNPIN_WATCHLIST_INITIATED, label_str: t.LABEL_STR.WATCHLIST }), v(true));
  }, deleteText: H, cancelText: P, isDeleteDisabled: !j.length }), T.jsx(L, { ...w })] });
};
export { S as D };
