import { u as e, p as s, q as l, n as t, j as a, bA as n, D as o, bB as i, w as d, bC as c, aO as r, P as p, B as g, a as m, b, T as u, aN as x, r as C, ig as D, aP as h, aR as f, aH as k, aY as E, aK as R } from "./index-Dm4QOFeS.js";
import { D as j } from "./DeleteMyContentItems-DQAqUlY0.js";
import { D as T } from "./DeleteMyContentModal-Cqxspg7y.js";
const v = e.div.withConfig({ componentId: "sc-7e493cb-0" })(["margin:40px auto;flex-direction:column;p{font-size:", ";line-height:", ";margin-bottom:10px;text-align:center;color:", ";}.btn{width:100%;max-width:80%;padding:18px;transition:background 300ms ease-out;margin-top:10px;display:block;border-radius:3px;text-transform:uppercase;}.ok-btn{background:", ";&:hover{background:", ";}}.cancel-btn{background:rgba(255,255,255,0.25);}"], s.subHeading, l.TWENTY_FIVE, t.fadedBlack, t.magenta, t.hoverMagenta), N = (e2) => {
  const { showModal: s2, onCancelClick: l2, onOkClick: t2, title: m2, description: b2, labelDelete: u2, labelCancel: x2, className: C2 } = e2 || {};
  return a.jsx(n, { close: l2, isOpen: s2, contentClass: "series-recordings-subpage-modal ".concat(C2), children: a.jsxs(o, { role: d.ROLE_REGION, ariaLabelledby: i, children: [a.jsx(c, { showClose: false, title: m2, className: "series-recordings-subpage-header", titleImage: r }), a.jsxs(v, { className: "flex-center", children: [a.jsx(p, { className: "paragraph-sub", text: b2 }), a.jsx(g, { text: u2, buttonHandler: t2, className: "btn ok-btn" }), a.jsx(g, { text: x2, buttonHandler: l2, className: "btn cancel-btn" })] })] }) });
}, S = (e2) => {
  var s2, l2, t2, n2, o2;
  const { onDeleteCancel: i2, type: d2, clearSelectedRecordings: c2, resetAfterDeleteRecordings: r2, getRecordingsToDelete: p2, selectedRecordingsSize: g2, seriesName: v2, isSelectAllChecked: S2, isSeriesSubPage: y = false } = e2 || {}, A = m(), O = b((e3) => e3.deleteRecordings), w = b((e3) => e3.cmsTranslation), { data: I, error: M } = O || {}, H = null == (s2 = w.data.myRecording) ? void 0 : s2.seriesSubpage, B = null == (l2 = w.data.myRecording) ? void 0 : l2.recording, F = null == (t2 = w.data.detail) ? void 0 : t2.detailPage, P = u(F, "recordingActionFailedTryAgain"), Y = u(H, "recordedDeleteAllEpisodesDescription"), z = x(H.recordedDeleteAllEpisodesTitle, [v2]), L = u(H, "recordedDeleteSelectedEpisodesDescription"), _ = u(H, "recordedDeleteSelectedEpisodesTitle"), q = u(H, "scheduledCancelAllEpisodesDescription"), G = x(null == H ? void 0 : H.scheduledCancelAllEpisodesTitle, [v2]), K = u(H, "scheduledCancelSelectedEpisodesDescription"), V = u(H, "scheduledCancelSelectedEpisodesTitle"), W = u(H, "recordedDeleteSelected"), J = u(H, "promptNo"), Q = u(H, "promptYes"), U = u(B, "lblDelete"), X = u(B, "lblCancel"), { error: Z } = I || {}, [$, ee] = C.useState(false);
  C.useEffect(() => () => {
    A(D.resetDeleteContentRecordings());
  }, []), C.useEffect(() => {
    if (null === Z) se();
    else if (Z && Z.code) {
      A(h.loadRecordings(false));
      const e3 = f(parseInt(Z.code));
      le(e3), se();
    }
  }, [Z]), C.useEffect(() => {
    var e3, s3;
    if (M) {
      const l3 = f(null == (s3 = null == (e3 = null == M ? void 0 : M.response) ? void 0 : e3.data) ? void 0 : s3.code);
      le(l3), se();
    }
  }, [M]);
  const se = () => {
    c2(), r2();
  }, le = (e3 = false) => {
    const s3 = E(e3, P);
    A(k.setHeaderInfoMessage(s3));
  }, te = () => {
    g2 && (A(h.loadRecordings(true)), A(D.deleteContentRecordings(p2(), d2)), ae());
  }, ae = () => {
    ee(false);
  }, ne = () => d2 === R.RECORDED ? S2 ? { title: z, description: Y } : { title: _, description: L } : S2 ? { title: G, description: q } : { title: V, description: K }, oe = { showModal: $, onOkClick: te, onCancelClick: ae, className: "myContent-delete-modal", title: (null == (n2 = ne()) ? void 0 : n2.title) || "", description: (null == (o2 = ne()) ? void 0 : o2.description) || "", labelDelete: Q, labelCancel: J }, ie = { showModal: $, onOkClick: te, onCancelClick: ae, className: "myContent-delete-modal", translations: { message: W, labelOkText: Q, labelCancelText: J } };
  return a.jsxs(a.Fragment, { children: [a.jsx(j, { className: "fadeInFlex", onCancel: () => {
    i2(), c2();
  }, onDelete: () => {
    g2 && ee(true);
  }, deleteText: U, cancelText: X, isDeleteDisabled: !g2 }), y && a.jsx(N, { ...oe }), !y && a.jsx(T, { ...ie })] });
};
export { S as D };
