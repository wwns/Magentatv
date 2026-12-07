import { u as e, e as t, R as n, p as a, q as o, v as s, n as i, a as c, b as r, r as l, T as u, a5 as d, fo as m, aQ as g, fp as p, j as h, F as x, fq as C, fr as f, P as b, B as T, fs as I, ft as A, fu as L, fv as v, fw as w, a_ as j, a$ as _, s as y, f as N, g as O, fx as E, bT as M, Q as U, am as B, fh as D } from "./index-Dm4QOFeS.js";
import { c as S } from "./call-DwBdOmBZ.js";
import { u as R } from "./useFooterContext-kGGhyXA5.js";
import { s as F } from "./screenViewed-CuushHXX.js";
const G = e.div.withConfig({ componentId: "sc-6d7a84e1-0" })(["padding:12.5% 76px 0px 76px;display:flex;flex-direction:column;justify-content:center;align-items:center;@media (max-width:", "px){padding:", ";}"], t.tabletPortrait, n.TABLET_OR_MOBILE), k = e.div.withConfig({ componentId: "sc-6d7a84e1-1" })(["width:45%;@media (max-width:", "px){margin-top:120px;}@media (max-width:", "px){width:100%;}"], t.tabletPortrait, t.mobileLarge), H = e.h2.withConfig({ componentId: "sc-6d7a84e1-2" })(["font-size:", ";letter-spacing:2px;line-height:", ";font-family:", ";color:", ";text-transform:uppercase;"], a.paragraph, o.paragraph, s.bold, i.white), q = e.hr.withConfig({ componentId: "sc-6d7a84e1-3" })(["width:100%;border:0.5px solid ", ";margin:12px 0 12px 0;"], i.grey), Y = e.p.withConfig({ componentId: "sc-6d7a84e1-4" })(["line-height:", ";font-size:", ";color:", ";"], o.height20, a.subHeading, i.fadedBlack), P = e.div.withConfig({ componentId: "sc-6d7a84e1-5" })(["margin:20px 0 50px 0;.account-btn{display:flex;justify-content:center;align-items:center;width:350px;box-shadow:0px 3px 5px 0 rgb(0 0 0 / 20%);text-transform:uppercase;margin:0 auto;max-width:100%;img{margin-right:15px;height:16px;width:16px;}@media (max-width:", "px){width:100%;}}"], t.tabletLandscape), V = e.h1.withConfig({ componentId: "sc-9ec3c82e-0" })(["font-size:", ";letter-spacing:2px;line-height:", ";color:", ";display:flex;justify-content:center;font-size:24px;"], a.paragraph, o.paragraph, i.white), z = e.div.withConfig({ componentId: "sc-9ec3c82e-2" })(["min-width:200px;width:60%;display:block;margin-left:auto;margin-right:auto;p{text-align:center;line-height:", ";font-size:", ";color:", ";overflow-wrap:break-word;height:auto;&:nth-child(n + 2){padding-top:6px;}}"], o.TWENTY_FIVE, a.EIGHTEEN, i.white), Q = e.div.withConfig({ componentId: "sc-9ec3c82e-3" })(["padding-top:2.5%;padding-bottom:8.75%;display:flex;justify-content:center;background:none;width:100%;flex-direction:column;align-items:center;.btn{display:flex;justify-content:center;text-transform:uppercase;min-width:200px;width:60%;+ .btn{margin-top:16px;}}"]), W = e.div.withConfig({ componentId: "sc-9ec3c82e-4" })(["display:flex;justify-content:center;padding-top:10%;padding-bottom:2.5%;.user-icon{cursor:pointer;height:48px;width:48px;}"]);
var Z = (function(e2) {
  return e2[e2.LOGOUT_INDIVIDUAL = 0] = "LOGOUT_INDIVIDUAL", e2[e2.LOGOUT_ALL = 1] = "LOGOUT_ALL", e2;
})({});
const $ = () => {
  var e2, t2, n2, a2, o2, s2, i2, y2;
  const N2 = c(), O2 = r((e3) => e3.cmsTranslation), E2 = r((e3) => e3.cmsConfiguration), M2 = r((e3) => e3.login), { data: U2, isLoggedIn: B2 } = M2 || {}, { email: D2, media_service_provider: S2 } = U2 || {}, R2 = null == (e2 = O2.data.tvMenu) ? void 0 : e2.myAccount, [F2, G2] = l.useState(null), k2 = { ...{ loggingOut: u(R2, F2 === Z.LOGOUT_INDIVIDUAL ? "loggingOut" : "titleLoggingOutAllPopup"), logoutMessage: u(R2, F2 === Z.LOGOUT_INDIVIDUAL ? "logoutMessage" : "logoutAllDevicesConfirmation"), cancelButton: u(R2, F2 === Z.LOGOUT_INDIVIDUAL ? "cancelButton" : "cancelButtonLogoutAll"), logoutButton: u(R2, F2 === Z.LOGOUT_INDIVIDUAL ? "logoutButton" : "confirmLogoutAll") }, titleMyAccount: u(R2, "titleMyAccount"), logoutButtonMain: u(R2, "logoutButton"), logoutAllDevicesButton: u(R2, "logoutAllDevicesButton"), logoutAllDevicesErrorMessage: u(R2, "logoutAllDevicesErrorMessage") }, { displayUsername: H2 = false, displayUserId: q2 = true } = (null == (o2 = null == (a2 = null == (n2 = null == (t2 = null == E2 ? void 0 : E2.data) ? void 0 : t2.modules) ? void 0 : n2.menu) ? void 0 : a2.myaccount) ? void 0 : o2.userInfo) || {}, { titleMyAccount: Y2, logoutButtonMain: P2, logoutAllDevicesButton: $2, logoutAllDevicesErrorMessage: J2 } = k2, K2 = d(m.USERNAME), [X2, ee2] = l.useState(false), [te2, ne2] = l.useState(false), ae2 = null == (y2 = null == (i2 = null == (s2 = null == E2 ? void 0 : E2.data) ? void 0 : s2.modules) ? void 0 : i2.auth) ? void 0 : y2.enableLogoutAllDevices, { logout: oe2 } = r((e3) => e3.myAccount), { loading: se2, error: ie2 } = oe2 || {}, ce = l.useRef(null);
  l.useEffect(() => {
    if (ie2) {
      const e3 = { message: h.jsx(j, { title: J2, toastType: _.ERROR }) };
      ce.current = g(ce.current, e3, true, false), G2(null), ee2(false), ne2(false), N2(p.resetLogoutState());
    }
  }, [ie2]);
  const re = { showModal: X2, onOkClick: () => {
    ne2(true), N2(p.setLogoutLoading());
    const e3 = F2 === Z.LOGOUT_ALL;
    e3 && L(v.CONFIRMED), w(e3);
  }, onCancelClick: () => {
    F2 === Z.LOGOUT_ALL && L(v.CANCELLED), G2(null), ee2(false);
  }, translations: k2, disabled: te2, loading: se2 };
  return B2 && h.jsxs(h.Fragment, { children: [h.jsx(V, { children: Y2 }), h.jsx(W, { children: h.jsx(x, { image: C, className: "user-icon" }) }), h.jsxs(z, { children: [S2 === f.CTS && H2 && K2 && h.jsx(b, { children: K2 }), q2 && h.jsx(b, { children: D2 })] }), h.jsxs(Q, { children: [h.jsx(T, { className: "btn theme-btn", buttonHandler: (e3) => {
    ((e4) => {
      e4.preventDefault(), G2(Z.LOGOUT_INDIVIDUAL), ee2(true);
    })(e3);
  }, id: I, children: P2.toLowerCase() }), ae2 && h.jsx(T, { className: "btn theme-btn", buttonHandler: (e3) => {
    ((e4) => {
      e4.preventDefault(), G2(Z.LOGOUT_ALL), ee2(true), L(v.INITIATED);
    })(e3);
  }, children: $2 })] }), X2 && h.jsx(A, { ...re })] });
}, J = () => {
  y({ category: N.CATEGORIES.MY_ACCOUNT, event_action: O.MANAGE_ACC_INITITATED, label_str: N.LABEL_STR.MY_ACCOUNT });
}, K = () => {
  var e2, t2;
  const n2 = r((e3) => e3.cmsConfiguration), { enabled: a2 = true } = n2.data.modules.menu.myaccount.accountManagementFeature || {}, { clientManagementPortal: o2 = "" } = n2.data.modules.menu.myaccount.accountManagementFeature || {}, s2 = r((e3) => e3.cmsTranslation), i2 = null == (e2 = s2.data.tvMenu) ? void 0 : e2.myAccount, c2 = null == (t2 = s2.data.tvCore) ? void 0 : t2.accessibilityCore, l2 = { accountManagementHeading: u(i2, "accountManagementHeading"), accountManagementSubheading: u(i2, "accountManagementSubheading"), clientManagementPortalButton: u(i2, "clientManagementPortalButton"), openInNewTab: u(c2, "openInNewTab") }, { accountManagementHeading: d2, accountManagementSubheading: m2, clientManagementPortalButton: g2, openInNewTab: p2 } = l2;
  return a2 && h.jsxs(h.Fragment, { children: [h.jsxs(H, { children: [" ", d2] }), h.jsx(q, { "aria-hidden": true }), h.jsx(Y, { children: m2 }), h.jsx(P, { children: h.jsx(E, { className: "secondary-btn account-btn", url: o2, target: M, beforeClick: J, text: g2, ariaLabel: "".concat(g2, " ").concat(p2) }) })] });
}, X = e.p.withConfig({ componentId: "sc-4ac154e3-0" })(["line-height:", ";font-size:", ";color:", ";padding:8px 0px;width:350px;max-width:100%;text-transform:capitalize;margin:0 auto;@media (max-width:", "px){width:100%;}"], o.height20, a.subHeading, i.fadedBlack, t.tabletLandscape), ee = () => {
  y({ category: N.CATEGORIES.MY_ACCOUNT, event_action: O.CONTACT_CUST_CARE_INITITATED, label_str: N.LABEL_STR.MY_ACCOUNT });
}, te = () => {
  y({ category: N.CATEGORIES.MY_ACCOUNT, event_action: O.VISIT_CUST_CARE_INITITATED, label_str: N.LABEL_STR.MY_ACCOUNT });
}, ne = () => {
  var e2, t2;
  const n2 = r((e3) => e3.cmsConfiguration), a2 = n2.data.modules.menu.myaccount.customerCenterFeature.enabled, o2 = n2.data.modules.menu.myaccount.customerCenterFeature.customerCare, s2 = n2.data.modules.menu.myaccount.customerCenterFeature.customerCareNumber, i2 = r((e3) => e3.cmsTranslation), c2 = null == (e2 = i2.data.tvMenu) ? void 0 : e2.myAccount, l2 = null == (t2 = i2.data.tvCore) ? void 0 : t2.accessibilityCore, d2 = { customerCenterHeading: u(c2, "customerCenterHeading"), customerCenterSubheading: u(c2, "customerCenterSubheading"), contactCustomerCareButton: u(c2, "contactCustomerCareButton"), visitCustomerCenterButton: u(c2, "visitCustomerCenterButton"), openInNewTab: u(l2, "openInNewTab") }, { customerCenterHeading: m2 = "", customerCenterSubheading: g2 = "", contactCustomerCareButton: p2 = "", visitCustomerCenterButton: C2 = "", openInNewTab: f2 = "" } = d2;
  return a2 && h.jsxs(h.Fragment, { children: [h.jsxs(H, { children: [" ", m2] }), h.jsx(q, { "aria-hidden": true }), h.jsx(Y, { children: g2 }), h.jsxs(P, { children: [h.jsxs(E, { className: "secondary-btn account-btn", url: s2, beforeClick: ee, target: M, ariaLabel: "".concat(p2.toLowerCase(), " ").concat(f2), children: [h.jsx(x, { image: S }), p2.toLowerCase()] }), h.jsx(X, { children: s2 }), h.jsx(E, { className: "secondary-btn account-btn", url: o2, beforeClick: te, target: M, ariaLabel: "".concat(C2.toLowerCase(), " ").concat(f2), text: C2.toLowerCase() })] })] });
}, ae = () => {
  y({ category: N.CATEGORIES.MY_ACCOUNT, event_action: O.OPEN_FAQ_INITITATED, label_str: N.LABEL_STR.MY_ACCOUNT });
}, oe = () => {
  var e2, t2;
  const n2 = r((e3) => e3.cmsTranslation), a2 = r((e3) => e3.cmsConfiguration), { enabled: o2 = true, openFaq: s2 = "https://www.tvgo.hu/gyik" } = a2.data.modules.menu.myaccount.frequentlyAskedQuestions || {}, i2 = null == (e2 = n2.data.tvMenu) ? void 0 : e2.myAccount, c2 = null == (t2 = n2.data.tvCore) ? void 0 : t2.accessibilityCore, l2 = { frequentlyAskedQuestionsHeading: u(i2, "frequentlyAskedQuestionsHeading"), openFaqButton: u(i2, "openFaqButton"), openInNewTab: u(c2, "openInNewTab") }, { frequentlyAskedQuestionsHeading: d2, openFaqButton: m2, openInNewTab: g2 } = l2;
  return o2 && h.jsxs(h.Fragment, { children: [h.jsxs(H, { children: [" ", d2] }), h.jsx(q, { "aria-hidden": true }), h.jsx(P, { children: h.jsx(E, { className: "secondary-btn account-btn", url: s2, target: M, beforeClick: ae, testId: "faq-url", ariaLabel: "".concat(m2, " ").concat(g2), text: m2 }) })] });
}, se = () => {
  var e2;
  const t2 = r((e3) => e3.cmsTranslation), n2 = r((e3) => e3.cmsConfiguration), a2 = U(), { enabled: o2 = true } = n2.data.modules.menu.myaccount.consent || {}, s2 = null == (e2 = t2.data.tvMenu) ? void 0 : e2.myAccount, i2 = { userConsentHeading: u(s2, "userConsentTitle"), openUserConsentLabel: u(s2, "openUserConsent") }, { userConsentHeading: c2, openUserConsentLabel: l2 } = i2;
  return o2 && h.jsxs(h.Fragment, { children: [h.jsxs(H, { children: [" ", c2] }), h.jsx(q, { "aria-hidden": true }), h.jsx(P, { children: h.jsx(T, { buttonHandler: () => {
    a2("".concat(B.MY_ACCOUNT.PERSONALISED_USER_CONTENT));
  }, className: "secondary-btn account-btn", children: l2 }) })] });
}, ie = () => (R(), l.useEffect(() => {
  F({ label_str: D.MY_ACCOUNT });
}, []), h.jsx(G, { children: h.jsxs(k, { children: [h.jsx($, {}), h.jsx(K, {}), h.jsx(ne, {}), h.jsx(oe, {}), h.jsx(se, {})] }) }));
export { ie as Component };
