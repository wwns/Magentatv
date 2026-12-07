import { u as e, e as t, R as n, v as s, p as a, q as i, n as o, b as r, T as l, j as d, bA as c, bB as p, w as x, bC as g, P as h, fy as m, a as u, r as f, ba as b, fz as C, eA as j, D as w, B as k, F as y, ej as T, bc as v, bb as E, Q as N, am as I, aH as _, ak as L, fA as S, _ as H, $ as O } from "./index-Dm4QOFeS.js";
const D = e.div.withConfig({ componentId: "sc-3023f121-0" })(["height:80%;padding-top:12.5%;display:flex;flex-direction:column;justify-content:center;align-items:center;@media (max-width:", "px){padding:", ";padding-top:120px;}form{margin:0 auto;width:45%;min-width:350px;@media (max-width:", "px){width:100%;min-width:auto;}}.prsnlsd-cntnt-heading{display:flex;justify-content:center;color:#ffffff;font-family:", ";font-size:", ";line-height:", ";margin-bottom:40px;text-align:center;}.prsnlsd-cntnt-sub-heading{display:flex;justify-content:center;color:#ffffff;font-family:", ";font-size:", ";line-height:", ";margin-bottom:66px;text-align:center;}.usr-cnsnt-chck-box{height:24px;width:24px;border:1px solid ", ";border-radius:3px;background-color:#262626;}.consent-btns{margin-top:40px;text-align:center;.consent-btn{min-width:350px;height:48px;border-radius:8px;margin-bottom:12px;@media (max-width:", "px){max-width:350px;min-width:auto;width:100%;}}}"], t.tabletPortrait, n.TABLET_OR_MOBILE, t.mobileLarge, s.regular, a.title, i.height20, s.regular, a.EIGHTEEN, i.height20, o.veryDarkGray, t.mobileLarge), A = e.div.withConfig({ componentId: "sc-45066ee0-0" })(["display:flex;padding:18px;border-bottom:", ";flex-direction:column;@media (max-width:", "px){padding:18px 0;}.consent-checkbox{display:flex;label{display:flex;flex-direction:row-reverse;}.checkmark{background:", ";border:1px solid ", ";border-radius:3px;position:relative;margin-right:24px;&:after{border:solid #74ad3a;border-width:0 2px 2px 0;top:1px;width:6px;height:15px;}}}.consent-details{margin-left:48px;.title{font-size:", ";letter-spacing:0.7px;line-height:", ";}.consent-subheading{font-size:", ";letter-spacing:0.62px;line-height:", ";color:", ";margin-top:7px;max-height:50px;overflow:hidden;}.rd-ful-cnsnt{display:flex;margin-top:12px;cursor:pointer;background:none;align-items:center;}.redirect-link{font-size:", ";line-height:", ";margin-right:8px;}}"], (e2) => e2.isLastElement ? "none" : "1px solid rgba(255, 255, 255, 0.1)", t.mobileLarge, o.darkGray, o.veryDarkGray, a.EIGHTEEN, i.height24, a.subHeading, i.height24, o.fadedBlack, a.EIGHTEEN, i.TWENTY_FIVE), F = e.div.withConfig({ componentId: "sc-5eb56783-0" })(["padding:284px 16% 0;position:relative;@media (max-width:", "px){padding:120px 16% 0;}@media (max-width:", "px){padding:120px 15px 0;}.consent-modal-title{color:", ";font-family:", ";font-size:", ";line-height:", " text-shadow:0 2px 7px 0 rgba(23,24,26,0.76);margin-bottom:24px;}.consent-modal-description{opacity:0.6;color:", ";font-family:", ";font-size:", ";line-height:", ";}"], t.tabletPortrait, t.mobileLarge, o.white, s.regular, a.FIFTY_SIX, i.SIXTY_TWO, o.white, s.regular, a.subHeading, i.TWENTY_TWO), M = (e2) => {
  var t2;
  const { showModal: n2, backdropClickHandler: s2, title: a2, description: i2 } = e2 || {}, o2 = null == (t2 = r((e3) => e3.cmsTranslation).data.tvMenu) ? void 0 : t2.userConsent, m2 = { personalisedConsentTitle: l(o2, a2), personalisedConsentDescription: l(o2, i2) }, { personalisedConsentTitle: u2, personalisedConsentDescription: f2 } = m2;
  return d.jsx(c, { close: s2, isOpen: n2, contentClass: "fullscreen-content-class", children: d.jsxs(F, { role: x.ROLE_REGION, "aria-labelledby": p, children: [d.jsx(g, { close: s2, showLineAfterHeader: false, className: "right-align-close" }), d.jsx(h, { text: u2, className: "consent-modal-title" }), d.jsx(h, { text: f2, className: "consent-modal-description" })] }) });
}, R = (e2) => {
  var t2;
  const { index: n2, consent: s2 } = e2 || {}, { required: a2, pre_checked: i2, cms_key_name: o2, code: c2 } = s2 || {}, p2 = m(c2 + "_title"), x2 = m(c2 + "_description"), g2 = r((e3) => e3.userConsent), N2 = r((e3) => e3.cmsTranslation), I2 = r((e3) => e3.cmsConfiguration), _2 = null == (t2 = N2.data.tvMenu) ? void 0 : t2.userConsent, L2 = I2.data.modules.userConsent, { data: S2 } = g2 || {}, H2 = u(), [O2, D2] = f.useState(false), F2 = { readFullConsent: l(_2, "readFullConsent"), personalisedConsentTitle: l(_2, p2), personalisedConsentDescription: l(_2, x2) }, { readFullConsent: R2, personalisedConsentTitle: z2, personalisedConsentDescription: G } = F2, { enabled: B, default: P } = L2[o2];
  f.useEffect(() => {
    (null == s2 ? void 0 : s2.code) === b.PERSONALISED_CONSENT && H2(C.setRecommendationOptIn(null == s2 ? void 0 : s2.pre_checked));
  }, []);
  return B && d.jsxs(d.Fragment, { children: [d.jsxs(A, { isLastElement: !(n2 !== S2.length - 1), children: [d.jsx(j, { data: s2, className: "consent-checkbox", checked: null == i2 ? P : i2, isRequired: a2, onCheckboxClick: ({ data: e3, event: t3, setIsChecked: n3 }) => {
    const { target: { checked: s3 } = {} } = t3;
    n3 && n3(s3);
    const a3 = v(e3, s3);
    H2(E.setSelectedConsents(a3));
  }, text: z2, id: "".concat("consent", "-").concat(n2) }), d.jsxs(w, { className: "consent-details", children: [d.jsx(h, { text: G, className: "consent-subheading" }), d.jsxs(k, { className: "rd-ful-cnsnt", buttonHandler: () => {
    D2(true);
  }, children: [d.jsx(h, { text: R2, className: "redirect-link" }), d.jsx(y, { image: T })] })] })] }, n2), d.jsx(M, { showModal: O2, backdropClickHandler: () => {
    D2(false);
  }, title: p2, description: x2 })] });
}, z = () => {
  var e2, t2, n2;
  const s2 = N(), a2 = r((e3) => e3.userConsent), i2 = r((e3) => e3.cmsTranslation), o2 = null == (t2 = null == (e2 = i2.data) ? void 0 : e2.tvCore) ? void 0 : t2.core, c2 = r((e3) => e3.cmsConfiguration), p2 = l(o2, "genericErrorWeb"), x2 = null == (n2 = i2.data.tvMenu) ? void 0 : n2.userConsent, { data: g2, selectedConsents: m2, error: C2, loading: j2, isSSR: y2 } = a2 || {}, T2 = g2 && g2.length && (g2 || []).filter((e3) => e3.code !== b.CATCHUP_OPT_IN), v2 = u(), [A2, F2] = f.useState(false), M2 = f.useRef(null), z2 = { pageTitle: l(x2, "pageTitle"), pageSubtitle: l(x2, "pageSubtitle"), confirmLabel: l(x2, "confirm") }, { pageTitle: G, pageSubtitle: B, confirmLabel: P } = z2, { myaccount: { consent: { enabled: U } } } = c2.data.modules.menu || {};
  f.useEffect(() => {
    U || s2(I.MY_ACCOUNT.BASE, { replace: true }), y2 || (v2(E.resetUserConsent()), v2(E.fetchUserConsent()));
  }, []), f.useEffect(() => {
    C2 && T2 && T2.length && v2(_.setHeaderInfoMessage({ message: C2.displayMessage }));
  }, [C2]), f.useEffect(() => {
    M2 && M2.current && F2(W());
  }, [M2, m2]);
  const W = () => !!(M2 && M2.current && M2.current.checkValidity()) || false;
  return d.jsxs(d.Fragment, { children: [j2 && d.jsx(w, { className: "loader", children: d.jsx(L, {}) }), d.jsxs(D, { children: [!j2 && T2 && T2.length > 0 && d.jsxs(S, { onSubmit: (e3) => {
    e3.preventDefault(), A2 && m2 && (v2(E.toggleLoading()), v2(E.updateUserConsents(m2)));
  }, ref: M2, testId: "consent-list", children: [d.jsx(h, { text: G, className: "prsnlsd-cntnt-heading" }), d.jsx(h, { text: B, className: "prsnlsd-cntnt-sub-heading" }), T2.map((e3, t3) => d.jsx(R, { index: t3, consent: e3 }, t3)), d.jsx(w, { className: "consent-btns", children: d.jsx(k, { text: P, className: "consent-btn theme-btn", type: "submit", ariaDisabled: !m2 }) })] }), C2 && !(null == T2 ? void 0 : T2.length) && d.jsx(w, { className: "screen-center", testId: "consent-error", children: d.jsx(H, { message: O(C2, p2), retryHandler: () => {
    v2(E.toggleLoading()), v2(E.fetchUserConsent());
  } }) })] })] });
};
export { z as Component };
