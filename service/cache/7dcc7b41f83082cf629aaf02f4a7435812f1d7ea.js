System.register(["./index-legacy-Bf7P5a3V.js"], function(e, t) {
  "use strict";
  var n, s, i, a, o, r, l, d, c, p, x, g, h, m, f, u, b, C, j, y, w, k, T, E, N, I, _, v, S, L, H, O, D, A;
  return { setters: [(e2) => {
    n = e2.u, s = e2.e, i = e2.R, a = e2.v, o = e2.p, r = e2.q, l = e2.n, d = e2.b, c = e2.T, p = e2.j, x = e2.bA, g = e2.bB, h = e2.w, m = e2.bC, f = e2.P, u = e2.fy, b = e2.a, C = e2.r, j = e2.ba, y = e2.fz, w = e2.eA, k = e2.D, T = e2.B, E = e2.F, N = e2.ej, I = e2.bc, _ = e2.bb, v = e2.Q, S = e2.am, L = e2.aH, H = e2.ak, O = e2.fA, D = e2._, A = e2.$;
  }], execute: function() {
    const t2 = n.div.withConfig({ componentId: "sc-3023f121-0" })(["height:80%;padding-top:12.5%;display:flex;flex-direction:column;justify-content:center;align-items:center;@media (max-width:", "px){padding:", ";padding-top:120px;}form{margin:0 auto;width:45%;min-width:350px;@media (max-width:", "px){width:100%;min-width:auto;}}.prsnlsd-cntnt-heading{display:flex;justify-content:center;color:#ffffff;font-family:", ";font-size:", ";line-height:", ";margin-bottom:40px;text-align:center;}.prsnlsd-cntnt-sub-heading{display:flex;justify-content:center;color:#ffffff;font-family:", ";font-size:", ";line-height:", ";margin-bottom:66px;text-align:center;}.usr-cnsnt-chck-box{height:24px;width:24px;border:1px solid ", ";border-radius:3px;background-color:#262626;}.consent-btns{margin-top:40px;text-align:center;.consent-btn{min-width:350px;height:48px;border-radius:8px;margin-bottom:12px;@media (max-width:", "px){max-width:350px;min-width:auto;width:100%;}}}"], s.tabletPortrait, i.TABLET_OR_MOBILE, s.mobileLarge, a.regular, o.title, r.height20, a.regular, o.EIGHTEEN, r.height20, l.veryDarkGray, s.mobileLarge), F = n.div.withConfig({ componentId: "sc-45066ee0-0" })(["display:flex;padding:18px;border-bottom:", ";flex-direction:column;@media (max-width:", "px){padding:18px 0;}.consent-checkbox{display:flex;label{display:flex;flex-direction:row-reverse;}.checkmark{background:", ";border:1px solid ", ";border-radius:3px;position:relative;margin-right:24px;&:after{border:solid #74ad3a;border-width:0 2px 2px 0;top:1px;width:6px;height:15px;}}}.consent-details{margin-left:48px;.title{font-size:", ";letter-spacing:0.7px;line-height:", ";}.consent-subheading{font-size:", ";letter-spacing:0.62px;line-height:", ";color:", ";margin-top:7px;max-height:50px;overflow:hidden;}.rd-ful-cnsnt{display:flex;margin-top:12px;cursor:pointer;background:none;align-items:center;}.redirect-link{font-size:", ";line-height:", ";margin-right:8px;}}"], (e2) => e2.isLastElement ? "none" : "1px solid rgba(255, 255, 255, 0.1)", s.mobileLarge, l.darkGray, l.veryDarkGray, o.EIGHTEEN, r.height24, o.subHeading, r.height24, l.fadedBlack, o.EIGHTEEN, r.TWENTY_FIVE), M = n.div.withConfig({ componentId: "sc-5eb56783-0" })(["padding:284px 16% 0;position:relative;@media (max-width:", "px){padding:120px 16% 0;}@media (max-width:", "px){padding:120px 15px 0;}.consent-modal-title{color:", ";font-family:", ";font-size:", ";line-height:", " text-shadow:0 2px 7px 0 rgba(23,24,26,0.76);margin-bottom:24px;}.consent-modal-description{opacity:0.6;color:", ";font-family:", ";font-size:", ";line-height:", ";}"], s.tabletPortrait, s.mobileLarge, l.white, a.regular, o.FIFTY_SIX, r.SIXTY_TWO, l.white, a.regular, o.subHeading, r.TWENTY_TWO), R = (e2) => {
      var _a;
      const { showModal: t3, backdropClickHandler: n2, title: s2, description: i2 } = e2 || {}, a2 = d((e3) => e3.cmsTranslation), o2 = (_a = a2.data.tvMenu) == null ? void 0 : _a.userConsent, r2 = { personalisedConsentTitle: c(o2, s2), personalisedConsentDescription: c(o2, i2) }, { personalisedConsentTitle: l2, personalisedConsentDescription: u2 } = r2;
      return p.jsx(x, { close: n2, isOpen: t3, contentClass: "fullscreen-content-class", children: p.jsxs(M, { role: h.ROLE_REGION, "aria-labelledby": g, children: [p.jsx(m, { close: n2, showLineAfterHeader: false, className: "right-align-close" }), p.jsx(f, { text: l2, className: "consent-modal-title" }), p.jsx(f, { text: u2, className: "consent-modal-description" })] }) });
    }, z = (e2) => {
      var _a;
      const { index: t3, consent: n2 } = e2 || {}, { required: s2, pre_checked: i2, cms_key_name: a2, code: o2 } = n2 || {}, r2 = u(o2 + "_title"), l2 = u(o2 + "_description"), x2 = d((e3) => e3.userConsent), g2 = d((e3) => e3.cmsTranslation), h2 = d((e3) => e3.cmsConfiguration), m2 = (_a = g2.data.tvMenu) == null ? void 0 : _a.userConsent, v2 = h2.data.modules.userConsent, { data: S2 } = x2 || {}, L2 = b(), [H2, O2] = C.useState(false), D2 = { readFullConsent: c(m2, "readFullConsent"), personalisedConsentTitle: c(m2, r2), personalisedConsentDescription: c(m2, l2) }, { readFullConsent: A2, personalisedConsentTitle: M2, personalisedConsentDescription: z2 } = D2, { enabled: G, default: B } = v2[a2];
      return C.useEffect(() => {
        (n2 == null ? void 0 : n2.code) === j.PERSONALISED_CONSENT && L2(y.setRecommendationOptIn(n2 == null ? void 0 : n2.pre_checked));
      }, []), G && p.jsxs(p.Fragment, { children: [p.jsxs(F, { isLastElement: !(t3 !== S2.length - 1), children: [p.jsx(w, { data: n2, className: "consent-checkbox", checked: null == i2 ? B : i2, isRequired: s2, onCheckboxClick: ({ data: e3, event: t4, setIsChecked: n3 }) => {
        const { target: { checked: s3 } = {} } = t4;
        n3 && n3(s3);
        const i3 = I(e3, s3);
        L2(_.setSelectedConsents(i3));
      }, text: M2, id: `consent-${t3}` }), p.jsxs(k, { className: "consent-details", children: [p.jsx(f, { text: z2, className: "consent-subheading" }), p.jsxs(T, { className: "rd-ful-cnsnt", buttonHandler: () => {
        O2(true);
      }, children: [p.jsx(f, { text: A2, className: "redirect-link" }), p.jsx(E, { image: N })] })] })] }, t3), p.jsx(R, { showModal: H2, backdropClickHandler: () => {
        O2(false);
      }, title: r2, description: l2 })] });
    };
    e("Component", () => {
      var _a, _b, _c;
      const e2 = v(), n2 = d((e3) => e3.userConsent), s2 = d((e3) => e3.cmsTranslation), i2 = (_b = (_a = s2.data) == null ? void 0 : _a.tvCore) == null ? void 0 : _b.core, a2 = d((e3) => e3.cmsConfiguration), o2 = c(i2, "genericErrorWeb"), r2 = (_c = s2.data.tvMenu) == null ? void 0 : _c.userConsent, { data: l2, selectedConsents: x2, error: g2, loading: h2, isSSR: m2 } = n2 || {}, u2 = l2 && l2.length && (l2 || []).filter((e3) => e3.code !== j.CATCHUP_OPT_IN), y2 = b(), [w2, E2] = C.useState(false), N2 = C.useRef(null), I2 = { pageTitle: c(r2, "pageTitle"), pageSubtitle: c(r2, "pageSubtitle"), confirmLabel: c(r2, "confirm") }, { pageTitle: F2, pageSubtitle: M2, confirmLabel: R2 } = I2, { myaccount: { consent: { enabled: G } } } = a2.data.modules.menu || {};
      C.useEffect(() => {
        G || e2(S.MY_ACCOUNT.BASE, { replace: true }), m2 || (y2(_.resetUserConsent()), y2(_.fetchUserConsent()));
      }, []), C.useEffect(() => {
        g2 && u2 && u2.length && y2(L.setHeaderInfoMessage({ message: g2.displayMessage }));
      }, [g2]), C.useEffect(() => {
        N2 && N2.current && E2(B());
      }, [N2, x2]);
      const B = () => !!(N2 && N2.current && N2.current.checkValidity()) || false;
      return p.jsxs(p.Fragment, { children: [h2 && p.jsx(k, { className: "loader", children: p.jsx(H, {}) }), p.jsxs(t2, { children: [!h2 && u2 && u2.length > 0 && p.jsxs(O, { onSubmit: (e3) => {
        e3.preventDefault(), w2 && x2 && (y2(_.toggleLoading()), y2(_.updateUserConsents(x2)));
      }, ref: N2, testId: "consent-list", children: [p.jsx(f, { text: F2, className: "prsnlsd-cntnt-heading" }), p.jsx(f, { text: M2, className: "prsnlsd-cntnt-sub-heading" }), u2.map((e3, t3) => p.jsx(z, { index: t3, consent: e3 }, t3)), p.jsx(k, { className: "consent-btns", children: p.jsx(T, { text: R2, className: "consent-btn theme-btn", type: "submit", ariaDisabled: !x2 }) })] }), g2 && !(u2 == null ? void 0 : u2.length) && p.jsx(k, { className: "screen-center", testId: "consent-error", children: p.jsx(D, { message: A(g2, o2), retryHandler: () => {
        y2(_.toggleLoading()), y2(_.fetchUserConsent());
      } }) })] })] });
    });
  } };
});
