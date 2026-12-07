import { u as e, p as a, q as s, n as t, a as o, Q as n, b as i, T as r, r as l, j as c, bA as d, D as p, bB as m, w as x, bC as g, P as b, B as h, aK as u, gv as f, gu as R, dq as j } from "./index-Dm4QOFeS.js";
import { a as C } from "./actions-C5sFecxM.js";
const D = e.div.withConfig({ componentId: "sc-f76bd73f-0" })(["margin:40px auto;flex-direction:column;p{font-size:", ";line-height:", ";margin-bottom:10px;text-align:center;color:", ";}.btn{width:360px;padding:18px;margin-top:10px;display:block;text-transform:uppercase;}"], a.subHeading, s.height40, t.fadedBlack), H = () => {
  var e2;
  const a2 = o(), s2 = n(), t2 = i((e3) => e3.cmsTranslation), H2 = i((e3) => e3.cmsConfiguration), v = i((e3) => e3.recordingsHomeRailModal), y = null == (e2 = t2.data.myRecording) ? void 0 : e2.recording, E = r(y, "optionPromptDescription"), w = r(y, "optionPromptRecordedTitle"), N = r(y, "optionPromptScheduledTitle"), O = r(y, "optionPromptCancelTitle"), { showPopup: P, data: k } = v || {}, { title: T, cta: B } = k || {}, L = null == H2 ? void 0 : H2.data.modules.recordings;
  l.useEffect(() => () => {
    a2(C.resetRecordingsHomeRailData());
  }, []);
  const S = () => {
    a2(C.resetRecordingsHomeRailData());
  }, q = (e3) => {
    const { target: { id: a3 = "" } = {} } = e3 || {}, t3 = f({ cta: B, isRecordingV3Api: R(L), isSeries: true, type: a3 }), o2 = j(t3.deeplink);
    s2("/".concat(o2));
  };
  return c.jsx(c.Fragment, { children: c.jsx(d, { close: S, isOpen: P, contentClass: "recordings-home-rail-modal", closeOnOverlayClick: true, children: c.jsxs(p, { role: x.ROLE_REGION, ariaLabelledby: m, children: [c.jsx(g, { showBack: false, showClose: false, title: T, className: "popup-header-recordings-home-rail-modal" }), c.jsxs(D, { className: "flex-center", children: [c.jsx(b, { text: E }), c.jsx(h, { className: "btn theme-btn", text: w, id: u.RECORDED, buttonHandler: q }), c.jsx(h, { className: "btn secondary-btn", text: N, buttonHandler: q, id: u.SCHEDULED }), c.jsx(h, { className: "btn secondary-btn", text: O, buttonHandler: S })] })] }) }) });
};
export { H as R };
