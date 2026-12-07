System.register(["./index-legacy-Bf7P5a3V.js", "./SubPageHeader-legacy-CtIK3g6U.js", "./NoContentAvailable-legacy-6-aeDWxR.js", "./DeleteContentRecordings-legacy-C_QdlBN8.js", "./useFooterContext-legacy-DjL8pAhB.js", "./Back-legacy-B1T2czT3.js", "./SelectAll-legacy-VzUZRLRb.js", "./DeleteMyContentItems-legacy-BAanyRO5.js", "./DeleteMyContentModal-legacy-B-Zc9a2N.js"], function(e, t) {
  "use strict";
  var n, s, i, l, r, a, c, o, d, g, E, h, p, u, m, S, R, T, _, A, C, D, f, x, b, y, M, O, j, N, I, v, k, H, L, B;
  return { setters: [(e2) => {
    n = e2.u, s = e2.R, i = e2.cd, l = e2.e, r = e2.S, a = e2.j, c = e2.c_, o = e2.eO, d = e2.r, g = e2.cU, E = e2.a2, h = e2.D, p = e2._, u = e2.e$, m = e2.aK, S = e2.a, R = e2.Q, T = e2.b, _ = e2.T, A = e2.gy, C = e2.gz, D = e2.a5, f = e2.b1, x = e2.gA, b = e2.am, y = e2.cP, M = e2.aP, O = e2.f4, j = e2.by, N = e2.gB, I = e2.dq, v = e2.gC;
  }, (e2) => {
    k = e2.S;
  }, (e2) => {
    H = e2.N;
  }, (e2) => {
    L = e2.D;
  }, (e2) => {
    B = e2.u;
  }, null, null, null, null], execute: function() {
    const t2 = n.section.withConfig({ componentId: "sc-d9070c1d-0" })(["min-height:", ";padding:", ";padding-bottom:", ";overflow:visible;.edit{margin:40px 0 25px 0;}.centre-message{display:flex;width:100%;justify-content:center;align-items:center;height:40vh;top:0;left:0;@media (max-width:", "px){height:35vh;}}@media (max-width:", "px){padding:", ";padding-bottom:", ";}@media (max-width:", "px){padding:", ";padding-bottom:", ";}"], (e2) => `calc(100vh - ${e2.footerHeight})`, s.WEB, i.ROW_BOTTOM, l.tabletLandscape, l.tabletPortrait, s.TABLET, i.ROW_BOTTOM, r, s.MOBILE, i.ROW_BOTTOM), w = n.section.withConfig({ componentId: "sc-d9070c1d-1" })(["overflow:visible;"]), G = () => a.jsx(c, { gridType: o }), P = (e2) => {
      const { data: n2 = [], loading: s2, error: i2, enableEdit: l2 = false, railType: r2, onSelectAsset: c2, retryHandler: m2, onSelectAllClick: S2 = () => {
      }, isSelectAllChecked: R2, subPageTransitions: T2, footerHeight: _2, onClickAsset: A2, clearSelectedRecordings: C2, resetRecordingsEditMode: D2, getRecordingsToDelete: f2, selectedRecordingsSize: x2, type: b2, isSortingApplicable: y2 = false } = e2 || {}, { retryMessage: M2, title: O2, noContentAvailableMessage: j2 = "", selectAll: N2 = "" } = T2 || {}, [I2, v2] = d.useState(true), B2 = n2 && n2.length || 0, P2 = b2 === u.RECORDING ? `${E.MY_RECORDINGS_SUBAPGE}:${O2}` : "", z2 = { selectAll: N2 };
      return a.jsxs(t2, { footerHeight: _2, children: [a.jsx(k, { title: O2, itemsLength: B2, enableEditMode: l2, onSelectAllClick: S2, isSelectAllChecked: R2, setEditButtonVisibility: v2, isEditBtnVisible: I2, isSortingApplicable: y2, isSortingDisabled: l2 && !I2, translations: z2, ariaExpanded: true, shouldAddSkipContentId: true }), !s2 && !!B2 && a.jsx(w, { children: a.jsx(g, { assets: n2, railType: r2, gridType: o, hasHoverEffects: I2, inEditMode: !I2, onAssetEdit: ({ assetData: e3, event: t3, itemIndex: n3 }) => {
        c2({ assetData: e3, event: t3, itemIndex: n3 });
      }, clickHandler: A2, type: b2, eventValue: P2 }) }), s2 && a.jsx(G, {}), !s2 && i2 && !B2 && a.jsx(h, { className: "centre-message", children: a.jsx(p, { fontSizeDesktop: "30px", message: M2, retryHandler: m2 }) }), !s2 && !B2 && !i2 && a.jsx(H, { className: "centre-message", noDataText: j2 }), !I2 && !!B2 && a.jsx(L, { onDeleteCancel: () => {
        v2(true);
      }, resetAfterDeleteRecordings: () => {
        v2(true), D2();
      }, type: r2, clearSelectedRecordings: C2, getRecordingsToDelete: f2, selectedRecordingsSize: x2 })] });
    }, z = n.section.withConfig({ componentId: "sc-df63bdbe-0" })(["min-height:", ";padding:", ";.centre-message{display:flex;width:100%;justify-content:center;align-items:center;height:40vh;top:0;left:0;@media (max-width:", "px){height:35vh;}}@media (max-width:", "px){padding:", ";}"], (e2) => `calc(100vh - ${e2.footerHeight})`, s.WEB, l.tabletLandscape, l.tabletPortrait, s.TABLET_OR_MOBILE);
    e("Component", () => {
      var _a, _b, _c;
      const e2 = S(), t3 = R(), [n2, s2] = d.useState(null), i2 = T((e3) => e3.login), l2 = T((e3) => e3.cmsConfiguration), r2 = T((e3) => e3.recordings), c2 = T((e3) => e3.cmsTranslation), o2 = T((e3) => e3.initialConfiguration), g2 = T((e3) => e3.deleteRecordings), E2 = T((e3) => e3.sortingModal), h2 = (_a = c2.data.myRecording) == null ? void 0 : _a.recording, { enable: p2 } = l2.data.modules.menu.recording || {}, { data: L2 } = i2 || {}, { is_recording_enabled: w2 } = L2 || {}, G2 = (_c = (_b = window == null ? void 0 : window.location) == null ? void 0 : _b.pathname) == null ? void 0 : _c.split("/")[2], { loading: U, error: W, parsedRecordings: $ } = r2 || {}, { loading: Z } = g2 || {}, K = U || Z, Y = $[G2], q = (F = G2) === m.SCHEDULED ? m.SCHEDULED_RAIL_TITLE : `${F}RailTitle`;
      var F;
      const V = { upsaleMessage: _(h2, "upsaleMessage"), selectAll: _(h2, "lblAll"), railTitle: _(h2, q) }, { upsaleMessage: Q, selectAll: J, railTitle: X } = V, { handleFooter: ee } = B(K), te = o2.footerHeight, [ne, se] = d.useState(Y), { selectedSortingMethod: ie } = E2 || {}, le = d.useRef(/* @__PURE__ */ new Map()), [re, ae] = d.useState(le.current.size), ce = G2 === m.SCHEDULED ? C.SCHEDULED_RECORDING_SUBPAGE : C.RECORDED_RECORDING_SUBPAGE;
      d.useEffect(() => {
        e2(A.updateCurrentPage(ce));
        const n3 = D(f.LOCAL_SORTING_METHODS);
        (n3 == null ? void 0 : n3[ce]) || e2(A.updateSelectedSortingMethod(ce, x.MOST_RECENT, n3)), p2 || t3(b.HOME, { replace: true });
        const s3 = setTimeout(() => {
          ee(true), clearTimeout(s3);
        }, 10);
        if (y) return oe(), w2 && W && de(), () => {
          clearTimeout(s3), e2(M.setAllRecordingsChecked(false, G2)), e2(A.updateCurrentPage(null));
        };
      }, []), d.useEffect(() => {
        if (Y == null ? void 0 : Y.length) {
          const e3 = ge();
          se(e3);
        } else se(Y);
      }, [ie, Y]);
      const oe = () => {
        var _a2;
        const e3 = { lblEmptyRecordingDesc: _(h2, "lblEmptyRecordingDesc"), genericErrorWeb: _((_a2 = c2.data.tvCore) == null ? void 0 : _a2.core, "genericErrorWeb") }, { genericErrorWeb: t4, lblEmptyRecordingDesc: n3 } = e3;
        s2({ retryMessage: t4, title: X, noContentAvailableMessage: n3, selectAll: J });
      }, de = () => {
        O();
      }, ge = () => {
        const e3 = [...Y], t4 = ie[ce] || x.MOST_RECENT, n3 = G2 === m.SCHEDULED;
        return t4 === x.MOST_RECENT ? j(e3, N.MOST_AND_LEAST_RECENT_SORTING_KEY, n3) : t4 === x.LEAST_RECENT ? j(e3, N.MOST_AND_LEAST_RECENT_SORTING_KEY, !n3) : t4 === x.A_Z ? j(e3, N.A_Z_AND_Z_A_SORTING_KEY, true, false) : t4 === x.Z_A ? j(e3, N.A_Z_AND_Z_A_SORTING_KEY, false, false) : void 0;
      }, Ee = (e3, t4) => {
        le.current.has(e3) ? le.current.delete(e3) : le.current.set(e3, t4), ae(le.current.size);
      }, he = () => {
        le.current.clear(), ae(le.current.size);
      }, pe = () => {
        he(), e2(M.setAllRecordingsChecked(false, G2));
      };
      return a.jsxs(a.Fragment, { children: [w2 && a.jsx(a.Fragment, { children: a.jsx(P, { data: ne, loading: K, error: W, railType: G2, enableEdit: true, onSelectAsset: ({ assetData: t4, event: n3, itemIndex: s3 }) => {
        const { target: { checked: i3 } = {} } = n3;
        Ee(s3, t4), e2(M.updateRecordingChecked(t4, i3, G2));
      }, retryHandler: de, onSelectAllClick: ({ event: t4 }) => {
        const { target: { checked: n3 } = {} } = t4;
        n3 && (Y == null ? void 0 : Y.length) ? (e2(M.setAllRecordingsChecked(n3, G2)), Y.forEach((e3, t5) => {
          le.current.set(t5, e3);
        }), ae(le.current.size)) : pe();
      }, isSelectAllChecked: (Y == null ? void 0 : Y.length) === re, subPageTransitions: n2, footerHeight: te, clearSelectedRecordings: pe, getRecordingsToDelete: () => {
        const e3 = [];
        let t4 = {};
        return le.current.forEach((n3) => {
          var _a2;
          if (!n3.series_id && ((_a2 = n3.program_details[n3.program_id]) == null ? void 0 : _a2.length)) {
            const s3 = n3.program_details[n3.program_id];
            s3 == null ? void 0 : s3.forEach((n4) => {
              t4 = v(n4, G2);
              const { uniqueId: s4, ...i3 } = t4;
              e3.push({ ...i3 });
            });
          } else {
            t4 = v(n3, G2);
            const { uniqueId: s3, ...i3 } = t4;
            e3.push({ ...i3 });
          }
        }), e3;
      }, resetRecordingsEditMode: he, selectedRecordingsSize: re, isSortingApplicable: true, onClickAsset: (e3) => {
        var _a2;
        if (!((_a2 = e3 == null ? void 0 : e3.cta) == null ? void 0 : _a2.deeplink)) return;
        const n3 = I(e3.cta.deeplink);
        n3 && t3(`/${n3}`);
      }, type: u.RECORDING }) }), !w2 && a.jsxs(z, { footerHeight: te, children: [a.jsx(k, { title: n2 == null ? void 0 : n2.title }), a.jsx(H, { noDataText: Q, className: "centre-message" })] })] });
    });
  } };
});
