System.register(["./index-legacy-Bf7P5a3V.js", "./extractEndPointFromDeeplinkQuery-legacy-CLgflZvo.js"], function(e, i) {
  "use strict";
  var t, a, n, r, o, l, s, d, h, g, p, c, m, x, f, u, b, E, w, T, I, k, C, v, N, S, y, A, O, L, _, z, P, j, H, R, B, $;
  return { setters: [(e2) => {
    t = e2.u, a = e2.ap, n = e2.p, r = e2.e, o = e2.cc, l = e2.v, s = e2.cd, d = e2.R, h = e2.q, g = e2.S, p = e2.n, c = e2.m, m = e2.f2, x = e2.H, f = e2.iv, u = e2.a, b = e2.Q, E = e2.b, w = e2.T, T = e2.j, I = e2.y, k = e2.iw, C = e2.x, v = e2.F, N = e2.ej, S = e2.z, y = e2.cj, A = e2.c9, O = e2.a3, L = e2.dq, _ = e2.am, z = e2.fe, P = e2.fg, j = e2.fd, H = e2.d0, R = e2.gn, B = e2.cS;
  }, (e2) => {
    $ = e2.e;
  }], execute: function() {
    e("a", t.section.withConfig({ componentId: "sc-3b028dda-0" })(["position:relative;padding:20px 0;&:first-child{padding-top:23px;}"])), e("b", t.a.withConfig({ componentId: "sc-3b028dda-1" })(["letter-spacing:2px;color:", ";text-transform:uppercase;font-size:", ";line-height:", ";@media (max-width:", "px){font-size:", ";line-height:", ";}@media (max-width:", "px){line-height:", ";font-size:", ";}"], p.white, n.title, h.height28, r.tabletPortrait, n.subHeading, h.height20, r.mobileLarge, h.EIGHTEEN, n.paragraph)), e("E", t.section.withConfig({ componentId: "sc-3b028dda-2" })(["min-height:", ";height:auto;width:auto;font-size:", ";display:flex;align-items:center;justify-content:center;@media (max-width:", "px){font-size:", ";min-height:75px;}@media (max-width:", "px){font-size:", ";}"], a.ONE_SIXTY, n.largeTitle, r.tabletPortrait, n.title, r.mobileLarge, n.heading)), e("H", t.div.withConfig({ componentId: "sc-3b028dda-5" })(["margin:", ";margin-bottom:48px;overflow:", ";.heading{font-size:", ";font-family:", ";letter-spacing:2px;}.arrow{&.arrow-prev:after,&.arrow-next:before{content:'';height:100%;width:50px;background:transparent;z-index:-1;left:0;top:0;display:block;position:absolute;}&.arrow-next:before{right:0;}}.slick-slider{margin:", " 0 0;}.slick-slide > div{width:100%;}.slick-list{margin:", ";}@media (max-width:", "px){margin:", ";margin-bottom:30px;.heading{font-size:", ";line-height:", ";}.slick-list{margin:", ";}}@media (max-width:", "px){margin:", ";margin-bottom:30px;.slick-list{margin:", ";}}@media (max-width:", "px){.heading{font-size:", ";line-height:", ";}}"], o.WEB, (e2) => e2.overflowAllowed && !e2.showPortrait ? "hidden" : "initial", n.heading, l.bold, s.HEADER_TO_TILES, d.WEB, r.tabletPortrait, o.TABLET, n.subHeading, h.height24, d.TABLET, g, o.MOBILE, d.MOBILE, r.mobileLarge, n.paragraph, h.height20));
    const i2 = t.section.withConfig({ componentId: "sc-2ce26870-0" })(["padding:", ";display:flex;justify-content:space-between;.rail-title{letter-spacing:2px;color:", ";text-transform:uppercase;font-size:", ";line-height:", ";font-family:", ";word-break:break-word;display:flex;margin-right:15px;font-weight:700;font-feature-settings:'liga' off,'clig' off;@media (max-width:", "px){font-size:", ";line-height:", ";}@media (max-width:", "px){font-size:", ";line-height:", ";}.rightArrow{margin-left:8px;}}@media (max-width:", "px){padding:", ";}@media (max-width:", "px){padding:", ";}"], d.WEB, p.white, n.title, h.height28, l.regular, r.tabletPortrait, n.subHeading, h.height20, r.mobileLarge, n.paragraph, h.EIGHTEEN, r.tabletPortrait, d.TABLET, g, d.MOBILE), W = t.span.withConfig({ componentId: "sc-2ce26870-1" })(["opacity:", ";transition:opacity 300ms ease-out;font-size:", ";line-height:", ";letter-spacing:2px;color:", ";float:right;cursor:pointer;@media (max-width:", "px){font-size:", ";line-height:", ";margin-right:24px;}@media (max-width:", "px){font-size:", ";line-height:", ";margin-right:16px;}"], (e2) => e2.visible ? 1 : 0, n.EIGHTEEN, h.TWENTY_FOUR, p.aqua, r.tabletPortrait, n.subHeading, h.height16, r.mobileLarge - 1, n.paragraph, h.height16);
    e("R", ({ title: e2, cta: t2, visible: a2, id: n2, subType: r2, railType: o2, store_id: l2, useDirectDeepLink: s2 = false, className: d2 = "", redirectHandler: h2, railExpandEvent: g2, extraEventParams: p2 = {}, appendItemIdInRoute: M = true, auth: D, tag: G, isAdult: U = false, rail_type: Y, shouldAddSkipContentId: q, titleOverride: F }) => {
      var _a, _b, _c, _d, _e, _f;
      const Q = u(), V = b(), X = (_b = (_a = t2 == null ? void 0 : t2.deeplink) == null ? void 0 : _a.indexOf("?")) != null ? _b : -1, J = -1 !== X ? t2.deeplink.substring(X + 1) : "", K = $(J), Z = E((e3) => e3.cmsConfiguration), ee = E((e3) => e3.cmsTranslation), { continueWatching: ie } = ((_d = (_c = Z == null ? void 0 : Z.data) == null ? void 0 : _c.modules) == null ? void 0 : _d.menu) || {}, { enable: te = true } = ie || {}, ae = w((_f = (_e = ee.data) == null ? void 0 : _e.tvCore) == null ? void 0 : _f.core, "railShowAll"), ne = (t2 == null ? void 0 : t2.title) || ae, re = (i3) => {
        const { event: t3, titleClick: a3 = false } = i3;
        let { url: s3 = "#" } = i3;
        t3 == null ? void 0 : t3.preventDefault(), s3 = s3 && y(s3) && encodeURI(s3), g2 && g2({ expansion_type: a3 ? A.TITLE : A.SHOW_MORE, ...p2 });
        const d3 = !U && (u2 = { tag: G, railType: o2, continueWatchingEnable: te }, (u2 == null ? void 0 : u2.tag) === c.RECORDING ? m : (u2 == null ? void 0 : u2.railType) === x.RAIL_CONTINUE_WATCHING && (u2 == null ? void 0 : u2.continueWatchingEnable) ? f : "");
        var u2;
        if (G !== c.CMLS && G !== c.DISNEY) {
          if (d3) oe(d3);
          else if ((() => {
            switch (r2) {
              case H.SUBPAGE:
                Q(B.updateSelectedId(n2)), Q(B.setIsAuthRoute(D)), o2 !== x.RAIL_CONTINUE_WATCHING && (Q(B.setSubPageEndPoint(K)), Q(B.setStoreId(l2)), Q(B.setSubPageTitle(F || e2)), Q(B.setSubPageRailsTag(G)), F && Q(B.setSubPageTitleOverride(F)));
                break;
              case H.ARCHIVE:
              case H.SUBCOMPONENT:
                Q(R.resetInitialState()), Q(R.setSubComponentId(n2)), Q(R.setSubComponentTitle(e2)), Q(R.setSubComponentStoreId(l2));
            }
          })(), h2 && h2(), s3) {
            const e3 = s3.indexOf("?"), i4 = -1 === e3 ? s3 : s3.slice(0, e3), t4 = -1 === e3 ? "" : s3.slice(e3 + 1);
            let a4 = "";
            M && n2 && (a4 += `${a4 ? "&" : ""}item_id=${n2}`), G && (a4 += `${a4 ? "&" : ""}tag=${G}`), U && (a4 += `${a4 ? "&" : ""}is_adult=${U}`), Y && (a4 += `${a4 ? "&" : ""}rail_type=${Y}`);
            const r3 = [a4, t4].filter(Boolean).join("&");
            s3 = `${i4}${r3 ? `?${r3}` : ""}`, V(s3);
          }
        } else O({ deeplink: s3, navigate: V });
      }, oe = (e3) => {
        V(_.MY_CONTENT), Q(z.setActiveTab(e3)), P(j.MY_CONTENT_TAB, e3);
      }, le = () => G === c.CMLS || G === c.DISNEY ? t2.deeplink : (t2 == null ? void 0 : t2.deeplink) ? s2 ? t2.deeplink : `/${L(t2.deeplink)}` : "";
      return T.jsxs(i2, { className: d2, children: [T.jsx(I, { level: "h2", className: "rail-title", children: T.jsxs(k, { to: le(), onClick: (e3) => re({ event: e3, url: le(), titleClick: true }), id: S(q), children: [F || e2, t2 && t2.deeplink && T.jsx(C, { className: "rightArrow", children: T.jsx(v, { image: N, height: "14px", width: "8px" }) })] }, n2) }), t2 && ne && t2.deeplink && T.jsx(W, { visible: a2, className: "text-link", children: T.jsx(k, { to: le(), onClick: (e3) => re({ event: e3, url: le() }), children: ne }, n2) })] });
    });
  } };
});
