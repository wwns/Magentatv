import { a as e, Q as s, b as a, r as t, T as r, am as n, aQ as i, j as o, i0 as l, D as c, y as d, fA as u, i1 as g, i2 as m, i3 as f, B as v, bQ as x, a_ as C, i4 as E, i5 as j, a$ as p, i6 as h, a4 as b, s as N, f as R, i7 as _, g as T, i8 as S, ar as y, i9 as L, ia as Q, ib as O, F as A, G as D } from "./index-Dm4QOFeS.js";
const I = ({ focusHandler: h2 }) => {
  var b2;
  const N2 = e(), R2 = s(), _2 = a((e2) => e2.enterQrCode), T2 = a((e2) => e2.cmsTranslation), S2 = a((e2) => e2.cmsConfiguration), [y2, L2] = t.useState(""), [Q2, O2] = t.useState(false), { streamLimitKey: A2 } = S2.data.modules.tvplatform.cts.concurrency || {}, D2 = null == (b2 = T2.data.tvAuth) ? void 0 : b2.loginWithQrCode, { isTokenValid: I2, error: M2, isLoading: F } = _2 || {}, P = r(D2, "verificationPageTitle"), B = r(D2, "verificationPageSubtitle"), G = r(D2, "accessCodeInputPlaceholderText"), H = r(D2, "accessCodeExpiredErrorMessage"), k = r(D2, "accessCodeVerificationSuccessMessage"), w = r(D2, "nextButtonTitle"), U = t.useRef(null), V = t.useRef(null), q = t.useRef(null);
  t.useEffect(() => {
    const e2 = V.current;
    e2 && e2.focus();
  }, []), t.useEffect(() => {
    !F && I2 && (K(k, p.SUCCESS), R2(n.HOME, { replace: true }));
  }, [F]), t.useEffect(() => {
    M2 && K(H, p.ERROR);
  }, [M2]);
  const K = (e2, s2) => {
    const a2 = { toasterId: x.POPUP, message: o.jsx(C, { title: e2, toastType: s2 }) };
    U.current = i(U.current, a2);
  };
  return !I2 && o.jsxs(l, { className: "user-login-form-wrapper", children: [o.jsxs(c, { className: "heading-subheading-wrapper", children: [P && o.jsx(d, { level: "h1", text: P, className: "heading" }), B && o.jsx(d, { level: "h2", text: B, className: "login-subheading" })] }), o.jsxs(u, { onSubmit: (e2) => {
    e2.preventDefault(), Q2 && (O2(false), N2(E.toggleQrCodeLoading(true)), N2(E.validateQrCode({ userCode: y2, streamLimitKey: A2 })));
  }, ariaLabel: P, children: [o.jsxs(g, { className: "login-group", ref: q, children: [o.jsx(m, { onChangeHandler: ({ event: e2 }) => {
    const s2 = j(e2.target.value);
    L2(s2), O2(!!s2);
  }, autoComplete: "on", className: "form-input access-code-input", onFocusHandler: () => {
    h2(true);
  }, onBlurHandler: () => {
    h2(false);
  }, value: y2, addFloatingLabelClass: true, showResetButton: true, onResetClick: () => {
    L2(""), O2(false);
  }, id: "enter-qrcode", ariaRequired: true, inputsRef: V, parentRef: q }), o.jsx(f, { text: G, className: "input-label", htmlFor: "enter-qrcode" })] }), o.jsx(v, { type: "submit", className: "cnfrm-btn theme-btn", text: w, ariaDisabled: !Q2 })] })] });
}, M = () => {
  var s2;
  const r2 = e(), n2 = a((e2) => e2.cmsConfiguration), i2 = a((e2) => e2.enterQrCode), l2 = a((e2) => e2.loginSlider), { isTokenValid: d2, isLoading: u2 } = i2 || {}, { data: g2 } = l2 || {}, [m2, f2] = t.useState(false);
  return t.useEffect(() => {
    !u2 && (() => {
      const e2 = { category: R.CATEGORIES.ACCOUNT_MGMT, event_action: T.SCREEN_VIEWED, label_str: R.LABEL_STR.ENTER_QR_CODE, login_type: _.QR_CODE, login_trigger: h() };
      b(R.PAGE_IDS.ACCOUNT_MANAGEMENT_LOGIN_ENTER_QR_CODE, e2.label_str), N(e2);
    })(), !g2 && r2(S.fetchLoginImageSlider());
  }, []), o.jsxs(o.Fragment, { children: [!d2 && o.jsxs(o.Fragment, { children: [L(n2) && o.jsx(Q, {}), y.isMobile && m2 && o.jsx(c, { className: "mobile-overlay adjust-overlay cover-screen" }), !L(n2) && o.jsx(O, { className: "cover-screen", children: o.jsxs(c, { className: "onboarding-image-wrapper adjust-overlay cover-screen", children: [o.jsx(c, { className: "bg-overlay adjust-overlay cover-screen" }), o.jsx(A, { image: null == (s2 = null == g2 ? void 0 : g2[0]) ? void 0 : s2.image, fallBackImage: D, objectFit: "cover", className: "cover-screen", decoding: "sync" })] }) })] }), o.jsx(I, { focusHandler: f2 })] });
};
export { M as Component };
