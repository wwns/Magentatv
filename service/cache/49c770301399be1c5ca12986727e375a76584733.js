System.register(["./index-legacy-Bf7P5a3V.js", "./SingleChannelSubscribeOptions-legacy-CQ-ArLML.js", "./getFormattedCurrency-legacy-DqnyS9LF.js", "./TermsAndConditions-legacy-C3jJlmAt.js"], function(e, t) {
  "use strict";
  var n, i, a, s, r, o, c, l, d, p, h, u, g, m, x, f, b, w, C, y, P, I, N, T, j, S, _, O, A, v, R, k, L, E, F, M, B, D, H, U, $, z, G, q, V, W;
  return { setters: [(e2) => {
    n = e2.u, i = e2.p, a = e2.q, s = e2.e, r = e2.v, o = e2.hQ, c = e2.r, l = e2.bz, d = e2.V, p = e2.aF, h = e2.W, u = e2.j, g = e2.B, m = e2.F, x = e2.co, f = e2.bx, b = e2.aN, w = e2.cj, C = e2.U, y = e2.i, P = e2.k, I = e2.T, N = e2.hR, T = e2.h6, j = e2.b, S = e2.a, _ = e2.cJ, O = e2.aH, A = e2.aI, v = e2.aE, R = e2.hS, k = e2.bI, L = e2.x, E = e2.bJ, F = e2.g9, M = e2.bA, B = e2.D, D = e2.bB, H = e2.w, U = e2.bC, $ = e2.P, z = e2.b2;
  }, (e2) => {
    G = e2.c, q = e2.L;
  }, (e2) => {
    V = e2.g;
  }, (e2) => {
    W = e2.T;
  }], execute: function() {
    e("P", n.span.withConfig({ componentId: "sc-a3c3283d-0" })(["padding-top:20px;&:empty{display:none;}display:flex;flex-wrap:wrap;p,span{font-size:", ";line-height:", ";}.show-bar{border-left:2px solid #fff;padding:0 8px;display:flex;align-items:center;&:first-child{padding-left:0;border:none;}}.age-rating-icon{span,img{margin-right:5px;&:last-child{margin-right:0;}}img{height:26px;@media (max-width:", "px){height:20px;}}}img{height:26px;@media (max-width:", "px){height:20px;}}@media (max-width:", "px){padding-top:10px;p,span{font-size:", ";line-height:", ";}}@media (max-width:", "px){p,span{line-height:", ";}}"], i.heading, a.height28, s.tabletPortrait, s.tabletPortrait, s.tabletPortrait, i.subHeading, a.height16, s.mobileLarge, a.height20)), e("p", "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='24px'%20height='24px'%20viewBox='0%200%2024%2024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e32074361-E9B6-4F87-B106-5AA7351B6086svg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-181.000000,%20-810.000000)'%3e%3cg%20id='play_solid'%20transform='translate(181.000000,%20810.000000)'%3e%3cpolygon%20id='Path'%20points='0%200%2024.000375%200%2024.000375%2024%200%2024'%3e%3c/polygon%3e%3cpolygon%20id='Path'%20fill='%23FFFFFF'%20points='6.750375%203%2020.750375%2012%206.750375%2021'%3e%3c/polygon%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e");
    const t2 = n.div.withConfig({ componentId: "sc-85d2493b-0" })(["padding-right:12px;min-width:26px;"]), J = n.div.withConfig({ componentId: "sc-85d2493b-1" })(["flex-direction:column;flex:1;overflow:hidden;white-space:nowrap;}"]), X = n.p.withConfig({ componentId: "sc-85d2493b-2" })(["color:rgba(255,255,255,0.98);font-family:", ";font-size:16px;font-weight:500;line-height:16px;text-align:left;white-space:normal;"], r.medium), Y = n.p.withConfig({ componentId: "sc-85d2493b-3" })(["opacity:0.7;color:#ffffff;font-family:", ";font-size:12px;line-height:12px;text-align:left;"], r.medium), Z = n.span.withConfig({ componentId: "sc-85d2493b-4" })(["display:inline-block;"]), K = e("s", (e2) => !!(e2 >= 5 && e2 <= 95)), Q = e("M", (e2) => {
      const { name: n2, description: i2, showSeekBar: a2, onClickHandler: s2, completed: r2, showImage: b2 = true, imageSrc: w2 = o, showLoader: C2 = false, className: y2 = "", showDescription: P2 = true, ariaLabel: I2 } = e2 || {}, { isDisabled: N2 = false } = e2 || {}, [T2, j2] = c.useState(""), S2 = c.useRef(T2), _2 = c.useRef(null);
      return c.useEffect(() => {
        const e3 = () => {
          const e4 = f(_2.current, S2.current);
          S2.current = e4, j2(e4);
        };
        setTimeout(() => e3(), 0);
        const t3 = l(e3, 100);
        return d(window, p, t3), () => {
          h(window, p, t3);
        };
      }, []), u.jsxs(g, { buttonHandler: s2, disabled: N2, showLoader: C2, className: y2, children: [b2 && u.jsx(t2, { children: u.jsx(m, { image: w2, height: "18px", width: "14px" }) }), u.jsxs(J, { ref: _2, children: [u.jsx(X, { children: n2 }), P2 && i2 && u.jsx(Y, { children: u.jsx(Z, { className: T2, title: i2, "aria-label": I2 || i2, children: i2 }) })] }), a2 && K(r2) && u.jsx(x, { completed: `${r2}%`, backgroundColor: "white", position: "absolute", progressBarClass: "btn-progress-bar" })] });
    }), ee = e("a", (e2, t3, n2, i2, a2) => {
      const s2 = V(t3, n2) || "";
      i2[a2] = s2;
      const r2 = b(e2, i2);
      return w(r2);
    }), te = e("j", (e2, t3, n2 = " | ") => {
      if (!e2 || !t3) return e2;
      const i2 = "string" != typeof t3 ? t3.join(n2) : t3;
      return i2 ? [e2, i2].join(n2) : e2;
    }), ne = e("b", (e2, t3, n2) => {
      const { assistiveMediaFindabilityIcons: i2 } = C({ translationKey: ["assistiveMediaFindabilityIcons"], tvCoreTranslations: n2 });
      return `${t3} ${e2 == null ? void 0 : e2.reduce((e3, t4, n3) => e3 + `${0 !== n3 ? "," : ""} ${t4.description_key}`, `${i2} : `)}`;
    }), ie = e("g", (e2) => e2 == null ? void 0 : e2.map((e3) => e3.translation_key)), ae = e("m", (e2, t3) => {
      var _a, _b;
      const n2 = y(P.CMS_TRANSLATION), i2 = y(P.CMS_CONFIGURATION), { onDemand: a2 } = (i2 == null ? void 0 : i2.data.modules.transaction) || {}, { rental: s2 = true, purchase: r2 = false } = a2 || {}, o2 = (_b = (_a = n2 == null ? void 0 : n2.data) == null ? void 0 : _a.detail) == null ? void 0 : _b.action, c2 = I(o2, "titleRent"), l2 = I(o2, "titlePurchase"), d2 = I(o2, "titleRentOrPurchase"), p2 = se(e2, s2), h2 = se(t3, r2);
      let u2;
      return p2 && !h2 ? u2 = c2 : !p2 && h2 ? u2 = l2 : p2 && h2 && (u2 = re(d2)), u2;
    }), se = (e2, t3) => !!(t3 && e2 && e2.length), re = (e2) => {
      const t3 = e2.toLowerCase().split(N);
      return T(t3[0]).concat(N, t3[1].toLowerCase(), N, T(t3[2]));
    }, oe = e("c", (e2) => {
      var _a, _b;
      const t3 = y(P.CMS_CONFIGURATION), { onDemand: n2 } = ((_b = (_a = t3 == null ? void 0 : t3.data) == null ? void 0 : _a.modules) == null ? void 0 : _b.transaction) || {}, { rental: i2 = true } = n2 || {};
      return i2 && (e2 == null ? void 0 : e2.length) || 0;
    }), ce = e("d", (e2) => {
      var _a, _b;
      const t3 = y(P.CMS_CONFIGURATION), { onDemand: n2 } = ((_b = (_a = t3 == null ? void 0 : t3.data) == null ? void 0 : _a.modules) == null ? void 0 : _b.transaction) || {}, { purchase: i2 = false } = n2 || {};
      return i2 && (e2 == null ? void 0 : e2.length) || 0;
    }), le = (e("R", (e2) => {
      var _a, _b, _c, _d, _e;
      const { rent: t3, purchase: n2, updateActiveModal: i2, isFromBinge: a2, onRentPurchaseSuccess: s2, showImage: r2 = true, showDescription: o2 = true, showSeekBar: l2 = true, className: d2 = "", rentPurchaseClickEvent: p2 } = e2, h2 = j((e3) => e3.cmsTranslation), g2 = j((e3) => e3.rentPurchaseContent), { error: m2, data: x2, loading: f2 } = g2 || {}, { offer_id: w2 } = x2 || {}, C2 = j((e3) => e3.details), y2 = S(), P2 = (_b = (_a = h2.data) == null ? void 0 : _a.detail) == null ? void 0 : _b.action, N2 = (_d = (_c = h2.data) == null ? void 0 : _c.detail) == null ? void 0 : _d.detailPage, T2 = (_e = h2.data) == null ? void 0 : _e.tvCore, R2 = I(N2, "rentBtnSubTitle"), k2 = I(N2, "purchaseBtnSubTitle"), L2 = I(P2, "titleRentPurchaseBtnSubTitle"), { contentType: E2, openedEpisodeId: F2, id: M2 } = C2 || {}, { price_double: B2, content_expiry_message: D2, quality: H2, currency: U2 } = (t3 == null ? void 0 : t3[0]) || {}, { price_double: $2, quality: z2, currency: q2 } = (n2 == null ? void 0 : n2[0]) || {}, [W2, J2] = c.useState(null);
      let X2;
      c.useEffect(() => ((t3 || n2) && Y2(), a2 && se2(), () => {
        y2(_.setRentPurchaseInitialState());
      }), []), c.useEffect(() => {
        m2 && (y2(O.setHeaderInfoMessage({ isPlayer: a2 })), y2(_.setRentPurchaseInitialState()));
      }, [m2]), c.useEffect(() => {
        w2 && s2 && s2({ id: M2, contentType: E2, openedEpisodeId: F2 });
      }, [w2]);
      const Y2 = () => {
        let e3;
        const i3 = oe(t3) + ce(n2);
        if (1 === i3) e3 = Z2();
        else if (i3 > 1) {
          const i4 = Math.min(oe(t3) ? K2(t3) : Number.MAX_SAFE_INTEGER, ce(n2) ? K2(n2) : Number.MAX_SAFE_INTEGER), a3 = V(i4, U2);
          e3 = b(L2, [a3]);
        }
        J2(e3);
      }, Z2 = () => {
        const e3 = oe(t3), i3 = e3 && R2 || k2, a3 = e3 ? B2 : $2, s3 = e3 && U2 || q2, r3 = e3 && [H2, D2] || [z2], o3 = e3 ? 2 : 1, c2 = A((t3 == null ? void 0 : t3[0]) || (n2 == null ? void 0 : n2[0])), l3 = ie(c2), d3 = ee(i3, a3, s3, r3, o3);
        return X2 = (c2 == null ? void 0 : c2.length) > 0 && ne(c2, ee(i3, a3, s3, r3, o3), T2), (l3 == null ? void 0 : l3.length) > 0 ? te(d3, l3) : d3;
      }, K2 = (e3) => Math.min(...e3.map((e4) => e4.price_double)), se2 = () => {
        !oe(t3) && !ce(n2) || m2 || (!a2 && p2 && p2(), i2(v.RENT_PURCHASE_MODAL));
      }, re2 = { onClickHandler: se2, name: ae(t3, n2), description: W2, showImage: r2, imageSrc: G, showLoader: f2, isDisabled: f2, showDescription: o2, showSeekBar: l2, className: d2, ariaLabel: X2 };
      return u.jsx(u.Fragment, { children: (!a2 || !f2) && u.jsx(Q, { ...re2 }) });
    }), n.div.withConfig({ componentId: "sc-33c15073-0" })([".schedule-header{margin-bottom:16px;}"])), de = n.div.withConfig({ componentId: "sc-33c15073-1" })(["padding:14px;display:flex;flex-direction:column;justify-content:center;align-items:center;.cnfrm-msg{text-align:center;font-family:", ";font-size:", ";line-height:", ";@media (max-width:", "px){font-size:", ";line-height:", ";}}"], r.regular, i.title, a.height28, s.tabletLandscape, i.heading, a.height24), pe = n.div.withConfig({ componentId: "sc-33c15073-2" })(["margin-top:45px;display:flex;width:100%;justify-content:center;.btn{display:flex;justify-content:center;text-transform:capitalize;min-width:auto;width:40%;@media (max-width:", "px){width:100%;}&:first-child{margin-right:8px;}}"], s.tabletLandscape), he = e("l", { setPopupType: (e2) => ({ type: R.SET_POPUP_TYPE, response: { popupType: e2 } }), showRentPurchaseModal: (e2) => ({ type: R.SET_RENT_PURCHASE_SHOW_MODAL, response: { showModal: e2 } }) }), ue = n.div.withConfig({ componentId: "sc-703c7059-0" })(["text-align:center;font-size:20px;color:rgba(255,255,255,0.6);margin-bottom:16px;"]), ge = n.span.withConfig({ componentId: "sc-703c7059-1" })(["display:flex;width:100%;justify-content:space-between;.buttonLabel{padding-right:8px;word-break:break-word;text-transform:uppercase;}"]), me = (e2) => {
      var _a, _b, _c, _d, _e;
      const t3 = j((e3) => e3.cmsTranslation), n2 = (_b = (_a = t3.data) == null ? void 0 : _a.detail) == null ? void 0 : _b.detailPage, i2 = I(n2, "rentSubLabel"), a2 = I((_d = (_c = t3 == null ? void 0 : t3.data) == null ? void 0 : _c.detail) == null ? void 0 : _d.action, "titleRentOptions"), s2 = (_e = t3.data) == null ? void 0 : _e.tvCore, { rent: r2, onItemClicked: o2 } = e2 || {};
      return u.jsxs(q, { children: [u.jsx(ue, { children: a2 }), r2.map((e3) => {
        const { price_double: t4, quality: n3, offer_id: a3, content_expiry_message: r3, currency: c2 } = e3 || {};
        let l2 = b(i2, [r3, n3]);
        const d2 = A(e3), p2 = ie(d2);
        l2 = (p2 == null ? void 0 : p2.length) ? te(l2, p2) : l2;
        const h2 = ne(d2, b(i2, [r3, n3]), s2), g2 = V(t4, c2), x2 = (d2 == null ? void 0 : d2.length) > 0 ? h2 : l2;
        return u.jsxs(k, { onClickCallback: () => o2(e3, E.rent), className: "theme-btn", children: [u.jsx(m, { image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='22px'%20height='22px'%20viewBox='0%200%2022%2022'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e41A0768E-20F1-4713-A2AB-B619FD6AAFD4@svg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-1645.000000,%20-1730.000000)'%20fill='%23FFFFFF'%20fill-rule='nonzero'%3e%3cg%20id='A-CH/Links/SAT1'%20transform='translate(1645.499798,%201730.499933)'%3e%3cpath%20d='M10.4739522,3.36539654e-05%20C6.22507767,0.0107354174%202.40142401,2.58100602%200.787397713,6.51139627%20C-0.826628589,10.4417865%200.0871464755,14.9574961%203.10228623,17.9511529%20C6.11742598,20.9448096%2010.639554,21.8262721%2014.5583028,20.1841831%20C18.4770516,18.5420941%2021.0199158,14.7001596%2021.000316,10.4513175%20C20.9733371,4.66111779%2016.2641959,-0.0144705136%2010.4739522,3.36539654e-05%20Z%20M11.2239522,11.2200675%20C10.869643,11.5734713%2010.3132342,11.6227615%209.90231672,11.3371462%20C9.49139925,11.0515309%209.3436852,10.512828%209.55145218,10.0575675%20L4.50020218,4.99131746%20L5.02895218,4.45881746%20L10.1252022,9.53631746%20C10.3193102,9.45416147%2010.5338751,9.43322831%2010.7402022,9.47631746%20L14.3364522,5.86506746%20L15.1352022,6.66006746%20L11.5389522,10.2713175%20C11.6117008,10.6172955%2011.5028163,10.976473%2011.2502022,11.2238175%20L11.2239522,11.2200675%20Z'%20id='Shape'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" }), u.jsxs(ge, { children: [u.jsx(L, { className: "buttonLabel", ariaLabel: x2, children: l2 }), u.jsx(L, { children: g2 })] })] }, a3);
      })] });
    }, xe = (e2) => {
      var _a, _b, _c, _d, _e;
      const t3 = j((e3) => e3.cmsTranslation), n2 = (_b = (_a = t3.data) == null ? void 0 : _a.detail) == null ? void 0 : _b.detailPage, i2 = I(n2, "purchaseSubLabel"), a2 = I((_d = (_c = t3 == null ? void 0 : t3.data) == null ? void 0 : _c.detail) == null ? void 0 : _d.action, "titlePurchaseOptions"), s2 = (_e = t3.data) == null ? void 0 : _e.tvCore, { purchase: r2, onItemClicked: o2 } = e2 || {};
      return u.jsxs(q, { children: [u.jsx(ue, { children: a2 }), r2.map((e3) => {
        const { price_double: t4, quality: n3, offer_id: a3, currency: r3 } = e3 || {};
        let c2 = b(i2, [n3]);
        const l2 = A(e3), d2 = ie(l2);
        c2 = (d2 == null ? void 0 : d2.length) > 0 ? te(c2, d2) : c2;
        const p2 = V(t4, r3), h2 = (l2 == null ? void 0 : l2.length) > 0 ? ne(l2, b(i2, [n3]), s2) : c2;
        return u.jsxs(k, { onClickCallback: () => o2(e3, E.purchase), className: "theme-btn", children: [u.jsx(m, { image: G }), u.jsxs(ge, { children: [u.jsx(L, { ariaLabel: h2, className: "buttonLabel", children: c2 }), u.jsx(L, { children: p2 })] })] }, a3);
      })] });
    };
    e("e", (e2) => {
      var _a, _b, _c, _d, _e2, _f;
      const t3 = S(), { showModal: n2, backdropClickHandler: i2, rent: a2, purchase: s2, episodeName: r2, episodeNumber: o2, programId: l2, providerId: d2, isFromBinge: p2, bingeData: h2, onButtonClick: m2, isAdult: x2 } = e2 || {}, f2 = j((e3) => e3.securitySettings), b2 = j((e3) => e3.rentPurchaseModal), w2 = j((e3) => e3.cmsTranslation), C2 = j((e3) => e3.details), y2 = j((e3) => e3.initialConfiguration), P2 = j((e3) => e3.bingeWrapperV2), { data: N2 } = C2 || {};
      let { name: T2 } = N2 || {};
      const { popupType: O2 } = b2 || {}, A2 = (_b = (_a = w2.data) == null ? void 0 : _a.tvCore) == null ? void 0 : _b.core, v2 = (_d = (_c = w2.data) == null ? void 0 : _c.detail) == null ? void 0 : _d.detailPage, k2 = (_f = (_e2 = w2.data) == null ? void 0 : _e2.detail) == null ? void 0 : _f.action, L2 = I(k2, "titleRent"), z2 = I(A2, "labelNo"), G2 = I(A2, "labelYes"), q2 = I(v2, "rentConfirmationMsgWeb"), { pinPreferences: V2 } = f2 || {}, { purchases: J2 } = V2 || {}, { userPin: X2 } = y2 || {}, { isParentalControlEnabled: Y2 } = X2 || {}, [Z2, K2] = c.useState(q2), [Q2, te2] = c.useState(false), ne2 = c.useRef(null), { data: ie2 } = P2 || {};
      T2 = p2 ? (h2 == null ? void 0 : h2.name) || (ie2 == null ? void 0 : ie2.name) || "" : T2;
      const [se2, re2] = c.useState(true), [ue2, ge2] = c.useState("rent-modal"), fe = I(v2, "confirmationTransactionTitle"), be = I(v2, "confirmationTransactionMessage"), we = I(v2, "acceptAndPurchase");
      c.useEffect(() => {
        Ce() > 1 ? t3(he.setPopupType(R.OPTIONS_POPUP)) : (oe(a2) && Ie(E.rent), ce(s2) && Ie(E.purchase));
      }, [a2, s2]);
      const Ce = () => oe(a2) + ce(s2), ye = (e3) => {
        re2(true);
        const { quality: n3, price_double: i3, currency: a3, content_expiry_message: s3 } = e3 || {};
        if (n3 && i3 + "" && a3 && T2) {
          const e4 = ee(q2, i3, a3, [T2, n3, s3], 3);
          K2(e4);
        }
        t3(he.setPopupType(R.RENT_CONFIRMATION_POPUP));
      }, Pe = () => {
        re2(true), ge2("terms-conditions-modal"), t3(he.setPopupType(R.PURCHASE_TERMS_AND_CONDITIONS_POPUP));
      }, Ie = (e3) => {
        const t4 = e3 === E.rent ? a2 == null ? void 0 : a2[0] : s2 == null ? void 0 : s2[0];
        ne2.current = t4, t4 && Ne(e3);
      }, Ne = (e3) => {
        re2(false), ne2 && ne2.current && (J2 ? F(Y2, { successCall: () => e3 === E.rent ? ye(ne2.current) : Pe(), onModalClose: Te }, { onCancel: Te }) : e3 === E.rent ? ye(ne2.current) : Pe());
      }, Te = () => {
        re2(true), i2();
      }, je = () => {
        i2();
      }, Se = (e3, n3) => {
        m2 && m2();
        const i3 = { episodeName: r2, episodeNumber: o2, providerId: d2 };
        n3 === E.rent ? t3(_.rentContent(e3, i3, l2, p2, x2)) : t3(_.purchaseContent(e3, i3, l2, p2, x2));
      }, _e = (e3, t4) => {
        e3 && (ne2.current = e3, te2(true), e3 && Ne(t4));
      };
      return u.jsx(u.Fragment, { children: se2 && u.jsxs(M, { close: i2, isOpen: n2, contentClass: ue2, "aria-haspopup": true, children: [O2 === R.OPTIONS_POPUP && u.jsxs(B, { role: H.ROLE_REGION, ariaLabelledby: D, children: [u.jsx(U, { close: i2, title: ae(a2, s2) }), !!oe(a2) && u.jsx(me, { rent: a2, onItemClicked: _e }), !!ce(s2) && u.jsx(xe, { purchase: s2, onItemClicked: _e })] }), O2 === R.RENT_CONFIRMATION_POPUP && u.jsxs(le, { role: H.ROLE_REGION, "aria-labelledby": D, children: [u.jsx(U, { close: i2, title: Q2 && L2, showBack: Q2, className: Q2 && "schedule-header", onBackClick: () => {
        Ce() > 1 ? t3(he.setPopupType(R.OPTIONS_POPUP)) : i2();
      }, showClose: Q2, showLineAfterHeader: Q2 }), u.jsxs(de, { children: [u.jsx($, { text: Z2, className: "cnfrm-msg" }), u.jsxs(pe, { children: [u.jsx(g, { className: "btn secondary-btn", text: z2, buttonHandler: je }), u.jsx(g, { className: "btn theme-btn", text: G2, buttonHandler: () => {
        i2(), Se(ne2.current, E.rent);
      } })] })] })] }), O2 === R.PURCHASE_TERMS_AND_CONDITIONS_POPUP && u.jsx(W, { title: fe, description: be, buttonText: we, onclose: je, purchaseClickHandler: () => {
        i2(), Se(ne2.current, E.purchase);
      } })] }) });
    }), e("h", (e2) => {
      var _a, _b;
      if (!(e2 == null ? void 0 : e2.length)) return "";
      const t3 = [...e2], n2 = y(P.CMS_TRANSLATION) || {}, i2 = (_b = (_a = n2.data) == null ? void 0 : _a.tvCore) == null ? void 0 : _b.core, a2 = I(i2, "comma"), s2 = I(i2, "and");
      let r2 = t3[0];
      if (t3.length > 1) {
        const e3 = t3.splice(-1, 1);
        r2 = `${t3.join(a2 + " ")} ${s2} ${e3}`;
      }
      return r2;
    }), e("f", (e2) => {
      var _a, _b;
      const t3 = y(P.CMS_TRANSLATION) || {}, n2 = ((_b = (_a = t3 == null ? void 0 : t3.data) == null ? void 0 : _a.tvCore) == null ? void 0 : _b.core) || {}, i2 = /* @__PURE__ */ new Set();
      return (e2 || []).forEach((e3) => {
        const t4 = I(n2, e3) || I(n2, e3.toLowerCase());
        t4 && i2.add(t4);
      }), i2;
    }), e("i", (e2, t3, n2, i2, a2) => {
      var _a, _b;
      if ((e2 = Number(e2 || 0)) > 0 && t3) return `${e2}. ${t3}`;
      if (t3) return t3;
      if (e2 && !t3) {
        const t4 = y(P.CMS_TRANSLATION), i3 = (_b = (_a = t4 == null ? void 0 : t4.data) == null ? void 0 : _a.detail) == null ? void 0 : _b.detailPage;
        return `${z(i3, n2, "seriesprefixname")} ${z(i3, e2, "episodeprefixname")}`;
      }
      return e2 || t3 || !a2 ? i2 : a2;
    }), e("k", (e2, t3) => e2 && e2.map((e3) => (e3.isOpen = !(e3.id !== t3), e3)));
  } };
});
