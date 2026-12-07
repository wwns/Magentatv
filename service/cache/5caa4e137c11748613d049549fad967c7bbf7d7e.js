System.register(["./index-legacy-Bf7P5a3V.js", "./call-legacy-DaXIh5v6.js", "./useFooterContext-legacy-DjL8pAhB.js", "./screenViewed-legacy-SjjXXX7w.js"], function(e, t) {
  "use strict";
  var n, a, o, i, s, c, r, l, u, d, g, m, p, h, x, C, f, b, T, I, A, L, w, y, j, _, N, O, E, M, v, U, B, D, S, R, F, G, k;
  return { setters: [(e2) => {
    n = e2.u, a = e2.e, o = e2.R, i = e2.p, s = e2.q, c = e2.v, r = e2.n, l = e2.a, u = e2.b, d = e2.r, g = e2.T, m = e2.a5, p = e2.fo, h = e2.aQ, x = e2.fp, C = e2.j, f = e2.F, b = e2.fq, T = e2.fr, I = e2.P, A = e2.B, L = e2.fs, w = e2.ft, y = e2.fu, j = e2.fv, _ = e2.fw, N = e2.a_, O = e2.a$, E = e2.s, M = e2.f, v = e2.g, U = e2.fx, B = e2.bT, D = e2.Q, S = e2.am, R = e2.fh;
  }, (e2) => {
    F = e2.c;
  }, (e2) => {
    G = e2.u;
  }, (e2) => {
    k = e2.s;
  }], execute: function() {
    const t2 = n.div.withConfig({ componentId: "sc-6d7a84e1-0" })(["padding:12.5% 76px 0px 76px;display:flex;flex-direction:column;justify-content:center;align-items:center;@media (max-width:", "px){padding:", ";}"], a.tabletPortrait, o.TABLET_OR_MOBILE), H = n.div.withConfig({ componentId: "sc-6d7a84e1-1" })(["width:45%;@media (max-width:", "px){margin-top:120px;}@media (max-width:", "px){width:100%;}"], a.tabletPortrait, a.mobileLarge), q = n.h2.withConfig({ componentId: "sc-6d7a84e1-2" })(["font-size:", ";letter-spacing:2px;line-height:", ";font-family:", ";color:", ";text-transform:uppercase;"], i.paragraph, s.paragraph, c.bold, r.white), Y = n.hr.withConfig({ componentId: "sc-6d7a84e1-3" })(["width:100%;border:0.5px solid ", ";margin:12px 0 12px 0;"], r.grey), P = n.p.withConfig({ componentId: "sc-6d7a84e1-4" })(["line-height:", ";font-size:", ";color:", ";"], s.height20, i.subHeading, r.fadedBlack), V = n.div.withConfig({ componentId: "sc-6d7a84e1-5" })(["margin:20px 0 50px 0;.account-btn{display:flex;justify-content:center;align-items:center;width:350px;box-shadow:0px 3px 5px 0 rgb(0 0 0 / 20%);text-transform:uppercase;margin:0 auto;max-width:100%;img{margin-right:15px;height:16px;width:16px;}@media (max-width:", "px){width:100%;}}"], a.tabletLandscape), $ = n.h1.withConfig({ componentId: "sc-9ec3c82e-0" })(["font-size:", ";letter-spacing:2px;line-height:", ";color:", ";display:flex;justify-content:center;font-size:24px;"], i.paragraph, s.paragraph, r.white), z = n.div.withConfig({ componentId: "sc-9ec3c82e-2" })(["min-width:200px;width:60%;display:block;margin-left:auto;margin-right:auto;p{text-align:center;line-height:", ";font-size:", ";color:", ";overflow-wrap:break-word;height:auto;&:nth-child(n + 2){padding-top:6px;}}"], s.TWENTY_FIVE, i.EIGHTEEN, r.white), Q = n.div.withConfig({ componentId: "sc-9ec3c82e-3" })(["padding-top:2.5%;padding-bottom:8.75%;display:flex;justify-content:center;background:none;width:100%;flex-direction:column;align-items:center;.btn{display:flex;justify-content:center;text-transform:uppercase;min-width:200px;width:60%;+ .btn{margin-top:16px;}}"]), W = n.div.withConfig({ componentId: "sc-9ec3c82e-4" })(["display:flex;justify-content:center;padding-top:10%;padding-bottom:2.5%;.user-icon{cursor:pointer;height:48px;width:48px;}"]);
    var Z = (function(e2) {
      return e2[e2.LOGOUT_INDIVIDUAL = 0] = "LOGOUT_INDIVIDUAL", e2[e2.LOGOUT_ALL = 1] = "LOGOUT_ALL", e2;
    })({});
    const J = () => {
      var _a, _b, _c, _d, _e, _f, _g, _h;
      const e2 = l(), t3 = u((e3) => e3.cmsTranslation), n2 = u((e3) => e3.cmsConfiguration), a2 = u((e3) => e3.login), { data: o2, isLoggedIn: i2 } = a2 || {}, { email: s2, media_service_provider: c2 } = o2 || {}, r2 = (_a = t3.data.tvMenu) == null ? void 0 : _a.myAccount, [E2, M2] = d.useState(null), v2 = { loggingOut: g(r2, E2 === Z.LOGOUT_INDIVIDUAL ? "loggingOut" : "titleLoggingOutAllPopup"), logoutMessage: g(r2, E2 === Z.LOGOUT_INDIVIDUAL ? "logoutMessage" : "logoutAllDevicesConfirmation"), cancelButton: g(r2, E2 === Z.LOGOUT_INDIVIDUAL ? "cancelButton" : "cancelButtonLogoutAll"), logoutButton: g(r2, E2 === Z.LOGOUT_INDIVIDUAL ? "logoutButton" : "confirmLogoutAll"), titleMyAccount: g(r2, "titleMyAccount"), logoutButtonMain: g(r2, "logoutButton"), logoutAllDevicesButton: g(r2, "logoutAllDevicesButton"), logoutAllDevicesErrorMessage: g(r2, "logoutAllDevicesErrorMessage") }, { displayUsername: U2 = false, displayUserId: B2 = true } = ((_e = (_d = (_c = (_b = n2 == null ? void 0 : n2.data) == null ? void 0 : _b.modules) == null ? void 0 : _c.menu) == null ? void 0 : _d.myaccount) == null ? void 0 : _e.userInfo) || {}, { titleMyAccount: D2, logoutButtonMain: S2, logoutAllDevicesButton: R2, logoutAllDevicesErrorMessage: F2 } = v2, G2 = m(p.USERNAME), [k2, H2] = d.useState(false), [q2, Y2] = d.useState(false), P2 = (_h = (_g = (_f = n2 == null ? void 0 : n2.data) == null ? void 0 : _f.modules) == null ? void 0 : _g.auth) == null ? void 0 : _h.enableLogoutAllDevices, { logout: V2 } = u((e3) => e3.myAccount), { loading: J2, error: K2 } = V2 || {}, X2 = d.useRef(null);
      d.useEffect(() => {
        if (K2) {
          const t4 = { message: C.jsx(N, { title: F2, toastType: O.ERROR }) };
          X2.current = h(X2.current, t4, true, false), M2(null), H2(false), Y2(false), e2(x.resetLogoutState());
        }
      }, [K2]);
      const ee2 = { showModal: k2, onOkClick: () => {
        Y2(true), e2(x.setLogoutLoading());
        const t4 = E2 === Z.LOGOUT_ALL;
        t4 && y(j.CONFIRMED), _(t4);
      }, onCancelClick: () => {
        E2 === Z.LOGOUT_ALL && y(j.CANCELLED), M2(null), H2(false);
      }, translations: v2, disabled: q2, loading: J2 };
      return i2 && C.jsxs(C.Fragment, { children: [C.jsx($, { children: D2 }), C.jsx(W, { children: C.jsx(f, { image: b, className: "user-icon" }) }), C.jsxs(z, { children: [c2 === T.CTS && U2 && G2 && C.jsx(I, { children: G2 }), B2 && C.jsx(I, { children: s2 })] }), C.jsxs(Q, { children: [C.jsx(A, { className: "btn theme-btn", buttonHandler: (e3) => {
        ((e4) => {
          e4.preventDefault(), M2(Z.LOGOUT_INDIVIDUAL), H2(true);
        })(e3);
      }, id: L, children: S2.toLowerCase() }), P2 && C.jsx(A, { className: "btn theme-btn", buttonHandler: (e3) => {
        ((e4) => {
          e4.preventDefault(), M2(Z.LOGOUT_ALL), H2(true), y(j.INITIATED);
        })(e3);
      }, children: R2 })] }), k2 && C.jsx(w, { ...ee2 })] });
    }, K = () => {
      E({ category: M.CATEGORIES.MY_ACCOUNT, event_action: v.MANAGE_ACC_INITITATED, label_str: M.LABEL_STR.MY_ACCOUNT });
    }, X = () => {
      var _a, _b;
      const e2 = u((e3) => e3.cmsConfiguration), { enabled: t3 = true } = e2.data.modules.menu.myaccount.accountManagementFeature || {}, { clientManagementPortal: n2 = "" } = e2.data.modules.menu.myaccount.accountManagementFeature || {}, a2 = u((e3) => e3.cmsTranslation), o2 = (_a = a2.data.tvMenu) == null ? void 0 : _a.myAccount, i2 = (_b = a2.data.tvCore) == null ? void 0 : _b.accessibilityCore, s2 = { accountManagementHeading: g(o2, "accountManagementHeading"), accountManagementSubheading: g(o2, "accountManagementSubheading"), clientManagementPortalButton: g(o2, "clientManagementPortalButton"), openInNewTab: g(i2, "openInNewTab") }, { accountManagementHeading: c2, accountManagementSubheading: r2, clientManagementPortalButton: l2, openInNewTab: d2 } = s2;
      return t3 && C.jsxs(C.Fragment, { children: [C.jsxs(q, { children: [" ", c2] }), C.jsx(Y, { "aria-hidden": true }), C.jsx(P, { children: r2 }), C.jsx(V, { children: C.jsx(U, { className: "secondary-btn account-btn", url: n2, target: B, beforeClick: K, text: l2, ariaLabel: `${l2} ${d2}` }) })] });
    }, ee = n.p.withConfig({ componentId: "sc-4ac154e3-0" })(["line-height:", ";font-size:", ";color:", ";padding:8px 0px;width:350px;max-width:100%;text-transform:capitalize;margin:0 auto;@media (max-width:", "px){width:100%;}"], s.height20, i.subHeading, r.fadedBlack, a.tabletLandscape), te = () => {
      E({ category: M.CATEGORIES.MY_ACCOUNT, event_action: v.CONTACT_CUST_CARE_INITITATED, label_str: M.LABEL_STR.MY_ACCOUNT });
    }, ne = () => {
      E({ category: M.CATEGORIES.MY_ACCOUNT, event_action: v.VISIT_CUST_CARE_INITITATED, label_str: M.LABEL_STR.MY_ACCOUNT });
    }, ae = () => {
      var _a, _b;
      const e2 = u((e3) => e3.cmsConfiguration), t3 = e2.data.modules.menu.myaccount.customerCenterFeature.enabled, n2 = e2.data.modules.menu.myaccount.customerCenterFeature.customerCare, a2 = e2.data.modules.menu.myaccount.customerCenterFeature.customerCareNumber, o2 = u((e3) => e3.cmsTranslation), i2 = (_a = o2.data.tvMenu) == null ? void 0 : _a.myAccount, s2 = (_b = o2.data.tvCore) == null ? void 0 : _b.accessibilityCore, c2 = { customerCenterHeading: g(i2, "customerCenterHeading"), customerCenterSubheading: g(i2, "customerCenterSubheading"), contactCustomerCareButton: g(i2, "contactCustomerCareButton"), visitCustomerCenterButton: g(i2, "visitCustomerCenterButton"), openInNewTab: g(s2, "openInNewTab") }, { customerCenterHeading: r2 = "", customerCenterSubheading: l2 = "", contactCustomerCareButton: d2 = "", visitCustomerCenterButton: m2 = "", openInNewTab: p2 = "" } = c2;
      return t3 && C.jsxs(C.Fragment, { children: [C.jsxs(q, { children: [" ", r2] }), C.jsx(Y, { "aria-hidden": true }), C.jsx(P, { children: l2 }), C.jsxs(V, { children: [C.jsxs(U, { className: "secondary-btn account-btn", url: a2, beforeClick: te, target: B, ariaLabel: `${d2.toLowerCase()} ${p2}`, children: [C.jsx(f, { image: F }), d2.toLowerCase()] }), C.jsx(ee, { children: a2 }), C.jsx(U, { className: "secondary-btn account-btn", url: n2, beforeClick: ne, target: B, ariaLabel: `${m2.toLowerCase()} ${p2}`, text: m2.toLowerCase() })] })] });
    }, oe = () => {
      E({ category: M.CATEGORIES.MY_ACCOUNT, event_action: v.OPEN_FAQ_INITITATED, label_str: M.LABEL_STR.MY_ACCOUNT });
    }, ie = () => {
      var _a, _b;
      const e2 = u((e3) => e3.cmsTranslation), t3 = u((e3) => e3.cmsConfiguration), { enabled: n2 = true, openFaq: a2 = "https://www.tvgo.hu/gyik" } = t3.data.modules.menu.myaccount.frequentlyAskedQuestions || {}, o2 = (_a = e2.data.tvMenu) == null ? void 0 : _a.myAccount, i2 = (_b = e2.data.tvCore) == null ? void 0 : _b.accessibilityCore, s2 = { frequentlyAskedQuestionsHeading: g(o2, "frequentlyAskedQuestionsHeading"), openFaqButton: g(o2, "openFaqButton"), openInNewTab: g(i2, "openInNewTab") }, { frequentlyAskedQuestionsHeading: c2, openFaqButton: r2, openInNewTab: l2 } = s2;
      return n2 && C.jsxs(C.Fragment, { children: [C.jsxs(q, { children: [" ", c2] }), C.jsx(Y, { "aria-hidden": true }), C.jsx(V, { children: C.jsx(U, { className: "secondary-btn account-btn", url: a2, target: B, beforeClick: oe, testId: "faq-url", ariaLabel: `${r2} ${l2}`, text: r2 }) })] });
    }, se = () => {
      var _a;
      const e2 = u((e3) => e3.cmsTranslation), t3 = u((e3) => e3.cmsConfiguration), n2 = D(), { enabled: a2 = true } = t3.data.modules.menu.myaccount.consent || {}, o2 = (_a = e2.data.tvMenu) == null ? void 0 : _a.myAccount, i2 = { userConsentHeading: g(o2, "userConsentTitle"), openUserConsentLabel: g(o2, "openUserConsent") }, { userConsentHeading: s2, openUserConsentLabel: c2 } = i2;
      return a2 && C.jsxs(C.Fragment, { children: [C.jsxs(q, { children: [" ", s2] }), C.jsx(Y, { "aria-hidden": true }), C.jsx(V, { children: C.jsx(A, { buttonHandler: () => {
        n2(`${S.MY_ACCOUNT.PERSONALISED_USER_CONTENT}`);
      }, className: "secondary-btn account-btn", children: c2 }) })] });
    };
    e("Component", () => (G(), d.useEffect(() => {
      k({ label_str: R.MY_ACCOUNT });
    }, []), C.jsx(t2, { children: C.jsxs(H, { children: [C.jsx(J, {}), C.jsx(X, {}), C.jsx(ae, {}), C.jsx(ie, {}), C.jsx(se, {})] }) })));
  } };
});
