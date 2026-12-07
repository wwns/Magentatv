import { u as e, p as a, q as s, n as t, e as n, r as i, j as r, s as d, f as c, g as l, eE as o, ab as u, b as p, T as b, cM as m, iG as f, a5 as h, eB as x, aQ as S, ak as g, fA as y, iH as v, hV as k, i3 as E, D as w, i2 as j, a8 as R, a_ as T, a$ as N } from "./index-Dm4QOFeS.js";
const _ = e.div.withConfig({ componentId: "sc-6582a7f3-0" })(["padding-top:52px;display:flex;justify-content:center;.nps-label{width:100%;font-size:", ";line-height:", ";margin-top:52px;}.nps-survey{max-width:848px;display:flex;flex-direction:column;align-items:center;}.nps-input{width:100%;height:252px;padding:4px;margin:20px 0;font-size:", ";resize:none;}.nps-submit-button-wrapper{width:100%;display:flex;justify-content:flex-end;}.nps-submit{width:100px;height:52px;background-color:", ";color:", ";cursor:pointer;}@media (max-width:", "px){padding:50px;.nps-label{width:100%;}.nps-input{width:100%;}.nps-submit-button-wrapper{width:100%;}}.nps-submit:disabled{cursor:auto;opacity:0.6;}.nps-input:read-only{cursor:auto;opacity:0.6;}}"], a.FORTY, s.FIFTY, a.TWENTY_THREE, t.magenta, t.white, n.tabletPortrait), I = e.div.withConfig({ componentId: "sc-6582a7f3-1" })(["position:absolute;&.center-loader{display:flex;justify-content:center;align-items:center;height:100%;}"]), C = e.textarea.withConfig({ componentId: "sc-266e743f-0" })([""]), D = (e2, a2) => {
  const { value: s2, className: t2, placeholder: n2, id: i2, testId: d2 = "", maxLength: c2, minLength: l2, onChange: o2, readOnly: u2 = false } = e2;
  return r.jsx(C, { className: t2, ref: a2, id: i2, "data-testid": d2, placeholder: n2, maxLength: c2, minLength: l2, value: s2, onChange: o2, readOnly: u2 });
}, L = i.forwardRef(D), O = () => {
  var e2, a2;
  const [s2] = o(), t2 = u(), [C2, D2] = i.useState(false), [O2, P] = i.useState(""), [Y, U] = i.useState(false), [A, B] = i.useState(true), [F, V] = i.useState(null), M = p((e3) => e3.cmsTranslation), z = i.useRef(null), { search: G } = t2, H = Y || !(O2 && (null == (e2 = O2.trim()) ? void 0 : e2.length) >= 10), q = null == (a2 = M.data.survey) ? void 0 : a2.survey, Q = { feedbackAlreadySubmitted: b(q, "feedbackAlreadySubmitted"), feedbackDescription: b(q, "feedbackDescription"), feedbackPlaceholder: b(q, "feedbackPlaceholder"), feedbackSubmitButtonTitle: b(q, "feedbackSubmitButtonTitle"), feedbackSubmitSuccessMessage: b(q, "feedbackSubmitSuccessMessage"), invalidFeedbackErrorDescription: b(q, "invalidFeedbackErrorDescription") }, { feedbackAlreadySubmitted: W, feedbackDescription: $, feedbackPlaceholder: J, feedbackSubmitButtonTitle: K, feedbackSubmitSuccessMessage: X, invalidFeedbackErrorDescription: Z } = Q;
  i.useEffect(() => {
    const e3 = G || "", { surveyConfig: a3 = "" } = m(e3) || {}, s3 = f(a3) || {};
    V(s3);
    h(x.NPS_SURVEY) && (U(true), ae(W, N.ERROR)), B(false);
  }, []), i.useEffect(() => {
    D2(s2 > n.mobileLarge);
  }, [s2]);
  const ee = (e3) => {
    e3.preventDefault();
    const { userId: a3, surveyId: s3 } = F;
    a3 && s3 && O2 ? (((e4) => {
      const a4 = { ...e4, category: c.CATEGORIES.NPS_SURVEY, event_action: l.SURVEY_SUBMISSION, label_str: c.LABEL_STR.NPS_SURVEY };
      d(a4);
    })({ user_id: a3 || null, survey_id: s3 || null, feedback: O2.trim() }), R(x.NPS_SURVEY, { userId: a3, surveyId: s3 }), U(true), ae(X, N.SUCCESS)) : ae(Z, N.ERROR);
  }, ae = (e3, a3) => {
    const s3 = { message: r.jsx(T, { title: e3, toastType: a3 }) };
    z.current = S(z.current, s3);
  };
  return r.jsxs(_, { children: [A && r.jsx(I, { className: "center-loader", children: r.jsx(g, {}) }), !A && r.jsxs(y, { onSubmit: (e3) => ee(e3), className: "nps-survey", children: [r.jsx(v, { children: r.jsx(k, { showTitle: C2 }) }), r.jsx(E, { text: $, className: "nps-label" }), r.jsx(L, { value: O2, name: "user_input", maxLength: 500, className: "nps-input", placeholder: J, onChange: (e3) => P(e3.target.value), readOnly: Y }), r.jsx(w, { className: "nps-submit-button-wrapper", children: r.jsx(j, { inputType: "submit", className: "nps-submit", value: K, disabled: H }) })] })] });
};
export { O as Component };
