import { u as e, p as t, q as n, e as a, v as i, hQ as s, r as o, bz as l, V as r, aF as c, W as d, j as u, B as p, F as h, co as m, bx as g, aN as x, cj as f, U as v, i as b, k as w, T as C, hR as P, h6 as y, b as I, a as N, cJ as T, aH as j, aI as _, aE as S, hS as O, bI as A, x as R, bJ as k, g9 as L, bA as E, D as F, bB as M, w as B, bC as D, P as H, b2 as U } from "./index-Dm4QOFeS.js";
import { c as z, L as G } from "./SingleChannelSubscribeOptions-DLEkjm7X.js";
import { g as q } from "./getFormattedCurrency-DzZnCLr-.js";
import { T as V } from "./TermsAndConditions-BgE7yItv.js";
const W = e.span.withConfig({ componentId: "sc-a3c3283d-0" })(["padding-top:20px;&:empty{display:none;}display:flex;flex-wrap:wrap;p,span{font-size:", ";line-height:", ";}.show-bar{border-left:2px solid #fff;padding:0 8px;display:flex;align-items:center;&:first-child{padding-left:0;border:none;}}.age-rating-icon{span,img{margin-right:5px;&:last-child{margin-right:0;}}img{height:26px;@media (max-width:", "px){height:20px;}}}img{height:26px;@media (max-width:", "px){height:20px;}}@media (max-width:", "px){padding-top:10px;p,span{font-size:", ";line-height:", ";}}@media (max-width:", "px){p,span{line-height:", ";}}"], t.heading, n.height28, a.tabletPortrait, a.tabletPortrait, a.tabletPortrait, t.subHeading, n.height16, a.mobileLarge, n.height20), J = "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='24px'%20height='24px'%20viewBox='0%200%2024%2024'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e32074361-E9B6-4F87-B106-5AA7351B6086svg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-181.000000,%20-810.000000)'%3e%3cg%20id='play_solid'%20transform='translate(181.000000,%20810.000000)'%3e%3cpolygon%20id='Path'%20points='0%200%2024.000375%200%2024.000375%2024%200%2024'%3e%3c/polygon%3e%3cpolygon%20id='Path'%20fill='%23FFFFFF'%20points='6.750375%203%2020.750375%2012%206.750375%2021'%3e%3c/polygon%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e", X = e.div.withConfig({ componentId: "sc-85d2493b-0" })(["padding-right:12px;min-width:26px;"]), Y = e.div.withConfig({ componentId: "sc-85d2493b-1" })(["flex-direction:column;flex:1;overflow:hidden;white-space:nowrap;}"]), Z = e.p.withConfig({ componentId: "sc-85d2493b-2" })(["color:rgba(255,255,255,0.98);font-family:", ";font-size:16px;font-weight:500;line-height:16px;text-align:left;white-space:normal;"], i.medium), K = e.p.withConfig({ componentId: "sc-85d2493b-3" })(["opacity:0.7;color:#ffffff;font-family:", ";font-size:12px;line-height:12px;text-align:left;"], i.medium), Q = e.span.withConfig({ componentId: "sc-85d2493b-4" })(["display:inline-block;"]), $ = (e2) => !!(e2 >= 5 && e2 <= 95), ee = (e2) => {
  const { name: t2, description: n2, showSeekBar: a2, onClickHandler: i2, completed: x2, showImage: f2 = true, imageSrc: v2 = s, showLoader: b2 = false, className: w2 = "", showDescription: C2 = true, ariaLabel: P2 } = e2 || {}, { isDisabled: y2 = false } = e2 || {}, [I2, N2] = o.useState(""), T2 = o.useRef(I2), j2 = o.useRef(null);
  return o.useEffect(() => {
    const e3 = () => {
      const e4 = g(j2.current, T2.current);
      T2.current = e4, N2(e4);
    };
    setTimeout(() => e3(), 0);
    const t3 = l(e3, 100);
    return r(window, c, t3), () => {
      d(window, c, t3);
    };
  }, []), u.jsxs(p, { buttonHandler: i2, disabled: y2, showLoader: b2, className: w2, children: [f2 && u.jsx(X, { children: u.jsx(h, { image: v2, height: "18px", width: "14px" }) }), u.jsxs(Y, { ref: j2, children: [u.jsx(Z, { children: t2 }), C2 && n2 && u.jsx(K, { children: u.jsx(Q, { className: I2, title: n2, "aria-label": P2 || n2, children: n2 }) })] }), a2 && $(x2) && u.jsx(m, { completed: "".concat(x2, "%"), backgroundColor: "white", position: "absolute", progressBarClass: "btn-progress-bar" })] });
}, te = (e2, t2, n2, a2, i2) => {
  const s2 = q(t2, n2) || "";
  a2[i2] = s2;
  const o2 = x(e2, a2);
  return f(o2);
}, ne = (e2, t2, n2 = " | ") => {
  if (!e2 || !t2) return e2;
  const a2 = "string" != typeof t2 ? t2.join(n2) : t2;
  return a2 ? [e2, a2].join(n2) : e2;
}, ae = (e2, t2, n2) => {
  const { assistiveMediaFindabilityIcons: a2 } = v({ translationKey: ["assistiveMediaFindabilityIcons"], tvCoreTranslations: n2 }), i2 = "".concat(null == e2 ? void 0 : e2.reduce((e3, t3, n3) => e3 + "".concat(0 !== n3 ? "," : "", " ").concat(t3.description_key), "".concat(a2, " : ")));
  return "".concat(t2, " ").concat(i2);
}, ie = (e2) => null == e2 ? void 0 : e2.map((e3) => e3.translation_key), se = (e2, t2) => {
  var n2, a2;
  const i2 = b(w.CMS_TRANSLATION), s2 = b(w.CMS_CONFIGURATION), { onDemand: o2 } = (null == s2 ? void 0 : s2.data.modules.transaction) || {}, { rental: l2 = true, purchase: r2 = false } = o2 || {}, c2 = null == (a2 = null == (n2 = null == i2 ? void 0 : i2.data) ? void 0 : n2.detail) ? void 0 : a2.action, d2 = C(c2, "titleRent"), u2 = C(c2, "titlePurchase"), p2 = C(c2, "titleRentOrPurchase"), h2 = oe(e2, l2), m2 = oe(t2, r2);
  let g2;
  return h2 && !m2 ? g2 = d2 : !h2 && m2 ? g2 = u2 : h2 && m2 && (g2 = le(p2)), g2;
}, oe = (e2, t2) => !!(t2 && e2 && e2.length), le = (e2) => {
  const t2 = e2.toLowerCase().split(P);
  return y(t2[0]).concat(P, t2[1].toLowerCase(), P, y(t2[2]));
}, re = (e2) => {
  var t2, n2;
  const a2 = b(w.CMS_CONFIGURATION), { onDemand: i2 } = (null == (n2 = null == (t2 = null == a2 ? void 0 : a2.data) ? void 0 : t2.modules) ? void 0 : n2.transaction) || {}, { rental: s2 = true } = i2 || {};
  return s2 && (null == e2 ? void 0 : e2.length) || 0;
}, ce = (e2) => {
  var t2, n2;
  const a2 = b(w.CMS_CONFIGURATION), { onDemand: i2 } = (null == (n2 = null == (t2 = null == a2 ? void 0 : a2.data) ? void 0 : t2.modules) ? void 0 : n2.transaction) || {}, { purchase: s2 = false } = i2 || {};
  return s2 && (null == e2 ? void 0 : e2.length) || 0;
}, de = (e2) => {
  var t2, n2, a2, i2, s2;
  const { rent: l2, purchase: r2, updateActiveModal: c2, isFromBinge: d2, onRentPurchaseSuccess: p2, showImage: h2 = true, showDescription: m2 = true, showSeekBar: g2 = true, className: f2 = "", rentPurchaseClickEvent: v2 } = e2, b2 = I((e3) => e3.cmsTranslation), w2 = I((e3) => e3.rentPurchaseContent), { error: P2, data: y2, loading: O2 } = w2 || {}, { offer_id: A2 } = y2 || {}, R2 = I((e3) => e3.details), k2 = N(), L2 = null == (n2 = null == (t2 = b2.data) ? void 0 : t2.detail) ? void 0 : n2.action, E2 = null == (i2 = null == (a2 = b2.data) ? void 0 : a2.detail) ? void 0 : i2.detailPage, F2 = null == (s2 = b2.data) ? void 0 : s2.tvCore, M2 = C(E2, "rentBtnSubTitle"), B2 = C(E2, "purchaseBtnSubTitle"), D2 = C(L2, "titleRentPurchaseBtnSubTitle"), { contentType: H2, openedEpisodeId: U2, id: G2 } = R2 || {}, { price_double: V2, content_expiry_message: W2, quality: J2, currency: X2 } = (null == l2 ? void 0 : l2[0]) || {}, { price_double: Y2, quality: Z2, currency: K2 } = (null == r2 ? void 0 : r2[0]) || {}, [Q2, $2] = o.useState(null);
  let oe2;
  o.useEffect(() => ((l2 || r2) && le2(), d2 && pe2(), () => {
    k2(T.setRentPurchaseInitialState());
  }), []), o.useEffect(() => {
    P2 && (k2(j.setHeaderInfoMessage({ isPlayer: d2 })), k2(T.setRentPurchaseInitialState()));
  }, [P2]), o.useEffect(() => {
    A2 && p2 && p2({ id: G2, contentType: H2, openedEpisodeId: U2 });
  }, [A2]);
  const le2 = () => {
    let e3;
    const t3 = re(l2) + ce(r2);
    if (1 === t3) e3 = de2();
    else if (t3 > 1) {
      const t4 = Math.min(re(l2) ? ue2(l2) : Number.MAX_SAFE_INTEGER, ce(r2) ? ue2(r2) : Number.MAX_SAFE_INTEGER), n3 = q(t4, X2);
      e3 = x(D2, [n3]);
    }
    $2(e3);
  }, de2 = () => {
    const e3 = re(l2), t3 = e3 && M2 || B2, n3 = e3 ? V2 : Y2, a3 = e3 && X2 || K2, i3 = e3 && [J2, W2] || [Z2], s3 = e3 ? 2 : 1, o2 = _((null == l2 ? void 0 : l2[0]) || (null == r2 ? void 0 : r2[0])), c3 = ie(o2), d3 = te(t3, n3, a3, i3, s3);
    return oe2 = (null == o2 ? void 0 : o2.length) > 0 && ae(o2, te(t3, n3, a3, i3, s3), F2), (null == c3 ? void 0 : c3.length) > 0 ? ne(d3, c3) : d3;
  }, ue2 = (e3) => Math.min(...e3.map((e4) => e4.price_double)), pe2 = () => {
    !re(l2) && !ce(r2) || P2 || (!d2 && v2 && v2(), c2(S.RENT_PURCHASE_MODAL));
  }, he2 = { onClickHandler: pe2, name: se(l2, r2), description: Q2, showImage: h2, imageSrc: z, showLoader: O2, isDisabled: O2, showDescription: m2, showSeekBar: g2, className: f2, ariaLabel: oe2 };
  return u.jsx(u.Fragment, { children: (!d2 || !O2) && u.jsx(ee, { ...he2 }) });
}, ue = e.div.withConfig({ componentId: "sc-33c15073-0" })([".schedule-header{margin-bottom:16px;}"]), pe = e.div.withConfig({ componentId: "sc-33c15073-1" })(["padding:14px;display:flex;flex-direction:column;justify-content:center;align-items:center;.cnfrm-msg{text-align:center;font-family:", ";font-size:", ";line-height:", ";@media (max-width:", "px){font-size:", ";line-height:", ";}}"], i.regular, t.title, n.height28, a.tabletLandscape, t.heading, n.height24), he = e.div.withConfig({ componentId: "sc-33c15073-2" })(["margin-top:45px;display:flex;width:100%;justify-content:center;.btn{display:flex;justify-content:center;text-transform:capitalize;min-width:auto;width:40%;@media (max-width:", "px){width:100%;}&:first-child{margin-right:8px;}}"], a.tabletLandscape), me = { setPopupType: (e2) => ({ type: O.SET_POPUP_TYPE, response: { popupType: e2 } }), showRentPurchaseModal: (e2) => ({ type: O.SET_RENT_PURCHASE_SHOW_MODAL, response: { showModal: e2 } }) }, ge = e.div.withConfig({ componentId: "sc-703c7059-0" })(["text-align:center;font-size:20px;color:rgba(255,255,255,0.6);margin-bottom:16px;"]), xe = e.span.withConfig({ componentId: "sc-703c7059-1" })(["display:flex;width:100%;justify-content:space-between;.buttonLabel{padding-right:8px;word-break:break-word;text-transform:uppercase;}"]), fe = (e2) => {
  var t2, n2, a2, i2, s2;
  const o2 = I((e3) => e3.cmsTranslation), l2 = null == (n2 = null == (t2 = o2.data) ? void 0 : t2.detail) ? void 0 : n2.detailPage, r2 = C(l2, "rentSubLabel"), c2 = C(null == (i2 = null == (a2 = null == o2 ? void 0 : o2.data) ? void 0 : a2.detail) ? void 0 : i2.action, "titleRentOptions"), d2 = null == (s2 = o2.data) ? void 0 : s2.tvCore, { rent: p2, onItemClicked: m2 } = e2 || {};
  return u.jsxs(G, { children: [u.jsx(ge, { children: c2 }), p2.map((e3) => {
    const { price_double: t3, quality: n3, offer_id: a3, content_expiry_message: i3, currency: s3 } = e3 || {};
    let o3 = x(r2, [i3, n3]);
    const l3 = _(e3), c3 = ie(l3);
    o3 = (null == c3 ? void 0 : c3.length) ? ne(o3, c3) : o3;
    const p3 = ae(l3, x(r2, [i3, n3]), d2), g2 = q(t3, s3), f2 = (null == l3 ? void 0 : l3.length) > 0 ? p3 : o3;
    return u.jsxs(A, { onClickCallback: () => m2(e3, k.rent), className: "theme-btn", children: [u.jsx(h, { image: "data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'?%3e%3csvg%20width='22px'%20height='22px'%20viewBox='0%200%2022%2022'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3ctitle%3e41A0768E-20F1-4713-A2AB-B619FD6AAFD4@svg%3c/title%3e%3cg%20id='Icons'%20stroke='none'%20stroke-width='1'%20fill='none'%20fill-rule='evenodd'%3e%3cg%20id='Visually-adjusted-icons'%20transform='translate(-1645.000000,%20-1730.000000)'%20fill='%23FFFFFF'%20fill-rule='nonzero'%3e%3cg%20id='A-CH/Links/SAT1'%20transform='translate(1645.499798,%201730.499933)'%3e%3cpath%20d='M10.4739522,3.36539654e-05%20C6.22507767,0.0107354174%202.40142401,2.58100602%200.787397713,6.51139627%20C-0.826628589,10.4417865%200.0871464755,14.9574961%203.10228623,17.9511529%20C6.11742598,20.9448096%2010.639554,21.8262721%2014.5583028,20.1841831%20C18.4770516,18.5420941%2021.0199158,14.7001596%2021.000316,10.4513175%20C20.9733371,4.66111779%2016.2641959,-0.0144705136%2010.4739522,3.36539654e-05%20Z%20M11.2239522,11.2200675%20C10.869643,11.5734713%2010.3132342,11.6227615%209.90231672,11.3371462%20C9.49139925,11.0515309%209.3436852,10.512828%209.55145218,10.0575675%20L4.50020218,4.99131746%20L5.02895218,4.45881746%20L10.1252022,9.53631746%20C10.3193102,9.45416147%2010.5338751,9.43322831%2010.7402022,9.47631746%20L14.3364522,5.86506746%20L15.1352022,6.66006746%20L11.5389522,10.2713175%20C11.6117008,10.6172955%2011.5028163,10.976473%2011.2502022,11.2238175%20L11.2239522,11.2200675%20Z'%20id='Shape'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e" }), u.jsxs(xe, { children: [u.jsx(R, { className: "buttonLabel", ariaLabel: f2, children: o3 }), u.jsx(R, { children: g2 })] })] }, a3);
  })] });
}, ve = (e2) => {
  var t2, n2, a2, i2, s2;
  const o2 = I((e3) => e3.cmsTranslation), l2 = null == (n2 = null == (t2 = o2.data) ? void 0 : t2.detail) ? void 0 : n2.detailPage, r2 = C(l2, "purchaseSubLabel"), c2 = C(null == (i2 = null == (a2 = null == o2 ? void 0 : o2.data) ? void 0 : a2.detail) ? void 0 : i2.action, "titlePurchaseOptions"), d2 = null == (s2 = o2.data) ? void 0 : s2.tvCore, { purchase: p2, onItemClicked: m2 } = e2 || {};
  return u.jsxs(G, { children: [u.jsx(ge, { children: c2 }), p2.map((e3) => {
    const { price_double: t3, quality: n3, offer_id: a3, currency: i3 } = e3 || {};
    let s3 = x(r2, [n3]);
    const o3 = _(e3), l3 = ie(o3);
    s3 = (null == l3 ? void 0 : l3.length) > 0 ? ne(s3, l3) : s3;
    const c3 = q(t3, i3), p3 = (null == o3 ? void 0 : o3.length) > 0 ? ae(o3, x(r2, [n3]), d2) : s3;
    return u.jsxs(A, { onClickCallback: () => m2(e3, k.purchase), className: "theme-btn", children: [u.jsx(h, { image: z }), u.jsxs(xe, { children: [u.jsx(R, { ariaLabel: p3, className: "buttonLabel", children: s3 }), u.jsx(R, { children: c3 })] })] }, a3);
  })] });
}, be = (e2) => {
  var t2, n2, a2, i2, s2, l2;
  const r2 = N(), { showModal: c2, backdropClickHandler: d2, rent: h2, purchase: m2, episodeName: g2, episodeNumber: x2, programId: f2, providerId: v2, isFromBinge: b2, bingeData: w2, onButtonClick: P2, isAdult: y2 } = e2 || {}, j2 = I((e3) => e3.securitySettings), _2 = I((e3) => e3.rentPurchaseModal), S2 = I((e3) => e3.cmsTranslation), A2 = I((e3) => e3.details), R2 = I((e3) => e3.initialConfiguration), U2 = I((e3) => e3.bingeWrapperV2), { data: z2 } = A2 || {};
  let { name: G2 } = z2 || {};
  const { popupType: q2 } = _2 || {}, W2 = null == (n2 = null == (t2 = S2.data) ? void 0 : t2.tvCore) ? void 0 : n2.core, J2 = null == (i2 = null == (a2 = S2.data) ? void 0 : a2.detail) ? void 0 : i2.detailPage, X2 = null == (l2 = null == (s2 = S2.data) ? void 0 : s2.detail) ? void 0 : l2.action, Y2 = C(X2, "titleRent"), Z2 = C(W2, "labelNo"), K2 = C(W2, "labelYes"), Q2 = C(J2, "rentConfirmationMsgWeb"), { pinPreferences: $2 } = j2 || {}, { purchases: ee2 } = $2 || {}, { userPin: ne2 } = R2 || {}, { isParentalControlEnabled: ae2 } = ne2 || {}, [ie2, oe2] = o.useState(Q2), [le2, de2] = o.useState(false), ge2 = o.useRef(null), { data: xe2 } = U2 || {};
  G2 = b2 ? (null == w2 ? void 0 : w2.name) || (null == xe2 ? void 0 : xe2.name) || "" : G2;
  const [be2, we2] = o.useState(true), [Ce2, Pe2] = o.useState("rent-modal"), ye2 = C(J2, "confirmationTransactionTitle"), Ie = C(J2, "confirmationTransactionMessage"), Ne = C(J2, "acceptAndPurchase");
  o.useEffect(() => {
    Te() > 1 ? r2(me.setPopupType(O.OPTIONS_POPUP)) : (re(h2) && Se(k.rent), ce(m2) && Se(k.purchase));
  }, [h2, m2]);
  const Te = () => re(h2) + ce(m2), je = (e3) => {
    we2(true);
    const { quality: t3, price_double: n3, currency: a3, content_expiry_message: i3 } = e3 || {};
    if (t3 && n3 + "" && a3 && G2) {
      const e4 = te(Q2, n3, a3, [G2, t3, i3], 3);
      oe2(e4);
    }
    r2(me.setPopupType(O.RENT_CONFIRMATION_POPUP));
  }, _e = () => {
    we2(true), Pe2("terms-conditions-modal"), r2(me.setPopupType(O.PURCHASE_TERMS_AND_CONDITIONS_POPUP));
  }, Se = (e3) => {
    const t3 = e3 === k.rent ? null == h2 ? void 0 : h2[0] : null == m2 ? void 0 : m2[0];
    ge2.current = t3, t3 && Oe(e3);
  }, Oe = (e3) => {
    if (we2(false), ge2 && ge2.current) if (ee2) {
      L(ae2, { successCall: () => e3 === k.rent ? je(ge2.current) : _e(), onModalClose: Ae }, { onCancel: Ae });
    } else e3 === k.rent ? je(ge2.current) : _e();
  }, Ae = () => {
    we2(true), d2();
  }, Re = () => {
    d2();
  }, ke = (e3, t3) => {
    P2 && P2();
    const n3 = { episodeName: g2, episodeNumber: x2, providerId: v2 };
    t3 === k.rent ? r2(T.rentContent(e3, n3, f2, b2, y2)) : r2(T.purchaseContent(e3, n3, f2, b2, y2));
  }, Le = (e3, t3) => {
    e3 && (ge2.current = e3, de2(true), e3 && Oe(t3));
  };
  return u.jsx(u.Fragment, { children: be2 && u.jsxs(E, { close: d2, isOpen: c2, contentClass: Ce2, "aria-haspopup": true, children: [q2 === O.OPTIONS_POPUP && u.jsxs(F, { role: B.ROLE_REGION, ariaLabelledby: M, children: [u.jsx(D, { close: d2, title: se(h2, m2) }), !!re(h2) && u.jsx(fe, { rent: h2, onItemClicked: Le }), !!ce(m2) && u.jsx(ve, { purchase: m2, onItemClicked: Le })] }), q2 === O.RENT_CONFIRMATION_POPUP && u.jsxs(ue, { role: B.ROLE_REGION, "aria-labelledby": M, children: [u.jsx(D, { close: d2, title: le2 && Y2, showBack: le2, className: le2 && "schedule-header", onBackClick: () => {
    Te() > 1 ? r2(me.setPopupType(O.OPTIONS_POPUP)) : d2();
  }, showClose: le2, showLineAfterHeader: le2 }), u.jsxs(pe, { children: [u.jsx(H, { text: ie2, className: "cnfrm-msg" }), u.jsxs(he, { children: [u.jsx(p, { className: "btn secondary-btn", text: Z2, buttonHandler: Re }), u.jsx(p, { className: "btn theme-btn", text: K2, buttonHandler: () => {
    d2(), ke(ge2.current, k.rent);
  } })] })] })] }), q2 === O.PURCHASE_TERMS_AND_CONDITIONS_POPUP && u.jsx(V, { title: ye2, description: Ie, buttonText: Ne, onclose: Re, purchaseClickHandler: () => {
    d2(), ke(ge2.current, k.purchase);
  } })] }) });
}, we = (e2) => {
  var t2, n2;
  if (!(null == e2 ? void 0 : e2.length)) return "";
  const a2 = [...e2], i2 = null == (n2 = null == (t2 = (b(w.CMS_TRANSLATION) || {}).data) ? void 0 : t2.tvCore) ? void 0 : n2.core, s2 = C(i2, "comma"), o2 = C(i2, "and");
  let l2 = a2[0];
  if (a2.length > 1) {
    const e3 = a2.splice(-1, 1);
    l2 = "".concat(a2.join(s2 + " "), " ").concat(o2, " ").concat(e3);
  }
  return l2;
}, Ce = (e2) => {
  var t2, n2;
  const a2 = b(w.CMS_TRANSLATION) || {}, i2 = (null == (n2 = null == (t2 = null == a2 ? void 0 : a2.data) ? void 0 : t2.tvCore) ? void 0 : n2.core) || {}, s2 = /* @__PURE__ */ new Set();
  return (e2 || []).forEach((e3) => {
    const t3 = C(i2, e3) || C(i2, e3.toLowerCase());
    t3 && s2.add(t3);
  }), s2;
}, Pe = (e2, t2, n2, a2, i2) => {
  var s2, o2;
  if ((e2 = Number(e2 || 0)) > 0 && t2) return "".concat(e2, ". ").concat(t2);
  if (t2) return t2;
  if (e2 && !t2) {
    const t3 = b(w.CMS_TRANSLATION), a3 = null == (o2 = null == (s2 = null == t3 ? void 0 : t3.data) ? void 0 : s2.detail) ? void 0 : o2.detailPage, i3 = U(a3, n2, "seriesprefixname"), l2 = U(a3, e2, "episodeprefixname");
    return "".concat(i3, " ").concat(l2);
  }
  return e2 || t2 || !i2 ? a2 : i2;
}, ye = (e2, t2) => e2 && e2.map((e3) => (e3.isOpen = !(e3.id !== t2), e3));
export { ee as M, W as P, de as R, te as a, ae as b, re as c, ce as d, be as e, Ce as f, ie as g, we as h, Pe as i, ne as j, ye as k, me as l, se as m, J as p, $ as s };
