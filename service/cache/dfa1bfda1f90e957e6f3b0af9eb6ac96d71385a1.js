import { a as e, ab as t, b as a, cM as s, cR as n, T as o, r as i, cS as l, ad as r, cT as c, d, j as u, cU as g, cV as m, H as k, D as h, ak as p, _ as b } from "./index-Dm4QOFeS.js";
import { S as v } from "./SubPageHeader-Cjx1cP9N.js";
import { s as j, G as f, a as x, c as A, b as S } from "./contentClicked-C-Z1KJXM.js";
import { N as C } from "./NoContentAvailable-vI4BTEt8.js";
import { u as E } from "./useFooterContext-kGGhyXA5.js";
import { D as B } from "./DeleteContinueWatching--kraL9w_.js";
import "./Back-CV99xwKH.js";
import "./SelectAll-CrXkLOtX.js";
import "./DeleteMyContentItems-DQAqUlY0.js";
import "./DeleteMyContentModal-Cqxspg7y.js";
const y = () => {
  var y2, D, T, N, _, W, P;
  const I = e(), M = t(), L = a((e2) => e2.subPage), H = a((e2) => e2.cmsTranslation), R = a((e2) => e2.allBookmarks), G = a((e2) => e2.deleteBookmarks), { isLoading: U } = G || {}, O = a((e2) => e2.cmsConfiguration), { manualRemoveBookmarks: V } = (null == (T = null == (D = null == (y2 = null == O ? void 0 : O.data) ? void 0 : y2.modules) ? void 0 : D.menu) ? void 0 : T.continueWatching) || {}, { bookmarks: F, adultBookmarks: q } = R || {}, { search: z } = M, Q = s(z) || {}, w = n(Q.is_adult), J = w ? q : F, { data: K, error: X, isLoading: Y } = J || {}, Z = c.SUBPAGE_CONTINUE_WATCHING, { error: $, loading: ee, data: te, id: ae } = L, se = { continueWatchingTitle: o(null == (N = H.data.detail) ? void 0 : N.detailPage, "continueWatching"), retryMessage: o(null == (_ = H.data.tvCore) ? void 0 : _.core, "genericErrorWeb"), selectAll: o(null == (P = null == (W = H.data) ? void 0 : W.continueWatching) ? void 0 : P.page, "lblAll") }, { continueWatchingTitle: ne, retryMessage: oe, selectAll: ie } = se, { assets: le = [], title: re = ne } = te || {}, ce = le && le.length || 0, [de, ue] = i.useState(true), [ge, me] = i.useState([]);
  E(ee), i.useEffect(() => (j({ navigation_id: ae, navigation_name: re }), () => {
    I(l.clearSubPage()), be();
  }), []), i.useEffect(() => {
    ke();
  }, [K, X]), i.useEffect(() => {
    I(r.setSeoTags({ title: (null == te ? void 0 : te.title) || ne }));
  }, [te]);
  const ke = () => {
    K ? I(l.loadContinueWatchingSubPage(Z, K)) : X && I(l.errorContinueWatchingSubPage(X));
  }, he = () => {
    S({ navigation_id: ae, navigation_name: re });
  }, pe = { analyticsEvent: A, extraEventParams: { navigation_id: ae, navigation_name: re } }, be = () => {
    ue(true), me([]), I(d.updateAllSelectedbookmarksData({ checked: false, isAdult: w }));
  }, ve = { onDeleteCancel: be, selectedBookmarks: ge }, je = { selectAll: ie };
  return u.jsxs(u.Fragment, { children: [!!ce && u.jsxs(f, { "data-testid": "subpageData", children: [u.jsx(v, { title: re, itemsLength: ce, beforeBack: he, enableEditMode: V, isEditBtnVisible: de, setEditButtonVisibility: () => {
    ue(false);
  }, onSelectAllClick: ({ event: e2 }) => {
    const { target: { checked: t2 } = {} } = e2;
    I(d.updateAllSelectedbookmarksData({ checked: t2, isAdult: w })), me(t2 ? Array.from(Array(null == K ? void 0 : K.length).keys()) : []);
  }, isSelectAllChecked: (null == K ? void 0 : K.length) === (null == ge ? void 0 : ge.length), translations: je }), u.jsx(x, { children: u.jsx(g, { assets: le, ...pe, railType: k.RAIL_CONTINUE_WATCHING, gridType: m, hasHoverEffects: de, inEditMode: !de, onAssetEdit: ({ event: e2, itemIndex: t2 }) => {
    const a2 = le && le[t2];
    if (a2) {
      const { target: { checked: s2 } = {} } = e2;
      a2.checked = s2;
      const n2 = [...ge];
      if (s2) n2.push(t2);
      else {
        const e3 = n2.indexOf(t2);
        e3 > -1 && n2.splice(e3, 1);
      }
      me(n2), I(d.updateAllSelectedbookmarksData({ checked: s2, bookmarkIndex: t2, isAdult: w }));
    }
  } }) })] }), (ee || U || Y) && u.jsx(h, { className: "loader-center-absolute", testId: "subpageDataLoading", children: u.jsx(p, { visible: true }) }), $ && !ce && !ee && u.jsxs(f, { "data-testid": "subpageDataError", children: [u.jsx(v, { title: re, itemsLength: ce, beforeBack: he }), u.jsx(h, { className: "screen-center top-spacing", children: u.jsx(b, { fontSizeDesktop: "30px", message: (() => {
    const { httpStatusCode: e2 } = $ || {};
    return e2 ? "".concat(e2, ": ").concat(oe) : oe;
  })(), retryHandler: () => {
    I(l.setLoadingSubPage());
    const e2 = w ? d.fetchAdultBookmarks() : d.fetchBookmarks();
    I(e2);
  } }) })] }), !ce && !$ && !ee && u.jsxs(f, { "data-testid": "subpageRetry", children: [u.jsx(v, { title: re, itemsLength: ce }), u.jsx(C, { className: "screen-center top-spacing" })] }), !de && u.jsx(B, { ...ve })] });
};
export { y as Component };
