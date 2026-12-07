System.register(["./index-legacy-Bf7P5a3V.js"], function(e, s) {
  "use strict";
  var a, t, r, n, i, o, c, l, u, d, g, m, f, x, C, E, j, v, h, p, b, N, R, _, y, S, T, L, Q, O, A, D, I, M;
  return { setters: [(e2) => {
    a = e2.a, t = e2.Q, r = e2.b, n = e2.r, i = e2.T, o = e2.am, c = e2.aQ, l = e2.j, u = e2.i0, d = e2.D, g = e2.y, m = e2.fA, f = e2.i1, x = e2.i2, C = e2.i3, E = e2.B, j = e2.bQ, v = e2.a_, h = e2.i4, p = e2.i5, b = e2.a$, N = e2.i6, R = e2.a4, _ = e2.s, y = e2.f, S = e2.i7, T = e2.g, L = e2.i8, Q = e2.ar, O = e2.i9, A = e2.ia, D = e2.ib, I = e2.F, M = e2.G;
  }], execute: function() {
    const s2 = ({ focusHandler: e2 }) => {
      var _a;
      const s3 = a(), N2 = t(), R2 = r((e3) => e3.enterQrCode), _2 = r((e3) => e3.cmsTranslation), y2 = r((e3) => e3.cmsConfiguration), [S2, T2] = n.useState(""), [L2, Q2] = n.useState(false), { streamLimitKey: O2 } = y2.data.modules.tvplatform.cts.concurrency || {}, A2 = (_a = _2.data.tvAuth) == null ? void 0 : _a.loginWithQrCode, { isTokenValid: D2, error: I2, isLoading: M2 } = R2 || {}, F = i(A2, "verificationPageTitle"), P = i(A2, "verificationPageSubtitle"), B = i(A2, "accessCodeInputPlaceholderText"), G = i(A2, "accessCodeExpiredErrorMessage"), H = i(A2, "accessCodeVerificationSuccessMessage"), k = i(A2, "nextButtonTitle"), w = n.useRef(null), U = n.useRef(null), V = n.useRef(null);
      n.useEffect(() => {
        const e3 = U.current;
        e3 && e3.focus();
      }, []), n.useEffect(() => {
        !M2 && D2 && (q(H, b.SUCCESS), N2(o.HOME, { replace: true }));
      }, [M2]), n.useEffect(() => {
        I2 && q(G, b.ERROR);
      }, [I2]);
      const q = (e3, s4) => {
        const a2 = { toasterId: j.POPUP, message: l.jsx(v, { title: e3, toastType: s4 }) };
        w.current = c(w.current, a2);
      };
      return !D2 && l.jsxs(u, { className: "user-login-form-wrapper", children: [l.jsxs(d, { className: "heading-subheading-wrapper", children: [F && l.jsx(g, { level: "h1", text: F, className: "heading" }), P && l.jsx(g, { level: "h2", text: P, className: "login-subheading" })] }), l.jsxs(m, { onSubmit: (e3) => {
        e3.preventDefault(), L2 && (Q2(false), s3(h.toggleQrCodeLoading(true)), s3(h.validateQrCode({ userCode: S2, streamLimitKey: O2 })));
      }, ariaLabel: F, children: [l.jsxs(f, { className: "login-group", ref: V, children: [l.jsx(x, { onChangeHandler: ({ event: e3 }) => {
        const s4 = p(e3.target.value);
        T2(s4), Q2(!!s4);
      }, autoComplete: "on", className: "form-input access-code-input", onFocusHandler: () => {
        e2(true);
      }, onBlurHandler: () => {
        e2(false);
      }, value: S2, addFloatingLabelClass: true, showResetButton: true, onResetClick: () => {
        T2(""), Q2(false);
      }, id: "enter-qrcode", ariaRequired: true, inputsRef: U, parentRef: V }), l.jsx(C, { text: B, className: "input-label", htmlFor: "enter-qrcode" })] }), l.jsx(E, { type: "submit", className: "cnfrm-btn theme-btn", text: k, ariaDisabled: !L2 })] })] });
    };
    e("Component", () => {
      var _a;
      const e2 = a(), t2 = r((e3) => e3.cmsConfiguration), i2 = r((e3) => e3.enterQrCode), o2 = r((e3) => e3.loginSlider), { isTokenValid: c2, isLoading: u2 } = i2 || {}, { data: g2 } = o2 || {}, [m2, f2] = n.useState(false);
      return n.useEffect(() => {
        !u2 && (() => {
          const e3 = { category: y.CATEGORIES.ACCOUNT_MGMT, event_action: T.SCREEN_VIEWED, label_str: y.LABEL_STR.ENTER_QR_CODE, login_type: S.QR_CODE, login_trigger: N() };
          R(y.PAGE_IDS.ACCOUNT_MANAGEMENT_LOGIN_ENTER_QR_CODE, e3.label_str), _(e3);
        })(), !g2 && e2(L.fetchLoginImageSlider());
      }, []), l.jsxs(l.Fragment, { children: [!c2 && l.jsxs(l.Fragment, { children: [O(t2) && l.jsx(A, {}), Q.isMobile && m2 && l.jsx(d, { className: "mobile-overlay adjust-overlay cover-screen" }), !O(t2) && l.jsx(D, { className: "cover-screen", children: l.jsxs(d, { className: "onboarding-image-wrapper adjust-overlay cover-screen", children: [l.jsx(d, { className: "bg-overlay adjust-overlay cover-screen" }), l.jsx(I, { image: (_a = g2 == null ? void 0 : g2[0]) == null ? void 0 : _a.image, fallBackImage: M, objectFit: "cover", className: "cover-screen", decoding: "sync" })] }) })] }), l.jsx(s2, { focusHandler: f2 })] });
    });
  } };
});
