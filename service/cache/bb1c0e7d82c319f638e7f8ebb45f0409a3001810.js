System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var s, a, n, i, r, c, d, l, o, u, p, b, m, f, h, x, g, S, y, k, v, E, w, j, R, T, N, _, I;
  return { setters: [(e2) => {
    s = e2.u, a = e2.p, n = e2.q, i = e2.n, r = e2.e, c = e2.r, d = e2.j, l = e2.s, o = e2.f, u = e2.g, p = e2.eE, b = e2.ab, m = e2.b, f = e2.T, h = e2.cM, x = e2.iG, g = e2.a5, S = e2.eB, y = e2.aQ, k = e2.ak, v = e2.fA, E = e2.iH, w = e2.hV, j = e2.i3, R = e2.D, T = e2.i2, N = e2.a8, _ = e2.a_, I = e2.a$;
  }], execute: function() {
    const t2 = s.div.withConfig({ componentId: "sc-6582a7f3-0" })(["padding-top:52px;display:flex;justify-content:center;.nps-label{width:100%;font-size:", ";line-height:", ";margin-top:52px;}.nps-survey{max-width:848px;display:flex;flex-direction:column;align-items:center;}.nps-input{width:100%;height:252px;padding:4px;margin:20px 0;font-size:", ";resize:none;}.nps-submit-button-wrapper{width:100%;display:flex;justify-content:flex-end;}.nps-submit{width:100px;height:52px;background-color:", ";color:", ";cursor:pointer;}@media (max-width:", "px){padding:50px;.nps-label{width:100%;}.nps-input{width:100%;}.nps-submit-button-wrapper{width:100%;}}.nps-submit:disabled{cursor:auto;opacity:0.6;}.nps-input:read-only{cursor:auto;opacity:0.6;}}"], a.FORTY, n.FIFTY, a.TWENTY_THREE, i.magenta, i.white, r.tabletPortrait), C = s.div.withConfig({ componentId: "sc-6582a7f3-1" })(["position:absolute;&.center-loader{display:flex;justify-content:center;align-items:center;height:100%;}"]), D = s.textarea.withConfig({ componentId: "sc-266e743f-0" })([""]), L = (e2, t3) => {
      const { value: s2, className: a2, placeholder: n2, id: i2, testId: r2 = "", maxLength: c2, minLength: l2, onChange: o2, readOnly: u2 = false } = e2;
      return d.jsx(D, { className: a2, ref: t3, id: i2, "data-testid": r2, placeholder: n2, maxLength: c2, minLength: l2, value: s2, onChange: o2, readOnly: u2 });
    }, O = c.forwardRef(L);
    e("Component", () => {
      var _a, _b;
      const [e2] = p(), s2 = b(), [a2, n2] = c.useState(false), [i2, D2] = c.useState(""), [L2, P] = c.useState(false), [Y, U] = c.useState(true), [A, B] = c.useState(null), F = m((e3) => e3.cmsTranslation), V = c.useRef(null), { search: M } = s2, z = L2 || !(i2 && ((_a = i2.trim()) == null ? void 0 : _a.length) >= 10), G = (_b = F.data.survey) == null ? void 0 : _b.survey, H = { feedbackAlreadySubmitted: f(G, "feedbackAlreadySubmitted"), feedbackDescription: f(G, "feedbackDescription"), feedbackPlaceholder: f(G, "feedbackPlaceholder"), feedbackSubmitButtonTitle: f(G, "feedbackSubmitButtonTitle"), feedbackSubmitSuccessMessage: f(G, "feedbackSubmitSuccessMessage"), invalidFeedbackErrorDescription: f(G, "invalidFeedbackErrorDescription") }, { feedbackAlreadySubmitted: q, feedbackDescription: Q, feedbackPlaceholder: W, feedbackSubmitButtonTitle: $, feedbackSubmitSuccessMessage: J, invalidFeedbackErrorDescription: K } = H;
      c.useEffect(() => {
        const e3 = M || "", { surveyConfig: t3 = "" } = h(e3) || {}, s3 = x(t3) || {};
        B(s3), g(S.NPS_SURVEY) && (P(true), Z(q, I.ERROR)), U(false);
      }, []), c.useEffect(() => {
        n2(e2 > r.mobileLarge);
      }, [e2]);
      const X = (e3) => {
        e3.preventDefault();
        const { userId: t3, surveyId: s3 } = A;
        t3 && s3 && i2 ? (((e4) => {
          const t4 = { ...e4, category: o.CATEGORIES.NPS_SURVEY, event_action: u.SURVEY_SUBMISSION, label_str: o.LABEL_STR.NPS_SURVEY };
          l(t4);
        })({ user_id: t3 || null, survey_id: s3 || null, feedback: i2.trim() }), N(S.NPS_SURVEY, { userId: t3, surveyId: s3 }), P(true), Z(J, I.SUCCESS)) : Z(K, I.ERROR);
      }, Z = (e3, t3) => {
        const s3 = { message: d.jsx(_, { title: e3, toastType: t3 }) };
        V.current = y(V.current, s3);
      };
      return d.jsxs(t2, { children: [Y && d.jsx(C, { className: "center-loader", children: d.jsx(k, {}) }), !Y && d.jsxs(v, { onSubmit: (e3) => X(e3), className: "nps-survey", children: [d.jsx(E, { children: d.jsx(w, { showTitle: a2 }) }), d.jsx(j, { text: Q, className: "nps-label" }), d.jsx(O, { value: i2, name: "user_input", maxLength: 500, className: "nps-input", placeholder: W, onChange: (e3) => D2(e3.target.value), readOnly: L2 }), d.jsx(R, { className: "nps-submit-button-wrapper", children: d.jsx(T, { inputType: "submit", className: "nps-submit", value: $, disabled: z }) })] })] });
    });
  } };
});
