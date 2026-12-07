System.register(["./index-legacy-Bf7P5a3V.js", "./DeleteMyContentItems-legacy-BAanyRO5.js", "./DeleteMyContentModal-legacy-B-Zc9a2N.js"], function(e, t) {
  "use strict";
  var l, s, n, a, c, o, i, d, r, g, p, b, m, u, x, C, D, h, f, k, E, R, j, T, y, N;
  return { setters: [(e2) => {
    l = e2.u, s = e2.p, n = e2.q, a = e2.n, c = e2.j, o = e2.bA, i = e2.D, d = e2.bB, r = e2.w, g = e2.bC, p = e2.aO, b = e2.P, m = e2.B, u = e2.a, x = e2.b, C = e2.T, D = e2.aN, h = e2.r, f = e2.ig, k = e2.aP, E = e2.aR, R = e2.aH, j = e2.aY, T = e2.aK;
  }, (e2) => {
    y = e2.D;
  }, (e2) => {
    N = e2.D;
  }], execute: function() {
    const t2 = l.div.withConfig({ componentId: "sc-7e493cb-0" })(["margin:40px auto;flex-direction:column;p{font-size:", ";line-height:", ";margin-bottom:10px;text-align:center;color:", ";}.btn{width:100%;max-width:80%;padding:18px;transition:background 300ms ease-out;margin-top:10px;display:block;border-radius:3px;text-transform:uppercase;}.ok-btn{background:", ";&:hover{background:", ";}}.cancel-btn{background:rgba(255,255,255,0.25);}"], s.subHeading, n.TWENTY_FIVE, a.fadedBlack, a.magenta, a.hoverMagenta), S = (e2) => {
      const { showModal: l2, onCancelClick: s2, onOkClick: n2, title: a2, description: u2, labelDelete: x2, labelCancel: C2, className: D2 } = e2 || {};
      return c.jsx(o, { close: s2, isOpen: l2, contentClass: `series-recordings-subpage-modal ${D2}`, children: c.jsxs(i, { role: r.ROLE_REGION, ariaLabelledby: d, children: [c.jsx(g, { showClose: false, title: a2, className: "series-recordings-subpage-header", titleImage: p }), c.jsxs(t2, { className: "flex-center", children: [c.jsx(b, { className: "paragraph-sub", text: u2 }), c.jsx(m, { text: x2, buttonHandler: n2, className: "btn ok-btn" }), c.jsx(m, { text: C2, buttonHandler: s2, className: "btn cancel-btn" })] })] }) });
    };
    e("D", (e2) => {
      var _a, _b, _c, _d, _e;
      const { onDeleteCancel: t3, type: l2, clearSelectedRecordings: s2, resetAfterDeleteRecordings: n2, getRecordingsToDelete: a2, selectedRecordingsSize: o2, seriesName: i2, isSelectAllChecked: d2, isSeriesSubPage: r2 = false } = e2 || {}, g2 = u(), p2 = x((e3) => e3.deleteRecordings), b2 = x((e3) => e3.cmsTranslation), { data: m2, error: A } = p2 || {}, O = (_a = b2.data.myRecording) == null ? void 0 : _a.seriesSubpage, w = (_b = b2.data.myRecording) == null ? void 0 : _b.recording, I = (_c = b2.data.detail) == null ? void 0 : _c.detailPage, M = C(I, "recordingActionFailedTryAgain"), H = C(O, "recordedDeleteAllEpisodesDescription"), v = D(O.recordedDeleteAllEpisodesTitle, [i2]), B = C(O, "recordedDeleteSelectedEpisodesDescription"), F = C(O, "recordedDeleteSelectedEpisodesTitle"), P = C(O, "scheduledCancelAllEpisodesDescription"), Y = D(O == null ? void 0 : O.scheduledCancelAllEpisodesTitle, [i2]), z = C(O, "scheduledCancelSelectedEpisodesDescription"), L = C(O, "scheduledCancelSelectedEpisodesTitle"), _ = C(O, "recordedDeleteSelected"), q = C(O, "promptNo"), G = C(O, "promptYes"), K = C(w, "lblDelete"), V = C(w, "lblCancel"), { error: W } = m2 || {}, [$, J] = h.useState(false);
      h.useEffect(() => () => {
        g2(f.resetDeleteContentRecordings());
      }, []), h.useEffect(() => {
        if (null === W) Q();
        else if (W && W.code) {
          g2(k.loadRecordings(false));
          const e3 = E(parseInt(W.code));
          U(e3), Q();
        }
      }, [W]), h.useEffect(() => {
        var _a2, _b2;
        if (A) {
          const e3 = E((_b2 = (_a2 = A == null ? void 0 : A.response) == null ? void 0 : _a2.data) == null ? void 0 : _b2.code);
          U(e3), Q();
        }
      }, [A]);
      const Q = () => {
        s2(), n2();
      }, U = (e3 = false) => {
        const t4 = j(e3, M);
        g2(R.setHeaderInfoMessage(t4));
      }, X = () => {
        o2 && (g2(k.loadRecordings(true)), g2(f.deleteContentRecordings(a2(), l2)), Z());
      }, Z = () => {
        J(false);
      }, ee = () => l2 === T.RECORDED ? d2 ? { title: v, description: H } : { title: F, description: B } : d2 ? { title: Y, description: P } : { title: L, description: z }, te = { showModal: $, onOkClick: X, onCancelClick: Z, className: "myContent-delete-modal", title: ((_d = ee()) == null ? void 0 : _d.title) || "", description: ((_e = ee()) == null ? void 0 : _e.description) || "", labelDelete: G, labelCancel: q }, le = { showModal: $, onOkClick: X, onCancelClick: Z, className: "myContent-delete-modal", translations: { message: _, labelOkText: G, labelCancelText: q } };
      return c.jsxs(c.Fragment, { children: [c.jsx(y, { className: "fadeInFlex", onCancel: () => {
        t3(), s2();
      }, onDelete: () => {
        o2 && J(true);
      }, deleteText: K, cancelText: V, isDeleteDisabled: !o2 }), r2 && c.jsx(S, { ...te }), !r2 && c.jsx(N, { ...le })] });
    });
  } };
});
