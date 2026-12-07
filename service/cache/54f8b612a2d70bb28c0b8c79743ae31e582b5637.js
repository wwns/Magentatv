System.register(["./index-legacy-Bf7P5a3V.js", "./actions-legacy-Ce3PK6qb.js"], function(e, t) {
  "use strict";
  var n, o, s, a, i, r, c, l, d, p, m, g, x, u, b, h, f, R, j, y, C, D;
  return { setters: [(e2) => {
    n = e2.u, o = e2.p, s = e2.q, a = e2.n, i = e2.a, r = e2.Q, c = e2.b, l = e2.T, d = e2.r, p = e2.j, m = e2.bA, g = e2.D, x = e2.bB, u = e2.w, b = e2.bC, h = e2.P, f = e2.B, R = e2.aK, j = e2.gv, y = e2.gu, C = e2.dq;
  }, (e2) => {
    D = e2.a;
  }], execute: function() {
    const t2 = n.div.withConfig({ componentId: "sc-f76bd73f-0" })(["margin:40px auto;flex-direction:column;p{font-size:", ";line-height:", ";margin-bottom:10px;text-align:center;color:", ";}.btn{width:360px;padding:18px;margin-top:10px;display:block;text-transform:uppercase;}"], o.subHeading, s.height40, a.fadedBlack);
    e("R", () => {
      var _a;
      const e2 = i(), n2 = r(), o2 = c((e3) => e3.cmsTranslation), s2 = c((e3) => e3.cmsConfiguration), a2 = c((e3) => e3.recordingsHomeRailModal), H = (_a = o2.data.myRecording) == null ? void 0 : _a.recording, E = l(H, "optionPromptDescription"), w = l(H, "optionPromptRecordedTitle"), N = l(H, "optionPromptScheduledTitle"), O = l(H, "optionPromptCancelTitle"), { showPopup: P, data: k } = a2 || {}, { title: v, cta: T } = k || {}, B = s2 == null ? void 0 : s2.data.modules.recordings;
      d.useEffect(() => () => {
        e2(D.resetRecordingsHomeRailData());
      }, []);
      const S = () => {
        e2(D.resetRecordingsHomeRailData());
      }, L = (e3) => {
        const { target: { id: t3 = "" } = {} } = e3 || {}, o3 = j({ cta: T, isRecordingV3Api: y(B), isSeries: true, type: t3 }), s3 = C(o3.deeplink);
        n2(`/${s3}`);
      };
      return p.jsx(p.Fragment, { children: p.jsx(m, { close: S, isOpen: P, contentClass: "recordings-home-rail-modal", closeOnOverlayClick: true, children: p.jsxs(g, { role: u.ROLE_REGION, ariaLabelledby: x, children: [p.jsx(b, { showBack: false, showClose: false, title: v, className: "popup-header-recordings-home-rail-modal" }), p.jsxs(t2, { className: "flex-center", children: [p.jsx(h, { text: E }), p.jsx(f, { className: "btn theme-btn", text: w, id: R.RECORDED, buttonHandler: L }), p.jsx(f, { className: "btn secondary-btn", text: N, buttonHandler: L, id: R.SCHEDULED }), p.jsx(f, { className: "btn secondary-btn", text: O, buttonHandler: S })] })] }) }) });
    });
  } };
});
