import { u as e, R as t, cd as s, e as i, S as n, j as a, c_ as l, eO as r, r as o, cU as c, a2 as d, D as g, _ as p, e$ as u, aK as E, a as h, Q as m, b as S, T as R, gy as T, gz as _, a5 as A, b1 as C, gA as f, am as D, cP as x, aP as v, f4 as b, by as M, gB as O, dq as j, gC as y } from "./index-Dm4QOFeS.js";
import { S as N } from "./SubPageHeader-Cjx1cP9N.js";
import { N as I } from "./NoContentAvailable-vI4BTEt8.js";
import { D as k } from "./DeleteContentRecordings-Bm77dLA-.js";
import { u as H } from "./useFooterContext-kGGhyXA5.js";
import "./Back-CV99xwKH.js";
import "./SelectAll-CrXkLOtX.js";
import "./DeleteMyContentItems-DQAqUlY0.js";
import "./DeleteMyContentModal-Cqxspg7y.js";
const L = e.section.withConfig({ componentId: "sc-d9070c1d-0" })(["min-height:", ";padding:", ";padding-bottom:", ";overflow:visible;.edit{margin:40px 0 25px 0;}.centre-message{display:flex;width:100%;justify-content:center;align-items:center;height:40vh;top:0;left:0;@media (max-width:", "px){height:35vh;}}@media (max-width:", "px){padding:", ";padding-bottom:", ";}@media (max-width:", "px){padding:", ";padding-bottom:", ";}"], (e2) => "calc(100vh - ".concat(e2.footerHeight, ")"), t.WEB, s.ROW_BOTTOM, i.tabletLandscape, i.tabletPortrait, t.TABLET, s.ROW_BOTTOM, n, t.MOBILE, s.ROW_BOTTOM), w = e.section.withConfig({ componentId: "sc-d9070c1d-1" })(["overflow:visible;"]), B = () => a.jsx(l, { gridType: r }), G = (e2) => {
  const { data: t2 = [], loading: s2, error: i2, enableEdit: n2 = false, railType: l2, onSelectAsset: E2, retryHandler: h2, onSelectAllClick: m2 = () => {
  }, isSelectAllChecked: S2, subPageTransitions: R2, footerHeight: T2, onClickAsset: _2, clearSelectedRecordings: A2, resetRecordingsEditMode: C2, getRecordingsToDelete: f2, selectedRecordingsSize: D2, type: x2, isSortingApplicable: v2 = false } = e2 || {}, { retryMessage: b2, title: M2, noContentAvailableMessage: O2 = "", selectAll: j2 = "" } = R2 || {}, [y2, H2] = o.useState(true), G2 = t2 && t2.length || 0, P2 = x2 === u.RECORDING ? "".concat(d.MY_RECORDINGS_SUBAPGE, ":").concat(M2) : "", z2 = { selectAll: j2 };
  return a.jsxs(L, { footerHeight: T2, children: [a.jsx(N, { title: M2, itemsLength: G2, enableEditMode: n2, onSelectAllClick: m2, isSelectAllChecked: S2, setEditButtonVisibility: H2, isEditBtnVisible: y2, isSortingApplicable: v2, isSortingDisabled: n2 && !y2, translations: z2, ariaExpanded: true, shouldAddSkipContentId: true }), !s2 && !!G2 && a.jsx(w, { children: a.jsx(c, { assets: t2, railType: l2, gridType: r, hasHoverEffects: y2, inEditMode: !y2, onAssetEdit: ({ assetData: e3, event: t3, itemIndex: s3 }) => {
    E2({ assetData: e3, event: t3, itemIndex: s3 });
  }, clickHandler: _2, type: x2, eventValue: P2 }) }), s2 && a.jsx(B, {}), !s2 && i2 && !G2 && a.jsx(g, { className: "centre-message", children: a.jsx(p, { fontSizeDesktop: "30px", message: b2, retryHandler: h2 }) }), !s2 && !G2 && !i2 && a.jsx(I, { className: "centre-message", noDataText: O2 }), !y2 && !!G2 && a.jsx(k, { onDeleteCancel: () => {
    H2(true);
  }, resetAfterDeleteRecordings: () => {
    H2(true), C2();
  }, type: l2, clearSelectedRecordings: A2, getRecordingsToDelete: f2, selectedRecordingsSize: D2 })] });
}, P = e.section.withConfig({ componentId: "sc-df63bdbe-0" })(["min-height:", ";padding:", ";.centre-message{display:flex;width:100%;justify-content:center;align-items:center;height:40vh;top:0;left:0;@media (max-width:", "px){height:35vh;}}@media (max-width:", "px){padding:", ";}"], (e2) => "calc(100vh - ".concat(e2.footerHeight, ")"), t.WEB, i.tabletLandscape, i.tabletPortrait, t.TABLET_OR_MOBILE), z = () => {
  var e2, t2, s2;
  const i2 = h(), n2 = m(), [l2, r2] = o.useState(null), c2 = S((e3) => e3.login), d2 = S((e3) => e3.cmsConfiguration), g2 = S((e3) => e3.recordings), p2 = S((e3) => e3.cmsTranslation), k2 = S((e3) => e3.initialConfiguration), L2 = S((e3) => e3.deleteRecordings), w2 = S((e3) => e3.sortingModal), B2 = null == (e2 = p2.data.myRecording) ? void 0 : e2.recording, { enable: z2 } = d2.data.modules.menu.recording || {}, { data: U } = c2 || {}, { is_recording_enabled: W } = U || {}, Z = null == (s2 = null == (t2 = null == window ? void 0 : window.location) ? void 0 : t2.pathname) ? void 0 : s2.split("/")[2], { loading: K, error: Y, parsedRecordings: q } = g2 || {}, { loading: F } = L2 || {}, V = K || F, $ = q[Z], Q = (J = Z) === E.SCHEDULED ? E.SCHEDULED_RAIL_TITLE : "".concat(J, "RailTitle");
  var J;
  const X = { upsaleMessage: R(B2, "upsaleMessage"), selectAll: R(B2, "lblAll"), railTitle: R(B2, Q) }, { upsaleMessage: ee, selectAll: te, railTitle: se } = X, { handleFooter: ie } = H(V), ne = k2.footerHeight, [ae, le] = o.useState($), { selectedSortingMethod: re } = w2 || {}, oe = o.useRef(/* @__PURE__ */ new Map()), [ce, de] = o.useState(oe.current.size), ge = Z === E.SCHEDULED ? _.SCHEDULED_RECORDING_SUBPAGE : _.RECORDED_RECORDING_SUBPAGE;
  o.useEffect(() => {
    i2(T.updateCurrentPage(ge));
    const e3 = A(C.LOCAL_SORTING_METHODS);
    (null == e3 ? void 0 : e3[ge]) || i2(T.updateSelectedSortingMethod(ge, f.MOST_RECENT, e3)), z2 || n2(D.HOME, { replace: true });
    const t3 = setTimeout(() => {
      ie(true), clearTimeout(t3);
    }, 10);
    if (x) return pe(), W && Y && ue(), () => {
      clearTimeout(t3), i2(v.setAllRecordingsChecked(false, Z)), i2(T.updateCurrentPage(null));
    };
  }, []), o.useEffect(() => {
    if (null == $ ? void 0 : $.length) {
      const e3 = Ee();
      le(e3);
    } else le($);
  }, [re, $]);
  const pe = () => {
    var e3;
    const t3 = { lblEmptyRecordingDesc: R(B2, "lblEmptyRecordingDesc"), genericErrorWeb: R(null == (e3 = p2.data.tvCore) ? void 0 : e3.core, "genericErrorWeb") }, { genericErrorWeb: s3, lblEmptyRecordingDesc: i3 } = t3;
    r2({ retryMessage: s3, title: se, noContentAvailableMessage: i3, selectAll: te });
  }, ue = () => {
    b();
  }, Ee = () => {
    const e3 = [...$], t3 = re[ge] || f.MOST_RECENT, s3 = Z === E.SCHEDULED;
    return t3 === f.MOST_RECENT ? M(e3, O.MOST_AND_LEAST_RECENT_SORTING_KEY, s3) : t3 === f.LEAST_RECENT ? M(e3, O.MOST_AND_LEAST_RECENT_SORTING_KEY, !s3) : t3 === f.A_Z ? M(e3, O.A_Z_AND_Z_A_SORTING_KEY, true, false) : t3 === f.Z_A ? M(e3, O.A_Z_AND_Z_A_SORTING_KEY, false, false) : void 0;
  }, he = (e3, t3) => {
    oe.current.has(e3) ? oe.current.delete(e3) : oe.current.set(e3, t3), de(oe.current.size);
  }, me = () => {
    oe.current.clear(), de(oe.current.size);
  }, Se = () => {
    me(), i2(v.setAllRecordingsChecked(false, Z));
  };
  return a.jsxs(a.Fragment, { children: [W && a.jsx(a.Fragment, { children: a.jsx(G, { data: ae, loading: V, error: Y, railType: Z, enableEdit: true, onSelectAsset: ({ assetData: e3, event: t3, itemIndex: s3 }) => {
    const { target: { checked: n3 } = {} } = t3;
    he(s3, e3), i2(v.updateRecordingChecked(e3, n3, Z));
  }, retryHandler: ue, onSelectAllClick: ({ event: e3 }) => {
    const { target: { checked: t3 } = {} } = e3;
    t3 && (null == $ ? void 0 : $.length) ? (i2(v.setAllRecordingsChecked(t3, Z)), $.forEach((e4, t4) => {
      oe.current.set(t4, e4);
    }), de(oe.current.size)) : Se();
  }, isSelectAllChecked: (null == $ ? void 0 : $.length) === ce, subPageTransitions: l2, footerHeight: ne, clearSelectedRecordings: Se, getRecordingsToDelete: () => {
    const e3 = [];
    let t3 = {};
    return oe.current.forEach((s3) => {
      var i3;
      if (!s3.series_id && (null == (i3 = s3.program_details[s3.program_id]) ? void 0 : i3.length)) {
        const i4 = s3.program_details[s3.program_id];
        null == i4 || i4.forEach((s4) => {
          t3 = y(s4, Z);
          const { uniqueId: i5, ...n3 } = t3;
          e3.push({ ...n3 });
        });
      } else {
        t3 = y(s3, Z);
        const { uniqueId: i4, ...n3 } = t3;
        e3.push({ ...n3 });
      }
    }), e3;
  }, resetRecordingsEditMode: me, selectedRecordingsSize: ce, isSortingApplicable: true, onClickAsset: (e3) => {
    var t3;
    if (!(null == (t3 = null == e3 ? void 0 : e3.cta) ? void 0 : t3.deeplink)) return;
    const s3 = j(e3.cta.deeplink);
    s3 && n2("/".concat(s3));
  }, type: u.RECORDING }) }), !W && a.jsxs(P, { footerHeight: ne, children: [a.jsx(N, { title: null == l2 ? void 0 : l2.title }), a.jsx(I, { noDataText: ee, className: "centre-message" })] })] });
};
export { z as Component };
